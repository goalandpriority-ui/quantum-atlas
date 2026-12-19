import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const walksLesson: Lesson = {
  slug: "quantum-walks-explained",
  level: 3,
  levelTitle: "Algorithms",
  title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker",
  seoTitle: "Quantum Walks Explained: Hadamard Walk, Coin and Shift, Ballistic Spreading, Continuous-Time Walks, Computed Results and Algorithmic Uses",
  description:
    "A complete lesson on quantum walks: the classical random walk, the coin-and-shift discrete quantum walk, a hand-checked four-step example, how far the walker spreads (linear versus square-root), the role of the starting coin, continuous-time walks, and where quantum walks are used in algorithms, with computed numbers.",
  intro: [
    "A random walk is one of the most common ideas in science. A walker stands on a point, flips a coin, steps left or right, and repeats. Random walks describe diffusing smoke, and many classical algorithms are built from them.",
    "A quantum walk replaces the coin flip and the step by quantum operations. The walker is a quantum system that can be in several places at once, and the paths interfere. The result is startling: instead of spreading out like a bell curve, the probability piles up at the edges and spreads much faster. After the same number of steps, a quantum walker is typically found much farther from the start than a classical one.",
    "This lesson builds the discrete-time quantum walk on a line from scratch. We start with the classical walk and its square-root spreading, then add a quantum coin and a conditional step, follow four steps by hand, and then compute the walk for hundreds of steps on a simulator. We measure the spread, look at how the starting coin tilts the whole distribution, and compare with the continuous-time version. We then simulate a small quantum-walk search on a hypercube, and end with the algorithmic uses, based on papers I opened on 19 December 2026.",
    "All numerical results here were computed by me with NumPy 2.5.3. The short program that produced the main results is printed in full in the lesson, and I ran exactly that listing. When I state a property from the literature I name the paper. For Kempe’s survey I read the full text; for the other papers I read the abstract page, and I report only what that abstract says.",
  ],
  youWillLearn: [
    "How a classical random walk spreads, and why its spread grows like the square root of the number of steps.",
    "How the coin and shift operations of a quantum walk work, with a four-step example you can check by hand.",
    "Why the quantum walker spreads linearly in the number of steps, with computed numbers.",
    "Why the walk is not symmetric if you start the coin in a basis state, and how to restore the symmetry.",
    "What a continuous-time quantum walk is, and its computed spreading rate.",
    "How a coined walk on a hypercube can search for a marked vertex, with simulated step counts.",
    "Where quantum walks are used in algorithms, and what the opened papers say about them.",
  ],
  prerequisites: [
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "superposition", title: "Superposition" },
  ],
  next: [
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
    { slug: "adiabatic-quantum-computing", title: "Adiabatic Quantum Computing" },
  ],
  checkedOn: "December 19, 2026",
  refsNote:
    "The explanations, examples and numbers in this lesson were written and computed for this site. Every number in the tables was computed by me with NumPy 2.5.3, using the program printed in the lesson and the check script behind it; the constant near 0.5412 is my own numerical finding for one coin and starting state, and the hypercube search numbers are my own simulation. Each reference below was opened on 19 December 2026, and its note says what was checked on the page: the full text for Kempe’s survey, the abstract page for the others.",
  sections: [
    {
      id: "classical",
      heading: "The classical random walk, and why it spreads slowly",
      blocks: [
        p("Picture a walker standing at position 0 on a line of integers. At each step a fair coin is flipped. Heads, the walker moves one step to the right, tails, one step to the left. After t steps, where is the walker? There is no single answer, because the outcome is random, but we can describe the probabilities exactly."),
        p("After t steps the walker has made some number k of right-steps and t − k left-steps, so its position is x = k − (t − k) = 2k − t. The probability of exactly k right-steps is the binomial formula C(t, k)/2ᵗ. For example, after 4 steps the possible positions are −4, −2, 0, 2 and 4, with probabilities 1/16, 4/16, 6/16, 4/16 and 1/16, which are 0.0625, 0.25, 0.375, 0.25 and 0.0625."),
        p("Two facts about this distribution matter for the rest of the lesson. First, it is a bell shape, centred on 0, with the highest probability at the starting point. Second, its width, measured by the standard deviation, is exactly √t. After 100 steps the typical distance from the start is about 10 steps; after 10,000 steps it is only about 100. To move a distance d away, a classical walker needs on the order of d² steps. This slow, diffusive spreading is the defining feature of classical random motion."),
        table(
          ["Steps t", "Classical standard deviation √t", "Steps needed to typically reach distance d = 10, 100, 1000"],
          [
            ["4", "2.0", "d = 10 needs about 100 steps"],
            ["100", "10.0", "d = 100 needs about 10,000 steps"],
            ["10,000", "100.0", "d = 1000 needs about 1,000,000 steps"],
          ],
          "Classical spreading. The steps needed grow as the square of the distance."
        ),
        callout("The thing to beat", "A classical walker covers distance d in about d² steps. When we say a quantum walk is faster, this is the benchmark. For the discrete walk on a line, we will measure the quantum walker’s distance as growing in proportion to the number of steps, not its square root."),
      ],
    },
    {
      id: "quantum-walk",
      heading: "The discrete quantum walk: a coin and a shift",
      blocks: [
        p("To make the walk quantum we need to describe the walker with a quantum state. There are two parts. The position register says where the walker is, one basis state |x⟩ for each integer x. The coin register is a single qubit with basis states |0⟩ and |1⟩, which we will read as left and right. The full state is a superposition of terms |x⟩|c⟩, each with a complex amplitude."),
        p("One step of the walk has two operations."),
        ol(
          "The coin operation. Apply a Hadamard gate to the coin qubit, at every position. This is the quantum version of flipping a coin: |0⟩ becomes (|0⟩ + |1⟩)/√2 and |1⟩ becomes (|0⟩ − |1⟩)/√2.",
          "The shift operation. Move the walker according to its coin: if the coin is |0⟩, move the position one step left; if the coin is |1⟩, move one step right. The coin state is not changed by the shift."
        ),
        p("Both operations are unitary, so the whole step is unitary and probabilities stay normalised. The key difference from the classical walk is that nothing is measured between steps. The walker is in a superposition of many positions, and amplitudes from different paths can add or cancel. In the classical walk we add probabilities; in the quantum walk we add amplitudes, which can be negative or complex, and then square."),
        h3("The starting state"),
        p("We start at position 0 with a coin state we can choose. A convenient choice is (|0⟩ + i|1⟩)/√2, which treats left and right symmetrically. We will see later that a basis state like |0⟩ leads to a lopsided distribution."),
        h3("A hand-checkable first step"),
        p("Let us do the first step by hand. The coin state (|0⟩ + i|1⟩)/√2 goes through the Hadamard gate. The |0⟩ part becomes (|0⟩ + |1⟩)/√2, and the i|1⟩ part becomes i(|0⟩ − |1⟩)/√2. Adding them with the overall 1/√2:"),
        math([
          "coin after H  =  (1/2) · [ (1 + i)|0⟩  +  (1 − i)|1⟩ ]",
          "after the shift:   amplitude (1 + i)/2 at position −1 (coin 0),",
          "                   amplitude (1 − i)/2 at position +1 (coin 1)",
        ], "The state after one step. The probability at each position is the squared size of its amplitude: |1 + i|²/4 = 2/4 = 0.5 on each side."),
        p("So after one step the walker is at −1 or +1 with probability 0.5 each, the same as a classical walker. Interference has not yet had a chance to act, because each position has been reached by only one path. The difference appears only after several steps, when different paths arrive at the same position and their amplitudes combine."),
        h3("Four steps, computed"),
        p("I computed the first four steps exactly with a simulator. The table below compares the probabilities with the classical walk."),
        table(
          ["Step t", "Position", "Quantum probability", "Classical probability"],
          [
            ["1", "±1", "0.5 each", "0.5 each"],
            ["2", "0", "0.5", "0.5"],
            ["2", "±2", "0.25 each", "0.25 each"],
            ["3", "±1", "0.375 each", "0.375 each"],
            ["3", "±3", "0.125 each", "0.125 each"],
            ["4", "0", "0.125", "0.375"],
            ["4", "±2", "0.375 each", "0.25 each"],
            ["4", "±4", "0.0625 each", "0.0625 each"],
          ],
          "Quantum and classical probabilities for the first four steps. They are identical for three steps and first differ at step 4, where the quantum walker is much less likely to be back at the origin."
        ),
        p("This is a striking result. For the first three steps the quantum and classical walks give exactly the same probabilities. At step 4 they split: the classical walker is at the origin with probability 0.375, the quantum walker only 0.125, and the quantum walker is at positions ±2 with probability 0.375 each, against 0.25 for the classical one. Paths that lead back to the origin have been partly cancelled by interference, and paths that lead outward have been reinforced."),
        callout("Where the interference comes from", "The Hadamard gate has a minus sign in it: it sends |1⟩ to (|0⟩ − |1⟩)/√2. That sign is what lets amplitudes subtract. A coin that never produced negative amplitudes would behave like a classical coin."),
      ],
    },
    {
      id: "program",
      heading: "A short program for the walk",
      blocks: [
        p("Here is the full program I used to produce the numbers in this lesson. It stores the state as an array with one row per position and two columns for the coin, applies the coin operation to every position at once, and then shifts the amplitudes. I ran exactly this listing. For four steps it prints the same probabilities as the table above, and for 100 steps it prints the standard deviation 54.124 and a total probability of 1.0."),
        math([
          "import numpy as np",
          "",
          "def hadamard_walk(steps):",
          "    size = 2 * steps + 3",
          "    center = steps + 1",
          "    psi = np.zeros((size, 2), dtype=complex)         # psi[position, coin]",
          "    psi[center] = [1 / np.sqrt(2), 1j / np.sqrt(2)]  # symmetric starting coin",
          "    H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)",
          "    for _ in range(steps):",
          "        psi = psi @ H.T                              # coin flip at every site",
          "        new = np.zeros_like(psi)",
          "        new[:-1, 0] = psi[1:, 0]                     # coin 0 moves left",
          "        new[1:, 1] = psi[:-1, 1]                     # coin 1 moves right",
          "        psi = new",
          "    prob = (np.abs(psi) ** 2).sum(axis=1)",
          "    return np.arange(size) - center, prob",
          "",
          "x, p = hadamard_walk(4)",
          "print({int(a): round(float(b), 4) for a, b in zip(x, p) if b > 1e-9})",
        ], "The Hadamard walk in NumPy. Output for four steps: {-4: 0.0625, -2: 0.375, 0: 0.125, 2: 0.375, 4: 0.0625}."),
        p("In the code, the array leaves room for t steps on each side plus a margin, so no amplitude falls off the edge. psi @ H.T applies the Hadamard to the coin pair at every position, and the shift moves coin-0 amplitude one place left and coin-1 amplitude one place right."),
        p("This code is a simulation on an ordinary computer. It stores every amplitude, so it needs memory proportional to the number of positions, and it is practical only because the walk on a line has just 2t + 1 positions. A quantum computer would store positions in a register of about log₂ of the number of positions qubits, which is why quantum walks are interesting for walks on huge graphs."),
      ],
    },
    {
      id: "spreading",
      heading: "How fast does the quantum walker spread?",
      blocks: [
        p("Now the main measurement. For each number of steps t, I computed the standard deviation of the walker’s position with the program above and compared it with the classical value √t."),
        table(
          ["Steps t", "Quantum standard deviation", "Classical standard deviation √t", "Ratio quantum ÷ classical", "Quantum deviation ÷ t"],
          [
            ["4", "2.236", "2.0", "1.12", "0.5590"],
            ["10", "5.473", "3.162", "1.73", "0.5473"],
            ["25", "13.552", "5.0", "2.71", "0.5421"],
            ["50", "27.071", "7.071", "3.83", "0.5414"],
            ["100", "54.124", "10.0", "5.41", "0.5412"],
            ["200", "108.242", "14.142", "7.65", "0.5412"],
            ["500", "270.599", "22.361", "12.10", "0.5412"],
            ["1,000", "541.197", "31.623", "17.11", "0.5412"],
          ],
          "Spreading of the symmetric Hadamard walk, computed by me. The last column settles at about 0.5412, so the quantum spread is proportional to t, while the classical spread is proportional to √t."
        ),
        p("The last column is the important one. If the quantum spread grew like √t, dividing by t would give numbers that shrink toward zero. Instead, it settles near 0.5412 and stays there. The spread grows linearly in the number of steps. This is called ballistic spreading, as opposed to the diffusive spreading of the classical walk. After 500 steps, the quantum walker’s typical distance is about 271, while the classical one’s is about 22, twelve times smaller. The gap widens without limit as t grows."),
        p("The value 0.5412 belongs to the Hadamard coin and this starting state; this lesson does not test other coins, so it makes no claim about their constants. The qualitative law is in the literature. Kempe’s survey, in its Section III A on the Hadamard walk, contrasts the classical variance, which equals the number of steps T, with a quantum variance that grows as T², and describes the quantum walk as propagating quadratically faster. Nayak and Vishwanath’s abstract states that after t steps the Hadamard walk’s distribution is nearly uniform over the interval from −t/√2 to t/√2."),
        p("Two small checks connect those statements to my numbers. First, if the distribution were exactly uniform on that interval, its standard deviation would be (t/√2)/√3 = t/√6 ≈ 0.408 t. My simulation gives 0.5412 t, which is larger, because the real distribution is heavier near the two ends of the interval than in the middle, as the next section shows. Second, the interval does hold almost everything: 95.8% of the probability after 100 steps and 94.8% after 200 steps lies within distance t/√2 of the start. I also noticed that the computed constant agrees with √(1 − 1/√2) = 0.54120 to four decimal places at t = 1,000. I offer that only as a numerical match, not as a derivation."),
        h3("Steps needed to reach a distance"),
        p("Turn the table around: how many steps does a walker need to get typically to distance d?"),
        table(
          ["Distance d", "Classical steps, about d²", "Quantum steps, about d ÷ 0.5412"],
          [
            ["10", "100", "18.5"],
            ["100", "10,000", "184.8"],
            ["1,000", "1,000,000", "1,847.8"],
          ],
          "Steps to spread to distance d. The quantum count grows in proportion to d; the classical count grows as d². For d = 1000, that is a factor of more than 500."
        ),
        callout("A caution about the word speed-up", "Spreading faster is a statement about a physical process. It becomes an algorithmic speed-up only when a task can be phrased so that fast spreading solves it. That is the content of the second half of the lesson."),
      ],
    },
    {
      id: "shape",
      heading: "The shape of the distribution",
      blocks: [
        p("The classical distribution is a bell, tallest at the origin. The quantum distribution looks completely different. After 100 steps, only 7.03% of the probability lies within 10 steps of the origin, compared with 72.87% for the classical walker. At the other end, 62.2% of the quantum probability lies at distance 50 or more from the origin. For the classical walker, the probability of being that far out after 100 steps is 5.6 × 10⁻⁷, essentially zero."),
        table(
          ["Region after 100 steps", "Quantum walk", "Classical walk"],
          [
            ["Within 10 of the origin", "0.0703", "0.7287"],
            ["At distance 50 or more", "0.6223", "0.0000006 (5.6 × 10⁻⁷)"],
            ["At the origin exactly", "0.0063", "about 0.08"],
          ],
          "Where the probability sits after 100 steps. The classical walker clusters near the start; the quantum walker is mostly far away. The classical probability at the origin is the standard binomial value C(100,50)/2¹⁰⁰, which is about 0.0796."
        ),
        p("The quantum distribution is not a smooth bell. It has two broad humps with rapid oscillations, and the highest values lie near the edges of the region the walker can reach. The fastest the walker can move is one step per time step, so after t steps it cannot be beyond distance t. The humps sit just inside t/√2, the edge of the interval that Nayak and Vishwanath’s abstract gives for the Hadamard walk. After 200 steps, my simulation puts the tallest bar at distance 138, with probability 0.0498, close to 200/√2 = 141.4. Only even positions are reachable after an even number of steps, so the exact peak cannot be read off the rough formula alone."),
        h3("The role of the starting coin"),
        p("The Hadamard coin treats the two coin states differently, because the matrix has a +1 and a −1 in different places. That makes the distribution depend on how you start the coin. I computed three cases after 100 steps."),
        table(
          ["Starting coin", "Mean position", "Standard deviation", "P(position < 0)", "P(position > 0)"],
          [
            ["(|0⟩ + i|1⟩)/√2, symmetric", "0.0", "54.124", "0.4968", "0.4968"],
            ["|0⟩ (left)", "−28.976", "45.715", "0.7468", "0.2468"],
            ["|1⟩ (right)", "+28.976", "45.715", "0.2468", "0.7468"],
            ["(|0⟩ + |1⟩)/√2, no factor i", "−29.643", "45.285", "0.7500", "0.2437"],
          ],
          "Dependence on the starting coin, from my simulation. The probability that the walker is exactly at position 0 is 0.0063 in all three cases; the probabilities in the last two columns do not add to 1 because of that."
        ),
        p("Starting with the coin in |0⟩ makes the walker drift to the left, with 74.7% of the probability on the left side and 24.7% on the right. Starting with |1⟩ mirrors this. An equal superposition without the factor i does not help: (|0⟩ + |1⟩)/√2 drifts left even more strongly, with 75.0% on the left. Only the starting coin with a relative factor of i between the two components gives an even left-right distribution. Kempe’s survey reports the same behaviour in Section III A: a basis-state start drifts to one side, and the start with the factor i is symmetric. Her explanation is that the Hadamard walk keeps the amplitudes that came from one coin state real and those that came from the other purely imaginary, so the two drifts never interfere with each other. This is a surprising feature: the classical coin has no such dependence, because a fair coin forgets its past. In the quantum walk the coin carries phase information from step to step."),
        example(
          "Watching the lopsidedness appear (coin starts in |0⟩)",
          "Steps 1 and 2 match the classical walk: 0.5 at ±1, then 0.25, 0.5, 0.25 at −2, 0, +2.",
          "Step 3: positions −3, −1, +1, +3 have probabilities 0.125, 0.625, 0.125, 0.125. The classical walk would give 0.125, 0.375, 0.375, 0.125. Interference has moved 0.25 of probability from +1 to −1.",
          "Step 4: positions −4, −2, 0, +2, +4 have 0.0625, 0.625, 0.125, 0.125, 0.0625. The left side already holds 0.6875 against 0.1875 on the right.",
          "Step 5: −5, −3, −1, +1, +3, +5 have 0.0312, 0.5312, 0.125, 0.125, 0.1562, 0.0312 (rounded). A small peak is forming at +3 while the main peak runs left.",
          "These are outputs of the same program with the starting coin changed to [1, 0]; each row adds to 1. With the symmetric coin, step 3 gives 0.125, 0.375, 0.375, 0.125, so the asymmetry is entirely due to the starting coin."
        ),
        callout("Practical tip", "If your simulated walk looks lopsided, check the starting coin. A starting state of (|0⟩ + i|1⟩)/√2 gives a symmetric result for the Hadamard coin. Without the i, you get a skew even with an equal superposition of left and right."),
      ],
    },
    {
      id: "continuous",
      heading: "The continuous-time quantum walk",
      blocks: [
        p("There is a second, simpler kind of quantum walk that uses no coin. Instead of steps, the walker’s state evolves smoothly in time under a Hamiltonian built from the graph. For a walk on a line, take the Hamiltonian that moves amplitude between neighbouring positions with a hopping strength of 1. The state after time t is e^(−iHt) applied to the starting position."),
        p("Kempe’s survey, in Section III B, notes that walks of this kind on a homogeneous line can be solved in terms of Bessel functions. I checked the specific form numerically: the probability at position x and time t should be the square of the Bessel function of the first kind, J_x(2t)². I computed the Bessel values from their power series and compared them with the matrix exponential of the Hamiltonian on an 81-site line at t = 5. The largest difference over all sites was 5 × 10⁻¹⁴, which is rounding error. For longer times I used the matrix exponential on a 601-site line, wide enough that no amplitude reaches the ends. The total probability adds to 1, and the standard deviation of the position is √2 times t to every digit shown:"),
        table(
          ["Time t", "Total probability", "Standard deviation of position", "Deviation ÷ t"],
          [
            ["5", "1.0", "7.071", "1.4142"],
            ["10", "1.0", "14.142", "1.4142"],
            ["20", "1.0", "28.284", "1.4142"],
            ["50", "1.0", "70.711", "1.4142"],
          ],
          "Continuous-time walk on a line, computed by me from the matrix exponential on a 601-site line. The spread is linear in time with constant √2 ≈ 1.4142."),
        p("So again, the spreading is linear in time, not square-root. The two kinds of walk, discrete-time with a coin and continuous-time without one, are different models but share this ballistic behaviour. They are used in different algorithms."),
        h3("Where the two models come from"),
        p("Kempe’s survey, Section II, credits Aharonov, Davidovich and Zagury with coining the term quantum random walk in 1993. Farhi and Gutmann’s 1997 abstract proposed letting a quantum state evolve from the root of a decision tree instead of running a classical random walk down it, and gave trees where the classical walk needs exponential time but the quantum evolution only polynomial time. Their abstract adds that other classical algorithms also solve those trees in polynomial time. A separation against every classical algorithm came in the 2002 paper discussed below."),
      ],
    },
    {
      id: "cycle",
      heading: "Walks on a cycle: how fast do they mix?",
      blocks: [
        p("On a closed loop of N sites the walker eventually wraps around, and the question becomes mixing: how many steps until the probability is spread almost evenly over all N sites? Many classical sampling methods work by running a random walk until it has mixed."),
        p("I compared the two walks on cycles of 15, 31 and 63 sites. I chose odd cycles so that the classical walk, which would otherwise alternate between even and odd sites, settles to a steady distribution. I measured how far each distribution is from perfectly even using the total variation distance, which is half the sum of the absolute differences between the probabilities and 1/N. It is 0 for a perfectly even distribution and close to 1 for a distribution concentrated on a few sites."),
        p("The quantum walk is unitary, so it never settles. Aharonov, Ambainis, Kempe and Vazirani make exactly this point in the abstract of their paper on quantum walks on graphs: because the evolution is unitary and reversible, there is no stationary distribution, so they relax the definition of mixing. In my simulation the probability distribution keeps changing, and the total variation distance for a single time step stays around 0.3 to 0.4 forever. What does converge is the time average: take the average of the distributions over all steps so far. Kempe’s survey, Section IV D.1, uses exactly this average (the mean of the distributions at steps 1 to t) and states that on the cycle it converges to the uniform distribution when the walk starts at a single position. That averaged distribution gets close to even much sooner than the classical walk does."),
        table(
          ["Cycle size N", "Classical steps until distance < 0.1", "Quantum steps (time-averaged) until distance < 0.1", "Classical ÷ quantum"],
          [
            ["15", "84", "13", "6.5"],
            ["31", "360", "28", "12.9"],
            ["63", "1,489", "59", "25.2"],
          ],
          "Mixing on odd cycles, computed by me. The classical count grows roughly as N², and the quantum time-averaged count grows roughly in proportion to N. The ratio roughly doubles whenever N doubles."
        ),
        p("The pattern is the same quadratic-to-linear change we saw for spreading on the line. Doubling the cycle from 31 to 63 sites multiplies the classical number by about 4.1 (360 to 1,489) and the quantum number by about 2.1 (28 to 59)."),
        table(
          ["N", "Step count", "Quantum distance at that single step", "Quantum distance, time-averaged", "Classical distance"],
          [
            ["15", "225", "0.2729", "0.006", "0.0044"],
            ["15", "2,000", "0.3274", "0.0003", "0.0"],
            ["31", "961", "0.3636", "0.0033", "0.0045"],
            ["31", "2,000", "0.3919", "0.001", "0.0"],
            ["63", "2,000", "0.3468", "0.0036", "0.0529"],
            ["63", "3,969", "0.2398", "0.0023", "0.0046"],
          ],
          "Single-step versus time-averaged distances for the quantum walk. The instantaneous distribution never becomes even (distance 0.27 to 0.39), but the average does."
        ),
        callout("Why the average matters, and why it is a caveat", "The quantum walk does not mix in the classical sense, because a measurement at a given time still shows a lumpy distribution. The fast convergence is for a time-averaged distribution, which you would get by choosing the number of steps at random. This is the notion of mixing used by Aharonov, Ambainis, Kempe and Vazirani and in Kempe’s survey, but you must not claim that the quantum walk reaches an even distribution at a specific time."),
        p("My three cycle sizes are consistent with the published statements. Nayak and Vishwanath’s abstract says that because the Hadamard walk spreads linearly, the same walk on a circle mixes in linear time, against quadratic time for the classical walk. The abstract of Aharonov, Ambainis, Kempe and Vazirani says the quantum walk on the cycle is almost quadratically faster than the classical one under each of their measures (mixing time, filling time and dispersion time). Kempe’s survey quotes a bound on the quantum mixing time of at most N log N ÷ ε³ for closeness ε, and contrasts it with classical mixing on the cycle of order N² log(1/ε). My own data covers only N = 15, 31 and 63 with one coin, so I use it as an illustration of those results, not as evidence for any particular constant."),
        callout("A limit on the speed-up", "The same paper by Aharonov, Ambainis, Kempe and Vazirani also proves, according to its abstract, a lower bound showing that for the mixing measures they study a quantum walk can be at most polynomially faster than a classical one. So fast mixing alone cannot give an exponential advantage. The exponential result later in this lesson comes from a different kind of task: crossing a specially built graph from one end to the other."),
      ],
    },
    {
      id: "why",
      heading: "Why interference makes the walker go faster",
      blocks: [
        p("Where does the speed come from? A classical walker’s successive steps are independent random signs, and a sum of t random signs has size of order √t."),
        p("In the quantum walk the coin carries information from one step to the next. The coin state after the Hadamard is correlated with the previous coin state, because the Hadamard is a fixed matrix, not a fresh random flip. The shift then moves each coin component in a definite direction. The result is that the amplitude at an outward position gets contributions from many paths that line up in phase, while the amplitude near the origin gets contributions that largely cancel. At step 4, the origin’s probability fell from the classical 0.375 to 0.125. As the number of steps grows, this reinforcement of outward-moving components becomes extreme."),
        p("The location of the humps gives a hint of the mechanism. My simulations show the humps near t/√2 ≈ 0.707 t, and the standard deviation near 0.541 t. These numbers suggest that the walker has a maximum effective speed of about 0.707 sites per step, less than the speed limit of the model, which is 1 site per step. The interval from −t/√2 to t/√2 is the one stated in Nayak and Vishwanath’s abstract; the other constants here are observations from my simulation, not derivations."),
        p("In the same spirit, you can think of the quantum walk as a wave spreading out rather than a particle diffusing. Waves travel at a steady speed; diffusing particles slow down as they spread. The difference between the two is the difference between the linear and the square-root laws."),
      ],
    },
    {
      id: "uses",
      heading: "Where quantum walks are used in algorithms",
      blocks: [
        p("A quantum walk is not an algorithm by itself. It is a tool that algorithm designers use, much as the Fourier transform is a tool. The papers below each show a different side of this. For each one I say what its abstract (or, for Kempe, the full text) states."),
        h3("An overview of the field"),
        p("Kempe’s “Quantum random walks - an introductory overview”, submitted in March 2003, is a survey. Its abstract says it begins with a physical effect to motivate the main ideas, reviews the properties of quantum walks and how they differ from classical ones, covers both physical effects and computer-science applications, and mentions recent developments and open questions. The body is where this lesson drew its statements about the Hadamard walk’s drift, the symmetric starting coin, the time-averaged distribution and the mixing bound. If you want to go deeper than this lesson, it is the natural next reading."),
        h3("An exponential speed-up for a black-box problem"),
        p("Childs, Cleve, Deotto, Farhi, Gutmann and Spielman, in “Exponential algorithmic speedup by quantum walk”, first posted in September 2002, constructed a black-box problem where a quantum computer is exponentially faster than a classical one. According to the abstract, their quantum algorithm uses a continuous-time quantum walk instead of the quantum Fourier transform techniques used in earlier quantum algorithms, they show how to implement the walk efficiently in the oracular setting, and they prove that no classical algorithm can solve the problem with high probability in subexponential time. Kempe’s survey, Section III B, explains the analysis of their glued-trees graph by reducing it to a walk on a line of 2n + 1 states, which is why the line walks in this lesson are the right warm-up. The result matters because it shows an exponential speed-up from a different mechanism than the one in Shor’s and Simon’s algorithms."),
        h3("A polynomial speed-up for a practical question"),
        p("Ambainis, in “Quantum walk algorithm for element distinctness”, submitted in November 2003, studies the question of finding two equal items among N. The abstract says the algorithm uses O(N^(2/3)) queries, improving on an earlier O(N^(3/4)) algorithm by Buhrman and coauthors, that this matches a lower bound established by Shi and is therefore optimal, and that the approach generalises to finding k equal items among N with O(N^(k/(k+1))) queries. For comparison, here is a short argument for why a deterministic classical algorithm needs N − 1 queries in the worst case: if it has read only N − 2 items and found them all different, each of the two unread items could equal one of the read items or be new, so the algorithm cannot yet answer. For N = 1,000,000 items, N^(2/3) is 10,000 and N^(3/4) is about 31,623."),
        table(
          ["Paper", "Type of walk", "Result stated by the authors"],
          [
            ["Childs et al., 2002", "Continuous-time quantum walk", "A black-box problem solved exponentially faster than any classical algorithm can in subexponential time"],
            ["Ambainis, 2003", "Quantum walk on a search graph", "Element distinctness with O(N^(2/3)) queries, which matches a known lower bound"],
            ["Kempe, 2003", "Survey of discrete and continuous walks", "Overview of properties, differences from classical walks, applications and open questions"],
            ["Shenvi, Kempe and Whaley, 2002", "Coined walk used for search", "Search of N items with O(√N) oracle calls"],
            ["Szegedy, 2004", "Quantized walk built from a Markov chain", "Classical cost factor 1/(δε) improved to 1/√(δε); Grover and Ambainis recast as walks"],
          ],
          "What each opened paper states, from its abstract (and, for Kempe, its full text)."
        ),
        p("The speed-ups are sometimes polynomial (element distinctness, search) and, for a specially built black-box problem, exponential. All are statements about queries, and they do not automatically give a speed-up for a real task without an oracle."),
        h3("Search and the square-root rule"),
        p("Shenvi, Kempe and Whaley’s abstract notes that quantum walks on graphs can have exponentially faster hitting times than classical ones, but that it was unclear how to turn this into an algorithm. They propose a search algorithm built from a quantum walk that finds an item in a database of N items with O(√N) calls to the oracle, a quadratic improvement over classical search. The next section simulates a walk of this type."),
        p("Szegedy’s paper (its arXiv title is “Spectra of quantized walks and a √(δε) rule”) gives a general recipe. Take a symmetric Markov chain on n states, where either no state is marked or at least a fraction ε of them are, and let δ be its eigenvalue gap. According to the abstract, a simple classical walk algorithm has a cost with a factor 1/(δε) per walk and marking step, and the quantized walk replaces it with 1/√(δε). For a chain with δ = 0.01 and ε = 0.0001, that factor drops from 1,000,000 to 1,000."),
        callout("Connection to Grover’s algorithm", "Szegedy’s abstract states that Grover’s algorithm can be read as a quantum walk with memory. That is the precise sense in which walk-based search generalises Grover: Grover searches a set with no structure, and the walk framework searches the states of a Markov chain, with the cost set by the chain’s gap δ and the marked fraction ε."),
      ],
    },
    {
      id: "hypercube",
      heading: "A walk that searches: a simulation on the hypercube",
      blocks: [
        p("I simulated a coined walk search of the kind Shenvi, Kempe and Whaley describe. Their abstract gives only the O(√N) scaling, so the construction below is written out so you can reproduce it, and every number is from my simulation."),
        ol(
          "The graph is the n-dimensional hypercube: N = 2ⁿ vertices, each labelled by an n-bit string, with an edge between strings that differ in one bit. Each vertex has n neighbours, so the coin has n states, one per direction.",
          "Start in the uniform superposition over all N vertices and all n directions.",
          "At every unmarked vertex apply the n-dimensional Grover coin 2|s⟩⟨s| − I, where |s⟩ is the uniform superposition of directions. At the one marked vertex apply −I instead. Which coin to apply is decided by the oracle.",
          "Shift: the amplitude at vertex x with direction d moves to vertex x with bit d flipped, keeping direction d.",
          "After each step, record the probability of finding the walker at the marked vertex."
        ),
        table(
          ["n", "N = 2ⁿ", "Best step", "Probability at marked vertex", "Best step ÷ √N", "Random guess 1/N"],
          [
            ["4", "16", "4", "0.3906", "1.000", "0.0625"],
            ["6", "64", "8", "0.4118", "1.000", "0.0156"],
            ["8", "256", "18", "0.4345", "1.125", "0.0039"],
            ["10", "1,024", "38", "0.4350", "1.188", "0.00098"],
            ["12", "4,096", "75", "0.4481", "1.172", "0.00024"],
          ],
          "My simulation of the coined hypercube search. Each step uses the marking oracle once. The best step grows in proportion to √N, and the success probability stays a little below one half."
        ),
        p("Two patterns stand out. From n = 8 to n = 12, N grows 16 times and the best step count grows from 18 to 75, about 4.2 times, close to the factor √16 = 4. And the probability of finding the marked vertex at that step stays between 0.39 and 0.45, while a random guess would succeed with probability 1/N."),
        example(
          "Comparing with Grover’s algorithm at N = 4,096",
          "Grover: the rotation angle is θ = arcsin(1/√4096) = arcsin(1/64). The best whole number of iterations is ⌊π/(4θ)⌋ = 50, and the success probability is sin²(101 θ) ≈ 0.9999.",
          "Walk search (my simulation): 75 steps for success probability 0.4481.",
          "To reach a high success probability the walk must be repeated. With success 0.4481 per run, the expected number of runs until success is 1/0.4481 ≈ 2.23, or about 167 oracle uses.",
          "Conclusion: on the hypercube both scale as √N, but Grover’s algorithm uses fewer queries by a constant factor in this example. The point of walk search is not to beat Grover on an unstructured list; it is to search where moves are restricted to the edges of a graph."
        ),
        callout("What this simulation does not show", "It stores all N × n amplitudes, so it says nothing about circuit cost, and it tests one marked vertex on one graph family. The constants in the table belong only to my construction."),
      ],
    },
    {
      id: "limits",
      heading: "Limits and honest caveats",
      blocks: [
        ul(
          "The spreading results above are for a one-dimensional line and a cycle. Walks on other graphs, such as grids, behave differently; the only other graph simulated here is the hypercube, and only for search.",
          "The 0.5412 constant belongs to the Hadamard coin and one starting state. This lesson does not measure other coins.",
          "A fast spread does not make a walk a good search by itself. Algorithms use walks together with specially designed reflections or marked vertices.",
          "Query results are not running-time results. The claims in the papers cited here are about queries to an oracle or about proven bounds, and implementing a walk on a real graph needs an efficient way to describe that graph.",
          "Mixing speed-ups are limited. Aharonov, Ambainis, Kempe and Vazirani’s abstract states that, for the mixing measures they define, quantum walks can be at most polynomially faster than classical walks.",
          "Every simulation here is noiseless. Interference is what produces the fast spreading, so anything that destroys interference, such as measuring between steps, removes it; this lesson does not model hardware noise and makes no quantitative claim about it."
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["After 4 steps, what is the probability that the symmetric Hadamard walker is back at the origin, and what is it for the classical walker?", "Quantum: 0.125. Classical: 6/16 = 0.375."],
          ["The quantum standard deviation after 100 steps is 54.124. By what factor does it exceed the classical √100?", "54.124 ÷ 10 = 5.41."],
          ["Why does starting the coin in |0⟩ make the walk lopsided?", "The Hadamard matrix treats |0⟩ and |1⟩ asymmetrically (a minus sign appears for |1⟩), so interference pushes more probability left when the coin starts in |0⟩. In my simulation, 74.7% ends on the left after 100 steps."],
          ["For the continuous-time walk on a line, what is the standard deviation at t = 20?", "√2 × 20 = 28.284."],
          ["Roughly how many steps does a classical walker need to reach distance 1,000, and a quantum Hadamard walker?", "Classical: about 1,000,000. Quantum: about 1,000 ÷ 0.541 ≈ 1,848."],
          ["What does the abstract of the element distinctness paper say about the number of queries?", "O(N^(2/3)) queries, which matches a lower bound and so is optimal."],
          ["If the Hadamard walk’s distribution after t steps were exactly uniform on −t/√2 to t/√2, what would its standard deviation be, and why is the simulated value larger?", "A uniform distribution of half-width a has standard deviation a/√3, so (t/√2)/√3 = t/√6 ≈ 0.408 t. The simulated value is 0.5412 t because the real distribution is heavier near the two ends than in the middle."],
          ["Start the coin in |0⟩. What are the probabilities at positions −1 and +1 after three steps, and what would a classical walker give?", "Quantum: 0.625 at −1 and 0.125 at +1. Classical: 0.375 at each. Interference moved 0.25 of probability from +1 to −1."],
          ["A Markov chain has eigenvalue gap δ = 0.04 and marked fraction ε = 0.01. Compare the classical factor 1/(δε) with Szegedy’s quantum factor 1/√(δε).", "δε = 0.0004. Classical: 1/0.0004 = 2,500. Quantum: 1/√0.0004 = 1/0.02 = 50."],
          ["In the hypercube simulation, the best step count was 18 for N = 256 and 75 for N = 4,096. Is that consistent with √N scaling?", "N grew by 16, so √N grew by 4. The step count grew by 75 ÷ 18 ≈ 4.2, close to 4."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "A classical random walk spreads like √t; reaching distance d takes about d² steps.",
          "A discrete quantum walk alternates a Hadamard coin and a conditional shift, and interference changes the distribution.",
          "The first three steps match the classical probabilities exactly, and at step 4 the origin probability drops from 0.375 to 0.125.",
          "The Hadamard walk spreads linearly, with standard deviation about 0.5412 t; after 500 steps it is about 12 times wider than the classical walk.",
          "The distribution depends on the starting coin; a symmetric start needs the factor i.",
          "The continuous-time walk on a line spreads with standard deviation √2 t.",
          "A coined walk searches the hypercube in about √N steps; in my simulation, 75 steps gave 0.448 success at N = 4,096.",
          "Quantum walks give algorithms with proven query advantages: an exponential one for a specially built black-box problem (Childs and colleagues), an optimal O(N^(2/3)) for element distinctness (Ambainis), and a general square-root rule for Markov chains (Szegedy)."
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum random walks - an introductory overview", url: "https://arxiv.org/pdf/quant-ph/0303081v1", publisher: "arXiv (J. Kempe, 2003)", note: "Opened 19 December 2026. Opened the abstract page and the full text (PDF). Checked Section II (Aharonov, Davidovich and Zagury coined the term in 1993), Section III A (Hadamard walk: classical variance T against quantum variance growing as T², basis-state starts drift to one side, the start with the factor i is symmetric because one coin’s amplitudes stay real and the other’s imaginary), Section III B (glued-trees graph reduced to a line of 2n + 1 states; Bessel-function solution on a homogeneous line) and Section IV D.1 (time-averaged distribution converging to uniform on the cycle, mixing bound N log N ÷ ε³ against classical order N² log(1/ε))." },
    { title: "Quantum Walk on the Line", url: "https://arxiv.org/abs/quant-ph/0010117", publisher: "arXiv (A. Nayak and A. Vishwanath, 2000)", note: "Opened 19 December 2026. Abstract page: the Hadamard walk’s distribution after t steps is nearly uniform over [−t/√2, t/√2]; linear spreading means the walk on a circle mixes in linear time, against quadratic time classically." },
    { title: "Quantum Walks On Graphs", url: "https://arxiv.org/abs/quant-ph/0012090", publisher: "arXiv (D. Aharonov, A. Ambainis, J. Kempe, U. Vazirani, 2000)", note: "Opened 19 December 2026. Abstract page: unitary walks have no stationary distribution, so mixing is redefined; mixing, filling and dispersion times on the cycle are almost quadratically faster than classical; a lower bound shows at most a polynomial speed-up for these measures." },
    { title: "Quantum Computation and Decision Trees", url: "https://arxiv.org/abs/quant-ph/9706062", publisher: "arXiv (E. Farhi and S. Gutmann, 1997)", note: "Opened 19 December 2026. Abstract page: a quantum state evolving from the root of a decision tree reaches level n in polynomial time whenever the classical random walk does; some trees are exponential classically and polynomial quantumly, though other classical algorithms also solve those in polynomial time." },
    { title: "Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", publisher: "arXiv (Childs, Cleve, Deotto, Farhi, Gutmann, Spielman, 2002)", note: "Opened 19 December 2026. Abstract page: an oracular problem solved exponentially faster on a quantum computer using a continuous-time quantum walk instead of Fourier-transform methods, implemented efficiently in the oracular setting, with a proof that no classical algorithm solves it with high probability in subexponential time. Submitted 24 September 2002." },
    { title: "A Quantum Random Walk Search Algorithm", url: "https://arxiv.org/abs/quant-ph/0210064", publisher: "arXiv (N. Shenvi, J. Kempe, K. B. Whaley, 2002)", note: "Opened 19 December 2026. Abstract page: a search algorithm built from a quantum random walk that searches N items with O(√N) oracle calls, a quadratic improvement over classical search; notes that faster hitting times had not previously been turned into an algorithm." },
    { title: "Quantum walk algorithm for element distinctness", url: "https://arxiv.org/abs/quant-ph/0311001", publisher: "arXiv (A. Ambainis, 2003)", note: "Opened 19 December 2026. Abstract page: O(N^(2/3)) queries, improving the O(N^(3/4)) algorithm of Buhrman and coauthors, matching Shi’s lower bound; generalises to k equal items with O(N^(k/(k+1))) queries. Submitted 1 November 2003." },
    { title: "Spectra of Quantized Walks and a √(δε) rule", url: "https://arxiv.org/abs/quant-ph/0401053", publisher: "arXiv (M. Szegedy, 2004)", note: "Opened 19 December 2026. Abstract page: quantized walks from a symmetric Markov chain with gap δ and marked fraction at least ε; classical cost factor (℘1 + ℘2)/(δε) improved to (℘1 + ℘2)/√(δε); reinterprets the algorithms of Grover and Ambainis as quantum walks with memory." },
  ],
};
