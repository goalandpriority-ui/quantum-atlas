export const WALK_REVIEWED = "December 2026";

export type WSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "coins" | "first" | "spread" | "tail" | "cycle" | "ctqw";
};

export type WalkGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: WSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "Y. Aharonov, L. Davidovich and N. Zagury, “Quantum random walks” (1993)", note: "The earliest paper usually cited for the idea of a walk whose steps are controlled by a quantum coin." },
  { label: "E. Farhi and S. Gutmann, “Quantum computation and decision trees” (1998)", note: "Introduced the continuous-time quantum walk as a tool for algorithms." },
  { label: "J. Kempe, “Quantum random walks: an introductory overview” (2003)", note: "A widely read survey of discrete-time walks, including the line, the cycle and the hitting-time results." },
  { label: "N. Konno, work on limit distributions of the Hadamard walk (about 2002)", note: "Derived the limiting shape of the distribution and the linear spread. This page quotes the limits from memory and checks them numerically." },
  { label: "A. Childs et al., “Exponential algorithmic speedup by quantum walk” (2003)", note: "A walk on a pair of glued trees that is exponentially faster than any classical algorithm in an oracle setting." },
  { label: "N. Shenvi, J. Kempe and K. B. Whaley, “A quantum random walk search algorithm” (2003)", note: "A walk-based search on the hypercube that reaches Grover’s square-root speed.", href: "/algorithms/quantum-walk-search" },
  { label: "A. Childs, “Universal computation by quantum walk” (2009)", note: "Shows that a continuous-time walk on a suitable graph can perform any quantum computation." },
];

export const guides: WalkGuide[] = [
  {
    slug: "what-is-a-quantum-walk",
    title: "What is a quantum walk?",
    summary: "A quantum walk is the quantum version of a random walk: instead of one walker taking random steps, amplitudes move over many paths at once and interfere. The result spreads very differently.",
    minutes: 9,
    sections: [
      {
        h: "The classical random walk in a minute",
        p: [
          "Put a walker at position 0 on a line. At each step, flip a fair coin. Heads, move one step right. Tails, move one step left. After t steps the walker is somewhere, and we can ask where. The chance of each position is given by the binomial distribution, which for large t looks like a bell curve centred at 0. The typical distance from the start, measured as the standard deviation, is the square root of t. After 100 steps the walker is typically about 10 sites from where it began.",
          "This square-root law is why random walks are slow explorers. To get ten times farther you need a hundred times more steps. Many classical algorithms, from estimating volumes to solving certain satisfiability problems, are built on random walks, and their running time is controlled by how fast the walk spreads or mixes.",
        ],
      },
      {
        h: "Two things you must change to make it quantum",
        list: [
          "The coin becomes a qubit. Instead of a random outcome, the walker carries a two-state coin register, with states we label left and right. The coin can be in a superposition of both.",
          "Probabilities become amplitudes. Instead of tracking the chance of each position, we track a complex amplitude for each pair of position and coin state. Amplitudes of different paths that reach the same place are added before squaring, so they can cancel or reinforce.",
        ],
        p: [
          "Each step then has two parts. First, apply a coin operation, a unitary 2 × 2 matrix on the coin register. The standard choice is the Hadamard gate. Second, apply a shift: if the coin says left, the position decreases by 1, and if it says right, the position increases by 1. Because the shift depends on the coin, the walker and coin become entangled.",
        ],
        formula: ["one step  =  shift ∘ (coin ⊗ identity on position)"],
      },
      {
        h: "No random choices, and still a probability distribution",
        p: [
          "Nothing in this evolution is random. The state after t steps is a definite set of amplitudes that you can compute exactly, and that is what the lab does. Randomness enters only at the end, when you measure the position and get one site, with the probability set by the squared amplitudes. The distribution you see in the lab is the distribution of those measurement outcomes, not the path of a single walker.",
          "That is a major conceptual difference. A classical walker has a position at every moment, and the distribution describes our ignorance. A quantum walker does not have a position in between: the distribution is the shape of the amplitude, and the interference that shapes it needs the unmeasured amplitude to exist at every site at once. If you measured the walker at every step you would destroy the interference and get back an ordinary random walk.",
        ],
        callout: "Measure the walker after every step and it becomes a classical random walk. Leave it alone until the end and the paths interfere.",
      },
      {
        h: "What you see in the lab",
        p: [
          "Open the Walk on a line tab with the Hadamard coin and the balanced start. After 60 steps the distribution is not a bell curve. It is spread across most of the range between about −42 and +42, which is 0.7 times 60, with the largest bars near the edges and a shallow region in the middle. The standard deviation is about 0.54 times the number of steps. For a classical walk with the same number of steps it is about 7.7.",
          "The table below gives the exact first steps of the walk from the left-pointing coin. Look at the entries that are zero. At step 2 the walker is never at −1 or +1, because the coin and shift force it to even sites on even steps, as in the classical walk. At step 3 something new appears: the chance at position −1 is 0.625, much larger than the classical 0.375, and the chance at +1 is only 0.125. The interference has already tilted the distribution.",
        ],
        table: "first",
      },
      {
        h: "Two families of quantum walk",
        list: [
          "Discrete-time walks, with a coin and a shift, as above. They are easy to picture and the lab’s first three tabs use them.",
          "Continuous-time walks, with no coin. The walker evolves under a Hamiltonian built from the graph, so amplitude flows to neighbouring sites continuously. The fourth tab shows one.",
        ],
        p: ["The two families behave alike in many ways. They both spread linearly with time and both interfere. The details differ, and the later guides take each in turn."],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: start with the Hadamard coin and the balanced start", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
      { label: "Dictionary: quantum walk", href: "/dictionary/quantum-walk" },
    ],
    faq: [
      { q: "Is a quantum walk random?", a: "The evolution is deterministic. Randomness appears only when you measure at the end, so the plotted distribution is the distribution of measurement results." },
      { q: "Why is a coin needed?", a: "A unitary shift alone cannot choose between left and right. The coin gives each position two internal states, so the shift can be reversible while still moving amplitude both ways." },
      { q: "What happens if I measure every step?", a: "You get back a classical random walk, because measuring removes the amplitudes that would interfere." },
    ],
    related: ["the-hadamard-walk-step-by-step", "why-quantum-walks-spread-faster", "choosing-the-coin-and-the-starting-state"],
  },
  {
    slug: "the-hadamard-walk-step-by-step",
    title: "The Hadamard walk, step by step",
    summary: "Work through the first three steps of the Hadamard walk by hand, see where each amplitude goes, and learn why the distribution leans to one side when the coin starts pointing left.",
    minutes: 10,
    sections: [
      {
        h: "Set-up",
        p: [
          "The walker sits at site 0 and the coin starts in the left state |L⟩. A step is a Hadamard on the coin followed by a shift. The Hadamard gate turns |L⟩ into (|L⟩ + |R⟩)/√2 and turns |R⟩ into (|L⟩ − |R⟩)/√2. The shift sends the L part one site to the left and the R part one site to the right.",
          "We will write each amplitude as a number in front of a pair (position, coin). To keep the arithmetic readable, write 1/√2 as r, with r² = 1/2.",
        ],
      },
      {
        h: "Step 1",
        p: [
          "Start with 1·(0, L). The coin gives r·(0, L) + r·(0, R). The shift moves the first term to (−1, L) and the second to (+1, R). So after one step there is amplitude r at (−1, L) and amplitude r at (+1, R). Each position has chance r² = 1/2.",
          "This is the same as the first step of a classical walk. No interference is possible yet, because only one path leads to each site.",
        ],
      },
      {
        h: "Step 2",
        p: [
          "Apply the coin to each of the two components. At site −1, the coin L becomes r(L + R), so we get r·r = 1/2 for (−1, L) and 1/2 for (−1, R). At site +1, the coin R becomes r(L − R), so we get r·r = 1/2 for (+1, L) and −1/2 for (+1, R). Now shift. (−1, L) goes to (−2, L), (−1, R) goes to (0, R), (+1, L) goes to (0, L), and (+1, R) goes to (+2, R).",
          "Site 0 now holds two amplitudes, 1/2 for coin R and 1/2 for coin L. Their squared sizes add to 1/4 + 1/4 = 1/2. Sites ±2 each get 1/4. The distribution is 1/4, 1/2, 1/4 at −2, 0, 2. This is identical to the classical walk again. The difference arrives with the next step, because now two paths with different signs meet at the same site.",
        ],
      },
      {
        h: "Step 3: where interference first matters",
        p: [
          "After step 2 the four amplitudes are 1/2 at (−2, L), 1/2 at (0, R), 1/2 at (0, L) and −1/2 at (+2, R). Apply the Hadamard to each. (−2, L) becomes (r/2)(L + R). (0, R) becomes (r/2)(L − R). (0, L) becomes (r/2)(L + R). (+2, R) becomes −(r/2)(L − R), which is −(r/2)L + (r/2)R. Now shift: every L part moves one site left and every R part one site right.",
          "Collect what lands on each site. At −3: (r/2) in L, chance 1/8. At −1: L amplitude r/2 + r/2 = r, and R amplitude r/2, chance 1/2 + 1/8 = 5/8. At +1: L amplitude −r/2, and R amplitude −r/2 + r/2 = 0, chance 1/8. At +3: R amplitude r/2, chance 1/8. The exact chances are 0.125 at −3, 0.625 at −1, 0.125 at +1 and 0.125 at +3.",
          "A classical walk would give 0.125, 0.375, 0.375, 0.125. The quantum walk has moved 0.25 of probability from site +1 to site −1. Look at the R component at site +1: it receives −r/2 from one path and +r/2 from another, and the two cancel exactly. At site −1 the two L contributions have the same sign and add. You can verify the numbers in the first table of the previous guide or in the lab by setting the steps to 3 and the start to |L⟩.",
        ],
        callout: "The first three steps show everything: no difference at steps 1 and 2, where each site has only one route, then a lopsided distribution at step 3 where routes meet with different signs.",
      },
      {
        h: "Why the walk leans left",
        p: [
          "The Hadamard matrix has a minus sign in only one place, the entry that takes |R⟩ to the minus combination. Starting the coin in |L⟩ places more of the early amplitude on that asymmetric branch, so the cancelling happens on the right-hand side more than on the left. In the lab the effect is clear: from |L⟩ at 100 steps the average position is about −29, and starting from |R⟩ gives the mirror image, about +29.",
          "A one-sided start is not the only way to get a symmetric result. Starting the coin in the balanced state (|L⟩ + i|R⟩)/√2 gives a perfectly symmetric distribution, because the imaginary factor cancels the asymmetry in the interference. That is the default start in the lab.",
        ],
      },
      {
        h: "A check you can run",
        list: [
          "In the lab, set Steps to 2 with the |L⟩ start. You should see 0.25, 0.5, 0.25 at −2, 0, 2.",
          "Set Steps to 3. You should see 0.125 at ±3, 0.625 at −1 and 0.125 at +1.",
          "Change the start to |R⟩. The picture mirrors.",
          "Change to the balanced start at 3 steps. The distribution is symmetric.",
        ],
        p: ["Every number here is produced by the same exact simulation that powers the rest of the lab, and the lab’s total-chance line stays at 1.000000 through all of these."],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: set Steps = 3 and start = |L⟩", href: "/quantum-walk-lab" },
      { label: "Dictionary: Hadamard gate", href: "/dictionary/hadamard-gate" },
      { label: "Learn: Interference, visually", href: "/learn/interference-visual" },
    ],
    faq: [
      { q: "Why are the first two steps the same as a classical walk?", a: "Each site can be reached by only one route in the first two steps, so there is nothing to interfere. Interference needs at least two routes to the same site." },
      { q: "Why does the Hadamard coin favour one side?", a: "Because its matrix is not symmetric under swapping left and right: only one entry has a minus sign. A balanced start state cancels this." },
      { q: "Do the chances always sum to 1?", a: "Yes. Every step is a unitary operation, so the total chance is exactly 1. The lab shows this number." },
    ],
    related: ["what-is-a-quantum-walk", "choosing-the-coin-and-the-starting-state", "why-quantum-walks-spread-faster"],
  },
  {
    slug: "why-quantum-walks-spread-faster",
    title: "Why quantum walks spread faster than random walks",
    summary: "The spread of a quantum walk grows in proportion to the number of steps, against the square root for a classical walk. See the numbers, the shape and the cause.",
    minutes: 9,
    sections: [
      {
        h: "The headline numbers",
        p: [
          "For a classical walk on a line, the standard deviation of the position after t steps is the square root of t. For the Hadamard quantum walk with the balanced start, the standard deviation grows in proportion to t. The table shows the lab’s exact values.",
        ],
        table: "spread",
      },
      {
        h: "Reading the table",
        p: [
          "The Quantum / t column settles at 0.5412 and does not move any more: 0.5414 at 50 steps and 0.5412 from 100 steps on, in the lab’s results. The value 0.5412 is the square root of 1 − 1/√2, which is the known limit for the Hadamard walk from the literature. This page checked it numerically rather than deriving it.",
          "The classical column grows slowly. At 400 steps the quantum spread is about 217 sites and the classical one is 20. The ratio of the two grows like √t, so the longer you run, the larger the advantage in spread. A quantum walk of 400 steps explores a region about eleven times as wide as a classical walk of the same length.",
        ],
      },
      {
        h: "The shape: edges, not a bell",
        p: [
          "The quantum distribution is almost flat across the middle and has a sharp front near 0.71 times the number of steps, followed by a steep cliff. At 100 steps the largest bars sit at −68 and +68, and the chance of finding the walker more than 0.7072 × 100 sites from the start is about 4 percent: about 96 percent of the probability lies inside that band. The centre of the picture is shallow: the chance at site 0 is 0.0063 against a peak value of 0.0761 at the edge.",
          "The position of the front matters. It corresponds to the fastest group velocity of the walk, which for the Hadamard coin is 1/√2 sites per step. No part of the distribution moves out faster than that. It is a maximum speed set by the structure of the step.",
        ],
      },
      {
        h: "Why: amplitudes add",
        p: [
          "In a classical walk the chance of arriving at a site is the sum over paths of the chance of each path. Every term is positive, so the walk piles up near the start, where there are the most paths. In a quantum walk, the amplitude is the sum over paths of a complex number, and the chance is the squared size of the sum. Paths with opposite signs cancel, and the cancellation is strongest near the centre, where many paths arrive with differing phases. At the edges the paths are fewer and arrive in phase, so they add.",
          "Another way to see this is by symmetry in momentum space. The shift operator is diagonal in a basis of plane waves. Each plane wave moves at a fixed speed set by its wave number. A start at a single site contains all wave numbers at once, so the walker spreads out at all speeds up to the maximum. That is ballistic motion: distance in proportion to time. A classical walker is diffusive, because its random steps keep cancelling in direction.",
        ],
        callout: "Quantum walk: distance grows with t, like a wave front. Classical walk: distance grows with √t, like diffusion.",
      },
      {
        h: "The tail",
        p: ["The practical consequence of the shape is in the tail. After 100 steps the classical chance of being 30 or more sites from the start is about 0.35 percent, and of being 50 or more is about 6 in 10 million. For the quantum walk the same two chances are about 80 percent and 62 percent. The table gives exact numbers for four distances."],
        table: "tail",
      },
      {
        h: "What it does not mean",
        p: [
          "A faster spread does not make a quantum walk a faster general-purpose search. A walker that reaches a distance quickly may also miss a target that lies in the shallow centre of the pattern. The algorithmic uses of quantum walks rely on more specific effects, like the way amplitude concentrates on a marked vertex, which the guide on applications covers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Quantum against classical tab: slide the steps and watch the ratio", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Is the spread exactly 0.5412 times t?", a: "It approaches that value as the number of steps grows. At 50 steps the lab gives 0.5414 and from 100 steps it is 0.5412 at four decimal places." },
      { q: "What makes the walk ballistic?", a: "A single-site start contains every wave number, and each moves at its own fixed speed up to a maximum. The walker spreads across all those speeds." },
      { q: "Does every quantum walk spread linearly?", a: "On a line with a coin that mixes the directions, yes. A coin that never mixes them, such as the identity, moves in a straight line, and a coin that swaps them every step does not spread at all." },
    ],
    related: ["what-is-a-quantum-walk", "choosing-the-coin-and-the-starting-state", "what-quantum-walks-are-good-for"],
  },
  {
    slug: "choosing-the-coin-and-the-starting-state",
    title: "Choosing the coin and the starting state",
    summary: "The coin and the starting coin state shape the whole distribution. This guide compares four coins and three starts, and explains why a symmetric result needs a careful choice.",
    minutes: 8,
    sections: [
      {
        h: "What a coin is allowed to be",
        p: [
          "A coin for the two-direction walk is any 2 × 2 unitary matrix. The lab uses real matrices to keep the picture simple: the Hadamard matrix, the identity, the swap (Pauli X) and a rotation by 30 degrees. The table lists them. Complex coins give additional shapes, and a general coin can be reduced to a few parameters up to simple changes of the starting state.",
        ],
        table: "coins",
      },
      {
        h: "Four coins, four behaviours",
        list: [
          "Hadamard: mixes the directions evenly. The distribution has two broad humps near the edges at about 0.71 times the number of steps, and the spread is about 0.54 times the step count.",
          "Identity: no mixing at all. The coin is never changed, so if the walker starts moving left it moves left for ever. The distribution is a single spike at −t (or +t). There is no interference.",
          "Swap (Pauli X): the coin flips every step, so the walker goes left, then right, then left. It bounces between two neighbouring sites and does not spread.",
          "Rotation by 30 degrees: mixes the directions less strongly than Hadamard. The walker tends to keep its direction. In the lab, with the balanced start at 100 steps, the spread is about 0.707 times the step count and the edges sit near 0.84 to 0.87 times the step count.",
        ],
        p: [
          "The last case is a useful surprise: a gentler coin gives a wider walk. The reason is that a coin close to the identity is close to the straight-line motion of the identity coin, which has the highest possible speed, one site per step. A coin that mixes strongly slows the front down. Hadamard sits at the middle: its front moves at about 0.71 sites per step.",
        ],
      },
      {
        h: "The role of the starting coin state",
        p: [
          "The walker’s initial position is a single site, but the coin can start in any superposition of left and right. This makes a big difference. Three starts are in the lab: |L⟩, |R⟩ and the balanced state (|L⟩ + i|R⟩)/√2.",
          "For the Hadamard coin, |L⟩ gives a distribution tilted to the left, with an average position of about −29 after 100 steps, and |R⟩ gives the mirror image. The balanced start gives a symmetric distribution with the average at 0. The factor i in the balanced state is not decoration. A start with a plus sign, (|L⟩ + |R⟩)/√2, is not symmetric for the Hadamard coin, because the real signs in the Hadamard matrix then keep the asymmetry. The imaginary factor is what makes the interference even on both sides.",
        ],
      },
      {
        h: "A practical rule",
        list: [
          "If you want a symmetric distribution with the Hadamard coin, use the balanced start with the factor i.",
          "If you want to see the effect of the coin alone, compare the same start across coins.",
          "If you want to see the effect of the start alone, compare the same coin across starts.",
          "Whatever you pick, the total probability stays at 1, and the lab shows that as a check.",
        ],
        p: [
          "Choice of coin is a design decision in walk-based algorithms. In searching, for instance, the coin is chosen so that amplitude piles up on a marked vertex. It is not enough to pick the Hadamard gate by habit. The literature on search walks lists which coin works for which graph, and I would check the source for specifics before relying on any one choice.",
        ],
        callout: "The coin sets how the walk mixes, and the start decides which side the interference favours. Both belong in the description of any quantum walk.",
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a line tab: switch coin and start and compare", href: "/quantum-walk-lab" },
      { label: "Lab, Walk on a line tab: set the coin to Identity", href: "/quantum-walk-lab" },
    ],
    faq: [
      { q: "Why does the balanced start need an i?", a: "The Hadamard matrix is real with one minus sign, which treats left and right differently. An imaginary relative phase in the start state compensates for this and makes the interference symmetric." },
      { q: "Does a bigger spread mean a better coin?", a: "No. The best coin depends on the task. A wide spread is useful for exploring, and a different coin may be needed to concentrate amplitude on a target." },
      { q: "Can the coin change from step to step?", a: "Yes. Walks with time-dependent coins exist, but the lab keeps one coin so the effect is clear." },
    ],
    related: ["the-hadamard-walk-step-by-step", "why-quantum-walks-spread-faster", "quantum-walks-on-cycles-and-mixing"],
  },
  {
    slug: "quantum-walks-on-cycles-and-mixing",
    title: "Quantum walks on cycles: mixing and what never settles",
    summary: "A classical walk on a ring settles to the uniform distribution. A quantum walk never does, but its time average gets very close. See the numbers and the reason.",
    minutes: 9,
    sections: [
      {
        h: "Why look at a ring",
        p: [
          "A line is infinite, so the walker can run off for ever. A ring of n sites is finite, so the question changes from how far the walker spreads to whether it settles into a steady distribution. For a classical walk the answer is yes: after enough steps the chance of being at each site is almost exactly 1/n. How quickly this happens is the mixing time, and it controls the running time of many sampling algorithms.",
          "The walk in the lab starts at site 0 of a ring with 5 to 31 sites. The distance from the uniform distribution is measured by the total variation distance, half the sum of the absolute differences between the walk’s chances and 1/n. It is 0 when the distribution is perfectly even and close to 1 when it is concentrated on a single site.",
        ],
      },
      {
        h: "The parity problem on even rings",
        p: [
          "Each step moves the walker by exactly one site, so after an even number of steps it is on sites of one parity, and after an odd number on the other. On a ring with an even number of sites, this stays true for ever: half of the sites have chance zero at any given step, and the distance from uniform is at least 0.5. Both the classical and the quantum walk suffer from this, and the lab says so when you choose an even n. Use an odd ring, such as 11, to see mixing.",
        ],
      },
      {
        h: "The numbers on an 11-site ring",
        p: [
          "The table shows the Hadamard walk with the balanced start on 11 sites, next to a classical walk. The classical distance from uniform falls steadily: 0.44 at 10 steps, 0.08 at 50 steps and 0.0002 at 200 steps. The quantum distance does not fall. It is 0.34 at 10 steps, 0.25 at 50 steps and 0.49 at 200 steps: it bounces up and down without settling.",
        ],
        table: "cycle",
      },
      {
        h: "Why a quantum walk cannot settle",
        p: [
          "A unitary evolution on a finite system is quasi-periodic. Its eigenvalues are phases that never decay, so the state keeps rotating and comes close to earlier states again and again. There is nothing like friction to damp the motion, so the instantaneous distribution has no limit. A classical random walk, by contrast, loses information at every step because the coin is random, and that loss is what drives it to the uniform distribution.",
          "This is not a sign of failure. It is a fingerprint of unitarity. Quantum computers cannot throw information away in the middle of a computation, so the walk keeps all of it.",
        ],
      },
      {
        h: "What does settle: the time average",
        p: [
          "Take the distribution at every step from 0 to T and average it. The last column of the table does that, and the distance from uniform of the average falls: about 0.0069 for T = 200 on the 11-site ring and 0.0006 for T = 1000 (this page’s own simulation). So a quantum walk mixes in the weaker sense that if you stop it at a randomly chosen time, the site you see is close to uniform. This is called average mixing, and it is the notion used in much of the literature on mixing of quantum walks.",
          "A practical consequence is that a walk-based sampling algorithm does not run for as long as it can and read off the answer. It chooses a random stopping time, or it is designed around hitting times, the number of steps to first reach a particular vertex, rather than around convergence.",
        ],
        callout: "Instantaneous distribution: never settles. Time average: gets close to uniform. The two are different questions, and only the second has a good answer.",
      },
      {
        h: "How to try this yourself",
        list: [
          "Open the Walk on a cycle tab, leave n = 11 and the Hadamard coin, and move the Steps slider. Watch the quantum bars change shape from step to step and not flatten.",
          "Look at the distance-from-uniform table: the classical column falls and the quantum column does not.",
          "Compare the quantum number averaged over steps 0 to 200 and note how small it is.",
          "Set n to 12. Both distances are stuck near 0.5.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Walk on a cycle tab: n = 11, Hadamard coin", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Does the quantum walk mix faster than the classical one?", a: "In the average sense it can, depending on the graph. This page shows only the 11-site ring, where the time average gets close to uniform. Generalising needs the research literature." },
      { q: "Why does the distance for an even ring stay at 0.5?", a: "Because the walker is on sites of one parity at each step, so half the sites have chance zero." },
      { q: "Is the instantaneous distribution ever uniform?", a: "It may come close for particular steps on particular rings, but it does not stay there. There is no limit." },
    ],
    related: ["why-quantum-walks-spread-faster", "continuous-time-quantum-walks", "what-quantum-walks-are-good-for"],
  },
  {
    slug: "continuous-time-quantum-walks",
    title: "Continuous-time quantum walks",
    summary: "No coin, no steps. A continuous-time walk lets amplitude flow along the edges of a graph under a Hamiltonian. Its spread is ballistic, with a variance of 2t² against 2t for the classical version.",
    minutes: 9,
    sections: [
      {
        h: "The idea",
        p: [
          "A classical continuous-time random walk has a walker that hops to each neighbouring site at a fixed rate. The probability of each site changes smoothly in time according to a rate equation. The quantum counterpart replaces the rate equation with the Schrödinger equation, using the graph’s adjacency matrix as the Hamiltonian. The adjacency matrix has a 1 for every pair of connected sites and a 0 elsewhere.",
          "This idea was introduced for algorithm design by Farhi and Gutmann in 1998. Because it has no coin, the state is just one amplitude per site, and nothing else needs to be chosen: the graph defines the walk.",
        ],
        formula: ["amplitude at site x at time t  =  ⟨x| e^(−i·A·t) |0⟩,  where A is the adjacency matrix"],
      },
      {
        h: "Solving it on a ring",
        p: [
          "On a ring of n sites the adjacency matrix is diagonalised by plane waves. The eigenvalues are 2cos(2πk/n) for k from 0 to n − 1. Each plane wave just picks up a phase, so the amplitude at site x is a sum of n phases:",
        ],
        formula: ["ψ(x, t)  =  (1/n) Σ over k  e^(2πi·k·x/n) · e^(−2i·t·cos(2πk/n))"],
      },
      {
        h: "The classical comparison",
        p: [
          "The classical walk on the same ring hops to each neighbour at rate 1. The same plane waves diagonalise its rate equation, and each plane wave decays, with a decay rate 2 − 2cos(2πk/n). The sum has the same shape as the quantum formula, with a real decaying factor in place of a phase. That one difference, a decay in place of a rotation, separates diffusion from ballistic motion.",
        ],
      },
      {
        h: "Variance: 2t² against 2t",
        p: [
          "On a large ring, before the walker wraps around, the variance of the displacement is 2t² for the quantum walk and 2t for the classical one. The table shows the lab’s exact values on a 512-site ring: 50 against 10 at t = 5, and 800 against 40 at t = 20. These are equalities in the lab’s output, not approximations, to the two decimal places printed.",
        ],
        table: "ctqw",
      },
      {
        h: "The shape of the quantum walk",
        p: [
          "On an infinite line the amplitudes can be written with Bessel functions, with a magnitude equal to the Bessel function J_x(2t) at site x. The lab checks one case: at t = 0.5 the chance at site 0 is the square of the Bessel function J₀(1), 0.58553, and the lab’s exact sum gives 0.58553. The front of the distribution moves at 2 sites per unit time, since the eigenvalue 2cos(k) changes with wave number k at a rate of at most 2. Behind the front, the distribution oscillates, with the largest peaks right at the front.",
          "On a finite ring, the front goes round and meets itself. The picture then shows interference between the two arms, which the lab flags when 2t exceeds half the ring size. At that point the plot shows an interference pattern, and it is the reason the lab offers a large ring for the variance check.",
        ],
      },
      {
        h: "Why this version matters for algorithms",
        p: [
          "The continuous-time walk is the version used in several of the best-known walk-based speedups, including the glued-trees result of Childs and colleagues in 2003. Childs showed in 2009 that a continuous-time walk on a suitably built graph can run any quantum computation, so the walk is a universal model and not only a toy. Both are results from the literature that this page cites from memory and does not reproduce.",
        ],
        callout: "Ballistic spread, a variance that grows like t², is the signature of coherent motion. The classical walk loses coherence at every hop and grows like t.",
      },
    ],
    tryIt: [
      { label: "Lab, Continuous-time walk tab: raise t and read the two variances", href: "/quantum-walk-lab" },
      { label: "Dictionary: quantum walk", href: "/dictionary/quantum-walk" },
    ],
    faq: [
      { q: "Is the continuous-time walk a limit of the discrete one?", a: "In suitable limits the two are related, but they are different models with different state spaces. The continuous-time walk needs no coin." },
      { q: "Why does the lab use a 512-site ring for the variance?", a: "So the front has not wrapped around at the times shown, which would change the variance." },
      { q: "What is the Hamiltonian?", a: "The adjacency matrix of the graph. Other choices, such as the graph Laplacian, give related walks. The lab uses the adjacency matrix." },
    ],
    related: ["quantum-walks-on-cycles-and-mixing", "what-quantum-walks-are-good-for", "why-quantum-walks-spread-faster"],
  },
  {
    slug: "what-quantum-walks-are-good-for",
    title: "What quantum walks are good for",
    summary: "Spreading faster on a line is a picture, not an algorithm. The real uses are searching a graph, exploring special graphs exponentially faster than any classical method, and universal computation.",
    minutes: 9,
    sections: [
      {
        h: "The honest starting point",
        p: [
          "The lab shows that a quantum walk on a line spreads faster than a classical one. That is true, and it is a good way to see interference at work. It does not by itself give a useful algorithm. Nobody needs to cover a line faster. The walks that matter in computing are walks on graphs whose vertices are the states of a problem, and the questions are about hitting a marked vertex, or reaching a distant region of the graph.",
          "The results below are from the research literature. This page states them from memory and links the sources in the reference list, so check the originals for exact statements and conditions.",
        ],
      },
      {
        h: "Searching a graph",
        p: [
          "Take a graph with N vertices, one of which is marked. A classical random walk finds it in a number of steps that depends on the graph, and for a well-connected graph, about N. A walk-based quantum search can find it in about the square root of N steps on suitable graphs, which matches Grover’s search. Shenvi, Kempe and Whaley showed this for the hypercube in 2003. For other graphs the details vary, and for the two-dimensional grid a factor involving the logarithm of N appears in the known results.",
          "The walk is not the same as Grover’s algorithm in construction, but on the complete graph it reproduces it, and the two share the same geometric picture of amplitude rotating towards the marked item. The Grover pages on this site cover that geometry.",
        ],
      },
      {
        h: "Exponential speedups on special graphs",
        p: [
          "Childs and colleagues, in 2003, built a pair of binary trees glued together by a random cycle, and asked: starting at the root of one tree, find the root of the other, given only local information about the graph. A quantum walk does this in a number of steps that grows like a polynomial in the tree height, while any classical algorithm in the same setting needs exponentially many. This is an oracle-style result like those on the Oracle Algorithms Lab page: the graph is given as a black box, so it is a statement about query counts, not about running a particular real task.",
        ],
      },
      {
        h: "Element distinctness and Markov chains",
        p: [
          "Ambainis (around 2003 to 2004) used a quantum walk on a graph whose vertices are subsets of the input to decide whether a list of N items contains two equal items, using about N^(2/3) queries, against N classically. Szegedy (2004) gave a general way to turn a classical Markov chain into a quantum walk whose hitting time is, in many cases, quadratically smaller. These are central tools in the quantum algorithm literature.",
        ],
      },
      {
        h: "Universal computation",
        p: [
          "Childs showed in 2009 that a continuous-time walk on a suitable graph can simulate any quantum circuit with only polynomial overhead. A walk is therefore not a weaker model: it can do everything a gate-based computer can. This matters conceptually, and it is not a statement that a walk is the best way to run any particular circuit.",
        ],
      },
      {
        h: "What the lab does and does not show",
        list: [
          "It shows interference, ballistic spread, and the way a coin and a start state shape the result. These are the ingredients of all the algorithms above.",
          "It does not run a search, a glued-trees walk or an element-distinctness algorithm.",
          "It does not model noise. A real walk loses its interference as it decoheres, and a noisy quantum walk drifts back towards the classical diffusive behaviour.",
          "In experiments, small quantum walks have been realised with atoms, ions and photons. The literature reports walks of a few tens of steps at most, which I cite generally and not with a specific paper.",
        ],
        callout: "A quantum walk is a toolkit for building search and exploration algorithms. The line is the picture, and graphs are where the algorithms live.",
      },
    ],
    tryIt: [
      { label: "Algorithm page: Quantum walk search", href: "/algorithms/quantum-walk-search" },
      { label: "Grover’s Algorithm Builder: the geometry of Grover", href: "/grovers-builder/the-geometry-of-grover" },
      { label: "Oracle Algorithms Lab: query counts and what they mean", href: "/oracle-algorithms-lab" },
    ],
    faq: [
      { q: "Is a quantum walk search faster than Grover’s?", a: "It reaches the same square-root scaling on suitable graphs. It does not beat Grover’s algorithm on unstructured search, which is known to be optimal." },
      { q: "Where does the exponential speedup come from?", a: "From a specially constructed graph in an oracle setting, so it is a result about query counts and not a practical speedup for an everyday problem." },
      { q: "Has a quantum walk been built in a lab?", a: "Yes, small walks have been done in several platforms. They are demonstrations of interference, not useful computations." },
    ],
    related: ["why-quantum-walks-spread-faster", "continuous-time-quantum-walks", "quantum-walks-on-cycles-and-mixing"],
  },
  {
    slug: "simulate-a-quantum-walk-in-code",
    title: "Simulate a quantum walk in code",
    summary: "A short NumPy program that reproduces the lab’s numbers for the Hadamard walk, what its output should be, and the mistakes that give a lopsided or non-normalised walk.",
    minutes: 8,
    sections: [
      {
        h: "The idea in code",
        p: [
          "A quantum walk on a line needs one array of complex numbers with a row per position and a column per coin state. One step applies the 2 × 2 coin to every row, then shifts the left-coin column by one place one way and the right-coin column by one place the other. After t steps, the chance at each site is the sum of the squared sizes of its two amplitudes.",
        ],
        code: `import numpy as np

def hadamard_walk(steps):
    W = 2 * steps + 3
    off = steps + 1
    psi = np.zeros((W, 2), dtype=complex)          # psi[x, c]; coin 0 steps left, coin 1 steps right
    psi[off] = [1 / np.sqrt(2), 1j / np.sqrt(2)]   # balanced start
    H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
    for _ in range(steps):
        psi = psi @ H.T                            # coin on every site
        new = np.zeros_like(psi)
        new[:-1, 0] = psi[1:, 0]                   # coin 0: amplitude at x moves to x-1
        new[1:, 1] = psi[:-1, 1]                   # coin 1: amplitude at x moves to x+1
        psi = new
    xs = np.arange(W) - off
    p = (np.abs(psi) ** 2).sum(axis=1)
    return xs, p

xs, p = hadamard_walk(100)
mean = (p * xs).sum()
sigma = np.sqrt((p * (xs - mean) ** 2).sum())
print("total chance:", round(float(p.sum()), 6))
print("mean:", round(float(mean), 6), "sigma:", round(float(sigma), 3), "sigma/t:", round(float(sigma / 100), 4))
print("classical sigma:", np.sqrt(100))
print("largest bar at:", int(xs[p.argmax()]))`,
        callout: "This script was run before publishing. Output: total chance 1.0; mean 0.0 (printed as -0.0); sigma 54.124; sigma/t 0.5412; classical sigma 10.0; largest bar at -68. The lab shows the same 0.5412 and the largest bars at -68 and +68 for 100 steps.",
      },
      {
        h: "Reading the output",
        list: [
          "Total chance 1.0 is the check that the walk is unitary. If it drifts from 1, the coin matrix or the shift is wrong.",
          "A mean of 0 means the balanced start did its job. Change the start to [1, 0] and the mean moves to about −29, matching the lab’s |L⟩ start.",
          "σ = 54.12 for 100 steps against 10 for a classical walk is the ballistic spread in one line.",
          "The largest bar sits at −68, since the argmax returns the first of the two equal peaks at ±68.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Shifting the wrong way: if both columns move in the same direction, the walker has a constant drift, and the distribution is a rigid translation of a one-sided pattern. The walker must move left for coin 0 and right for coin 1.",
          "Forgetting the imaginary unit in the start state: the walk then comes out lopsided with the Hadamard coin even though you wanted a symmetric start.",
          "Shifting before applying the coin: the first step then does nothing interesting, and the pattern is one step behind the lab’s.",
          "Using np.roll on the whole array: this wraps around, so the walker re-enters on the other side. That is fine for a ring and wrong for a line unless the array is big enough that nothing reaches the edges.",
          "Not copying the array: updating psi in place while reading from it mixes old and new amplitudes. Build a new array each step.",
        ],
      },
      {
        h: "On a gate-based computer",
        p: [
          "A walk on a line of 2^k sites can be written as a circuit: the position is a k-qubit register, the coin is one qubit, the coin operation is a Hadamard, and the shift is an increment or decrement of the position register controlled by the coin. Increment circuits use a ladder of multi-controlled NOT gates, and the cost of each step grows with the register size. I have not run such a circuit for this page, so check the current documentation of your quantum software for how to build increments. The NumPy version above is the right place to start, and any circuit should be compared with it.",
        ],
        callout: "Check your walk against exact numbers. A wrong shift or a missing i is easy to make and easy to see in the distribution.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your output with the Walk on a line tab", href: "/quantum-walk-lab" },
      { label: "Lesson: Quantum walks explained", href: "/learn/quantum-walks-explained" },
    ],
    faq: [
      { q: "Why does the code use a width of 2 × steps + 3?", a: "So the walker can reach t sites either way with room to spare, and the array edges are never touched." },
      { q: "Why print the total chance?", a: "It should be exactly 1. It is the fastest check that every step is unitary." },
      { q: "Does this scale?", a: "Linearly in the number of steps and sites, which is fine for hundreds of steps. For a graph with exponentially many vertices you would need a circuit on a quantum computer." },
    ],
    related: ["the-hadamard-walk-step-by-step", "choosing-the-coin-and-the-starting-state", "what-quantum-walks-are-good-for"],
  },
];
