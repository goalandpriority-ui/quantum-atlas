import type { Person } from "../people";

export const person: Person = {
  slug: "hartmut-neven",
  name: "Hartmut Neven",
  nationality: "Not stated in the sources we opened (career at the University of Southern California and Google)",
  field: "Computer vision, machine learning and quantum computing",
  affiliations: [
    "University of Southern California",
    "Google (Visual Search, Project Glass)",
    "Google Quantum AI (founder and lead)",
  ],
  era: "modern",
  shortBio:
    "Computer vision researcher who founded Google’s quantum computing effort in 2012 and has led it through the 2019 Sycamore and 2024 Willow experiments.",
  whyTheyMatter:
    "Neven is not known for a single theorem or device. His role was to start a quantum programme inside a large technology company and keep steering it for over a decade. He came from robot vision and face recognition, saw machine learning as a hard optimisation problem, and bet that quantum hardware might help. That bet led first to experiments on D-Wave annealers, then to an in-house superconducting hardware group built around John Martinis’s team, then to the 2019 random circuit sampling experiment and the 2024 error-correction result. His career shows how industrial quantum computing changed direction between 2008 and 2025, and which of its claims are measured results and which are company goals.",
  life: [
    { year: "1996", event: "Completes a PhD with a thesis titled “Dynamics for vision-guided autonomous mobile robots”. The Google Research profile we opened does not name the university." },
    { year: "1996", event: "A team he is part of wins the FERET face recognition contest, according to his Google Research profile." },
    { year: "After 1996", event: "Becomes a research professor in computer science and theoretical neuroscience at the University of Southern California; the profile gives no exact years." },
    { year: "2002", event: "His team wins the FRVT 2002 face recognition evaluation, per the Google Research profile." },
    { year: "2006", event: "Google acquires the second of two computer vision companies he founded. He goes on to head Google’s Visual Search team and co-found Project Glass." },
    { year: "2008", event: "On 4 November posts “Training a Binary Classifier with the Quantum Adiabatic Algorithm” on arXiv with Vasil Denchev, Geordie Rose and William Macready." },
    { year: "2012", event: "Founds the group now called Google Quantum AI, as he states in his December 2024 Willow post." },
    { year: "2013", event: "On 16 May, as Director of Engineering, announces the Quantum Artificial Intelligence Lab at NASA’s Ames Research Center, with a D-Wave machine and access for outside researchers through USRA." },
    { year: "2014", event: "On 2 September announces a hardware initiative to build superconducting quantum processors, with John Martinis and his UC Santa Barbara team joining Google." },
    { year: "2015", event: "On 7 December the team posts the finite-range tunnelling study on a D-Wave 2X, with Neven as last author." },
    { year: "2016", event: "On 31 July posts “Characterizing Quantum Supremacy in Near-Term Devices”, arguing that about fifty superconducting qubits could reach the regime." },
    { year: "2019", event: "In June, Quanta Magazine reports his proposal that quantum processors were gaining on classical ones at a doubly exponential rate, later called Neven’s law." },
    { year: "2019", event: "The Sycamore random circuit sampling paper appears in Nature, volume 574, with Neven among 77 authors; IBM publishes a rebuttal of the classical-time estimate on 22 October." },
    { year: "2024", event: "On 9 December announces the 105-qubit Willow chip and the Nature paper on surface code error correction below threshold." },
    { year: "2025", event: "On 22 October, with Vadim Smelyanskiy, announces the Quantum Echoes (OTOC) experiment, which Google calls a verifiable quantum advantage." },
  ],
  story: [
    {
      heading: "From robot vision to face recognition",
      paras: [
        "Neven’s first research field was not physics. His Google Research profile lists a 1996 PhD thesis titled “Dynamics for vision-guided autonomous mobile robots”. The topic sits where control theory meets image processing: a robot has to turn a stream of camera pixels into decisions about where to move, and do it fast enough that the world has not changed in the meantime. The profile we opened does not name the university that awarded the degree, and none of the other pages we opened does either, so this profile leaves it out.",
        "After the doctorate he became a research professor in computer science and theoretical neuroscience at the University of Southern California. That pairing tells you something about the style of the work. Much face and object recognition research in the 1990s borrowed ideas from how the visual cortex is thought to work, such as banks of filters tuned to edges at different orientations and scales, and then tested those ideas against real photographs.",
        "The clearest public markers of this period are competitions. According to his Google profile, teams he was part of or led won the FERET face recognition contest in 1996 and the FRVT 2002 evaluation. Later, at Google, his teams won ImageNet 2014 for object recognition and ICDAR 2013 for text recognition. Benchmarks like these are useful evidence because they compare many groups on the same held-out data, which is harder to game than a result on a private test set.",
        "Two habits from this period show up in his quantum work. The first is treating learning as optimisation: a recogniser is a set of numbers chosen to minimise mistakes on training data. The second is respect for shared benchmarks. When Google’s quantum group later asked whether a chip had beaten a classical computer, it framed the question as a well-defined task with a measurable score, much as a vision group would.",
      ],
    },
    {
      heading: "Start-ups, Visual Search and Project Glass",
      paras: [
        "Before joining Google, Neven founded two computer vision companies. His Google Research profile says the second was acquired by Google in 2006. The profile does not name either company, and the pages we opened do not either, so we do not name them here.",
        "Inside Google he headed the Visual Search team. The profile says the service that team built supports products including Image Search, Google Photos, YouTube, Street View and Google Goggles. Visual search is the task of taking a picture and finding what is in it, or finding other pictures like it, at the scale of billions of images. It is an engineering problem as much as a research one: the system has to answer quickly, handle bad lighting and odd angles, and keep its error rate low enough that people trust it.",
        "He was also a co-founder of Project Glass, the head-mounted display effort, and the profile says he led the team that built its first prototype. That is a hardware project, and it shows that before quantum computing he had already managed a team that had to turn an idea into a working physical device on a deadline.",
        "This background matters for reading his later role correctly. Neven is not a superconducting circuit physicist, and the experimental results described later on this page came from large teams of physicists and engineers. What he brought was experience of starting and running applied research groups inside a large company, and a specific motivation: he wanted better optimisation methods for machine learning, and thought quantum mechanics might supply them.",
      ],
    },
    {
      heading: "Machine learning as a binary optimisation problem",
      paras: [
        "Neven’s first quantum paper on arXiv, posted on 4 November 2008, was written with Vasil Denchev, Geordie Rose and William Macready. Its title states the idea: training a binary classifier with the quantum adiabatic algorithm.",
        "The setting is boosting. You start with many weak classifiers, simple rules that are each only a little better than guessing, and combine them into a strong classifier by taking a weighted vote and thresholding it. The usual method, AdaBoost, picks weights greedily one at a time. Neven and co-authors asked a different question: what if you chose all the weights at once to minimise training error, while also keeping the number of weak classifiers used small? The abstract notes that no efficient algorithm is known for that combined problem.",
        "Two moves made the problem fit quantum hardware. First, the authors argued that the weights do not need many bits of precision: the bits needed grow only logarithmically with the ratio of training examples to weak classifiers. That lets each weight be written with a few binary variables. Second, they replaced the 0-1 error count with a least-squares loss. With binary variables and a squared loss, the whole training problem becomes a quadratic unconstrained binary optimisation, or QUBO, which the abstract says matches the input format of D-Wave’s hardware.",
        "The 2008 paper did not run on a quantum processor. It solved the QUBO with classical heuristic solvers such as tabu search and reported that the resulting classifiers beat AdaBoost on several benchmark problems, and that low-precision classifiers often generalised better. The quantum part was a forecast: because the QUBO is NP-hard in general, the authors expected gains from a real quantum solver. That gap between a classical demonstration and a hoped-for quantum speed-up is the thread to watch through the rest of his career.",
      ],
      worked: {
        title: "Worked example: turning a tiny boosting problem into a QUBO",
        steps: [
          "Take three training examples with labels y = +1, +1, −1 and two weak classifiers. Classifier h1 outputs +1, +1, −1 on them (it is always right). Classifier h2 outputs +1, −1, +1 (right only on the first).",
          "Each weight is a single bit, w1 and w2, each 0 or 1. The vote on example s is 0.5 × (w1·h1 + w2·h2), and the least-squares loss is the sum over examples of (vote − y) squared.",
          "Try all four settings. w = (0,0): each term is (0 − y)² = 1, total 3. w = (1,0): each term is 0.25, total 0.75. w = (0,1): terms 0.25, 2.25, 2.25, total 4.75. w = (1,1): terms 0, 1, 1, total 2.",
          "Now expand algebraically. Because a bit satisfies w² = w and each h² = 1, the loss becomes 3 − 2.25·w1 + 1.75·w2 − 0.5·w1·w2. Check: setting (1,1) gives 3 − 2.25 + 1.75 − 0.5 = 2, matching the direct count.",
          "Only constant, single-bit and two-bit terms remain, so this is a QUBO: each bit becomes a qubit and each pair term a coupler. The lowest energy, 0.75 at w = (1,0), keeps the good classifier and drops the bad one.",
          "Real problems have hundreds of candidate classifiers and several bits per weight, so the 2^N settings cannot be listed. That is the search the 2008 paper hoped a quantum annealer would speed up.",
        ],
      },
    },
    {
      heading: "The 2013 Quantum Artificial Intelligence Lab",
      paras: [
        "On 16 May 2013 Neven, then Director of Engineering at Google, announced the Quantum Artificial Intelligence Lab on Google’s research blog. The lab was hosted at NASA’s Ames Research Center and housed a quantum computer from D-Wave Systems. The Universities Space Research Association, USRA, was to invite researchers from around the world to share time on the machine.",
        "The stated aim was machine learning. The post described building a model as an optimisation problem and said that classical methods can get stuck in local minima. Its image of the quantum advantage was a landscape of hills and valleys: a quantum search gets some chance to “tunnel” through a ridge to see if there is a lower valley beyond it, as the post puts it. It named speech recognition, web search and protein folding as areas where better models might follow.",
        "Two details of the 2013 post are worth noting for their caution. First, it reported that the team had already developed quantum machine learning algorithms, one producing compact recognisers and another tolerant of heavily mislabelled training data, but it gave no performance numbers. Second, it said that the best results came “not with pure quantum computing, but by mixing quantum and classical computing”. In that hybrid view, a quantum processor handles one hard step inside a mostly classical pipeline.",
        "By placing the machine at a NASA centre and sharing time through USRA, Google could study an early commercial quantum device with outside scientists rather than alone. The open question was whether the machine used quantum effects in a way that helped.",
      ],
    },
    {
      heading: "Quantum annealing and the finite-range tunnelling study",
      paras: [
        "A quantum annealer is built to find low-energy settings of a QUBO like the one above. It starts in a simple quantum state where every bit setting is equally present, then slowly changes its controls so that the problem’s energy function takes over. If the change is slow and noise is low, it should end near the lowest-energy setting. Simulated annealing, its classical cousin, lets a random walker hop uphill with a probability that falls as a temperature is lowered.",
        "The two methods cross barriers differently. A thermal walker must climb over a barrier, so its chance depends on the barrier’s height. A quantum system can tunnel through, at a rate that depends on the barrier’s width and the square root of its height. So problems with tall, narrow barriers between local minima are where tunnelling should beat climbing.",
        "That is the design of “What is the Computational Value of Finite Range Tunneling?”, posted on 7 December 2015 by Vasil Denchev, Sergio Boixo and others including John Martinis, with Neven as last author. On a D-Wave 2X, for crafted instances with 945 variables, the authors reported that the time to reach 99% success probability was about 10^8 times shorter than simulated annealing running on a single processor core. They reported a similar factor against an optimised single-core quantum Monte Carlo code, a classical method that imitates tunnelling.",
        "The abstract also stated the limits plainly. Other classical heuristics could solve most of these Chimera-structured instances in times comparable to the D-Wave 2X. The 10^8 figure was against two specific single-core baselines, not against every classical method. For random number partitioning, a more practical problem class that the hardware could not yet represent, simulations found that quantum Monte Carlo and similar methods scaled better than simulated annealing, which is a hint about future annealers rather than a demonstration. The authors presented the work as guidance for designing next-generation annealers.",
      ],
      worked: {
        title: "Worked example: why a tall, narrow barrier favours tunnelling",
        steps: [
          "Use toy units. Let the barrier height be V, measured in units of the thermal energy kT, and let the width be fixed at 1 in units chosen so that the tunnelling factor is roughly e^(−√V). These are illustrative scalings, not the paper’s model.",
          "Thermal hopping follows the Arrhenius factor e^(−V). For V = 10 this is e^(−10) ≈ 4.5 × 10^(−5). For V = 20 it is e^(−20) ≈ 2.1 × 10^(−9).",
          "So doubling the height cuts the thermal rate by e^10 ≈ 22,000.",
          "Tunnelling follows e^(−√V). For V = 10, √10 ≈ 3.16 and e^(−3.16) ≈ 0.042. For V = 20, √20 ≈ 4.47 and e^(−4.47) ≈ 0.011.",
          "So doubling the height cuts the tunnelling rate by only about 3.7.",
          "Widen the barrier instead and the tunnelling exponent grows with the width while the thermal rate is unchanged. So tall, narrow barriers are where tunnelling helps most, and the 2015 result says little about problems with wide barriers.",
        ],
      },
    },
    {
      heading: "2014: building Google’s own superconducting hardware",
      paras: [
        "On 2 September 2014, again as Director of Engineering, Neven announced that the Quantum Artificial Intelligence team was launching a hardware initiative to design and build new quantum information processors based on superconducting electronics. John Martinis and his team at the University of California, Santa Barbara, were joining the effort. The post noted that Martinis’s group had built superconducting quantum components of very high fidelity and that Martinis had received the London Prize for work in quantum control and quantum information processing.",
        "The reasoning in the post was practical. An integrated hardware group would let Google build and test its own designs for quantum optimisation and inference processors, using recent theory and lessons learned from D-Wave’s annealing architecture. The post said Google would keep working with D-Wave and planned to experiment with the Vesuvius machine at NASA Ames, which was to be upgraded to a 1000-qubit Washington processor.",
        "In hindsight this was the turn that defined the programme. Martinis’s group worked on gate-based superconducting circuits, where each qubit is a small electrical oscillator made with Josephson junctions, driven by microwave pulses and coupled to its neighbours in a controlled way. Gate-based machines can in principle run any quantum algorithm, including the repeated checks of quantum error correction.",
        "The decision also changed what kind of evidence the group would seek. With annealers, the question had been whether a device beat a given classical solver on a given problem class, and the answer depended heavily on the baseline. With a programmable gate-based chip, the group could design a benchmark from first principles, predict its classical cost and measure the chip’s fidelity directly. The 2016 paper described next laid out such a benchmark.",
      ],
    },
    {
      heading: "Defining a test: random circuits and cross entropy",
      paras: [
        "On 31 July 2016 Sergio Boixo and colleagues, with John Martinis and Neven as the last two authors, posted “Characterizing Quantum Supremacy in Near-Term Devices”. The question was whether a quantum device without error correction could perform a well-defined task beyond the reach of classical computers.",
        "The proposed task was sampling. Apply a pseudo-random sequence of gates to a register of qubits, measure all of them, and repeat many times. Each run gives a bit string, and the quantum state fixes the probability of each bit string. Producing samples from that same distribution on a classical computer appears to require simulating the circuit directly, and the cost of direct simulation grows exponentially with the number of qubits. The paper linked this to the behaviour of chaotic quantum systems and extended complexity-theory arguments to support the claim that the task takes exponential time classically.",
        "The paper reported supercomputer simulations of circuits with up to 42 qubits, which it described as the largest simulated to date for such a task. It argued that “approximately fifty superconducting qubits” could be enough to pass beyond classical simulation, and it warned that chaotic states are very sensitive to errors.",
        "Its most lasting contribution was a scoring rule. The authors proposed cross entropy as a benchmark that approximates the fidelity of the whole circuit: take the bit strings the device produced and check, with a classical simulation, how likely each was under the ideal circuit. A perfect device produces strings that are on average more likely than random guesses; a fully noisy one does no better than random. Beyond the reach of simulation, the authors suggested extrapolating the score and comparing it with fidelity estimates built from individual gate errors. That became the practical test used in 2019.",
      ],
      worked: {
        title: "Worked example: how small errors add up in a random circuit",
        steps: [
          "A rough model treats the circuit fidelity F as the product of the success probabilities of every operation: F ≈ (1 − e)^n, where e is the average error per operation and n is the number of operations. This is an illustration with chosen numbers, not data from the paper.",
          "Suppose n = 1,000 operations and e = 0.5%. Then F ≈ 0.995^1000 ≈ 0.0067, under 1% of a perfect signal.",
          "Cut the error to e = 0.1% and F ≈ 0.999^1000 ≈ 0.37.",
          "Alternatively keep e = 0.5% and use a shorter circuit with n = 200 operations: F ≈ 0.995^200 ≈ 0.37 again.",
          "This matches the 2016 paper’s warning: the signal shrinks exponentially with circuit size, so a benchmark must detect a small but non-zero F.",
        ],
      },
    },
    {
      heading: "Neven’s law and the 2019 forecast",
      paras: [
        "In June 2019 Quanta Magazine reported an observation by Neven, then director of Google’s Quantum Artificial Intelligence lab. In December 2018 the team ran a calculation on its best quantum processor that a laptop could reproduce. In January, on an improved chip, reproducing it needed a powerful desktop. By February no classical computer in the building could simulate the chip, and the team requested time on Google’s server network. Neven told the magazine they were running jobs on “a million processors”.",
        "From this he proposed that quantum processors were gaining on classical ones at a “doubly exponential” rate. The first exponential is intrinsic: n qubits correspond to 2^n amplitudes, so four qubits need 16 numbers. The second was empirical: Google’s chips were improving exponentially as error rates fell. If the number of usable qubits grows exponentially in time, and the classical cost grows exponentially in the number of qubits, the classical cost grows as an exponential of an exponential.",
        "Neven also told Quanta that the team expected to reach quantum supremacy in 2019, and that “The writing is on the wall.” His description of what double-exponential growth feels like became the most quoted line of the piece: “it looks like nothing is happening, nothing is happening, and then whoops, suddenly you’re in a different world.”",
        "The article recorded scepticism too. Andrew Childs of the University of Maryland said it was hard for him to call the trend doubly exponential, given the many moving parts on both sides. Classical hardware and algorithms keep improving, so the gap is not a simple function of qubit count. Neven’s law is best read as a description of one team’s experience over a few months, not as a law with the track record of Moore’s law.",
      ],
      table: {
        caption: "Exponential versus doubly exponential growth (pure arithmetic, not a forecast)",
        head: ["Step t", "Exponential, 2^t", "Doubly exponential, 2^(2^t)"],
        rows: [
          ["1", "2", "4"],
          ["2", "4", "16"],
          ["3", "8", "256"],
          ["4", "16", "65,536"],
          ["5", "32", "4,294,967,296"],
        ],
      },
    },
    {
      heading: "The 2019 Sycamore experiment and the dispute over it",
      paras: [
        "The experiment the 2016 paper proposed appeared in Nature in 2019 as “Quantum supremacy using a programmable superconducting processor”, volume 574, pages 505–510. The author list on Google’s publication page has 77 names, with Frank Arute first, Hartmut Neven 76th and John Martinis last. The processor, called Sycamore, used 53 qubits, giving a computational state space of dimension 2^53, about 10^16. The paper reported that sampling one circuit instance a million times took about 200 seconds, and estimated that the equivalent task would take a state-of-the-art classical supercomputer about 10,000 years.",
        "IBM disputed the classical half of that comparison. In a post dated 22 October 2019, Edwin Pednault, Dmitri Maslov, John Gunnels and Jay Gambetta argued that an ideal simulation of the same task could be done on a classical system in 2.5 days, as a conservative worst-case estimate, and with far greater fidelity. Their central technical point was that Google’s estimate did not fully account for plentiful disk storage. A full simulation stores one complex number per bit string, 2^53 ≈ 9.0 × 10^15 of them; at 8 bytes each that is about 72 petabytes, far beyond fast memory but closer to feasible on large disk systems. IBM also objected to the word supremacy.",
        "QuantumAtlas does not rule on this dispute, and both positions are claims by companies with a stake in the outcome. What can be checked is the arithmetic, set out in the table below. Even IBM’s estimate left the quantum run about a thousand times faster in wall-clock time. But the classical figure depended on assumptions about memory and algorithms, and Google’s own 2024 Willow post acknowledged that classical computers improved on this benchmark after 2019 and said it expected them to keep improving. A quantum runtime is a measurement; a classical runtime is an estimate that can fall when someone finds a better method.",
        "It is also worth being clear about what the 2019 task was for. Random circuit sampling was chosen because it is hard to simulate and easy to score, not because its output is useful. Google’s 2024 post says the benchmark has yet to demonstrate practical commercial applications.",
      ],
      table: {
        caption: "2019 random circuit sampling: runtimes as each party stated them",
        head: ["Quantity", "Figure", "Source of the figure"],
        rows: [
          ["Sycamore sampling time (one circuit, a million samples)", "about 200 s", "Nature 2019 abstract (Google)"],
          ["Google estimate for a classical supercomputer", "about 10,000 years ≈ 3.2 × 10^11 s", "Nature 2019 abstract (Google)"],
          ["Ratio of Google’s estimate to the quantum time", "about 1.6 × 10^9", "Our arithmetic"],
          ["IBM estimate for an ideal classical simulation", "2.5 days = 216,000 s", "IBM blog, 22 October 2019"],
          ["Ratio of IBM’s estimate to the quantum time", "about 1,080", "Our arithmetic"],
        ],
      },
    },
    {
      heading: "Error correction below threshold",
      paras: [
        "A large quantum computer has to encode each logical qubit in many physical ones and keep checking for errors. In the surface code, data qubits sit on a square grid and measure qubits between them repeatedly check groups of neighbours. The catch is the threshold: if physical errors are too frequent, adding qubits adds more ways to fail than it removes. Below threshold, each step up in code distance d should divide the logical error rate by a constant factor, written Λ.",
        "The paper “Quantum error correction below the surface code threshold”, posted on arXiv on 24 August 2024 with Rajeev Acharya as first author and Neven among the authors, reported such a step. A distance-7 surface code memory on 101 qubits reached a logical error rate of 0.143% per error-correction cycle. Increasing the distance by two reduced the logical error rate by a factor Λ = 2.14. The logical qubit outlived the best physical qubit on the chip by a factor of 2.4. A distance-5 code ran with a real-time decoder, with an average decoder latency of 63 microseconds at a cycle time of 1.1 microseconds.",
        "The paper also found a floor. Repetition codes, a simpler one-dimensional cousin, were run up to distance 29, and their performance was limited by rare correlated error events occurring about once an hour, or about 3 × 10^9 cycles. Correlated errors, where many qubits fail together, break the assumption behind the threshold argument that errors are independent, so this floor marks a real engineering problem for larger machines.",
        "Neven announced the result on 9 December 2024 with Willow, a 105-qubit chip that his post says was fabricated in Google’s new Santa Barbara facility. The post opens “When I founded Google Quantum AI in 2012”, the source for the founding year on this page. It describes 3×3, 5×5 and 7×7 grids of encoded qubits halving the error rate at each step and calls Willow the first system below threshold, which is Google’s claim. It also reports T1 times approaching 100 microseconds and a random circuit sampling run of under five minutes that, by Google’s estimate, would take a leading supercomputer 10^25 years, while noting that such sampling has no practical commercial use yet.",
      ],
      table: {
        caption: "Surface code sizes and logical error per cycle, scaled from the measured d = 7 point with Λ = 2.14",
        head: ["Code distance d", "Qubits in a basic layout (2d² − 1)", "Logical error per cycle"],
        rows: [
          ["3", "17", "≈ 0.65% (scaled back from d = 7)"],
          ["5", "49", "≈ 0.31% (scaled back from d = 7)"],
          ["7", "97 (paper reports 101 on chip)", "0.143% (measured)"],
          ["9", "161", "≈ 0.067% (projection, assumes Λ holds)"],
          ["11", "241", "≈ 0.031% (projection, assumes Λ holds)"],
          ["13", "337", "≈ 0.015% (projection, assumes Λ holds)"],
        ],
      },
      worked: {
        title: "Worked example: what Λ = 2.14 implies, and a check on the error floor",
        steps: [
          "Below threshold the logical error per cycle falls by Λ for each increase of 2 in distance: ε(d + 2) = ε(d) / Λ.",
          "From the measured ε(7) = 0.143%: ε(9) ≈ 0.143 / 2.14 ≈ 0.067%, ε(11) ≈ 0.031%, ε(13) ≈ 0.015%. These projections assume Λ stays at 2.14, which the paper does not claim for larger codes.",
          "Qubit cost: a basic rotated surface code uses d² data qubits and d² − 1 measure qubits, so 2d² − 1 in total. For d = 7 that is 97; the paper’s 101-qubit figure includes a few more qubits than this textbook count.",
          "To reach, say, 10^(−6) per cycle from 1.43 × 10^(−3) needs a factor of about 1,430, which is log(1430)/log(2.14) ≈ 9.5 steps of two, so roughly d = 27, or 2 × 27² − 1 = 1,457 physical qubits per logical qubit in the basic layout.",
          "The floor: one hour is 3.6 × 10^9 microseconds. At 1.1 microseconds per cycle that is about 3.3 × 10^9 cycles, consistent with the paper’s statement that correlated events came about once an hour, or about 3 × 10^9 cycles.",
        ],
      },
    },
    {
      heading: "Quantum Echoes and the claim of verifiable advantage",
      paras: [
        "On 22 October 2025 Neven and Vadim Smelyanskiy, Google’s Director of Quantum Pathfinding, announced the Quantum Echoes algorithm. The measured quantity is an out-of-time-order correlator, or OTOC. The idea behind an echo experiment is to run a quantum system forward, give it a small nudge, run it backward and see how much of the original state returns. How the echo fades reveals how information spreads through the system, which is a question of direct interest in physics and chemistry.",
        "Google’s claims, as stated in the post, are these. The experiment used a 105-qubit array on Willow. The algorithm ran about 13,000 times faster on Willow than the best classical algorithm on one of the world’s fastest supercomputers. The results were published in Nature. Google calls this “the first-ever verifiable quantum advantage”, and defines verifiable to mean that the result can be repeated on the same quantum computer, or another of similar quality, to confirm the answer. A separate proof-of-principle study with UC Berkeley applied the method to molecules with 15 and 28 atoms and reported agreement with traditional NMR.",
        "Each of these is a company claim. The 13,000 figure, like the 2019 and 2024 classical estimates, depends on the best classical method known at the time, and the post does not name the supercomputer. The word verifiable here means repeatable on comparable quantum hardware, which is a narrower sense than having a classical computer check the answer. The molecular study was described as proof of principle.",
        "Compared with 2019, the framing has shifted. The 2019 benchmark was chosen for being hard and scorable; the 2025 experiment measures a physical quantity scientists already want, tied to NMR, a technique chemists use. The post says Google’s next goal is Milestone 3 on its hardware roadmap, a long-lived logical qubit.",
      ],
    },
    {
      heading: "What the record shows and what it does not",
      paras: [
        "The opened sources show a programme that changed its central bet at least twice under Neven’s leadership: from annealing for machine learning (2008 to about 2015), to gate-based superconducting chips built with Martinis’s team (from 2014), to a beyond-classical sampling demonstration (2016 to 2019), and then to error correction and repeatable physical measurements (2024 and 2025).",
        "Several things the record does not show are worth stating. The 2008 classifier paper did not demonstrate a quantum speed-up for machine learning; it showed a classical method inspired by a quantum formulation. The 2015 annealing study reported large factors against specific single-core baselines but acknowledged that other classical heuristics were competitive on the same instances. The 2019 and 2024 sampling results were on a task with no known practical use, and their classical figures were estimates. The 2024 error-correction result is a memory experiment: it preserves a logical qubit, which is necessary for computation but not the same as running a fault-tolerant algorithm.",
        "Neven’s own scientific role also needs care. His name is on the key papers, usually near the end of long author lists, which in this field often marks a group leader. The pages we opened do not apportion credit for specific technical ideas within the papers, and we do not attempt to.",
        "Finally, the forward-looking statements are Google’s. The roadmap milestones, the expected applications in medicine, batteries and energy, and the doubly exponential forecast are goals and predictions. Readers should judge them by future peer-reviewed results, not by the confidence of the announcements.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Boosting recast as a QUBO for quantum annealers",
      year: "2008",
      description:
        "With Denchev, Rose and Macready, Neven showed that training a sparse boosted classifier can be written as a quadratic unconstrained binary optimisation, the input format of D-Wave’s annealers. Using classical heuristic solvers, the paper reported classifiers that beat AdaBoost on several benchmarks. It did not run on quantum hardware, but it set the agenda for Google’s early quantum machine learning work.",
    },
    {
      title: "Founding Google’s quantum programme",
      year: "2012",
      description:
        "Neven founded the group now called Google Quantum AI in 2012, by his own account in the 2024 Willow post. It grew from an algorithms effort using external annealers into a group that designs, fabricates and operates its own superconducting chips, with a fabrication facility in Santa Barbara, and publishes its central results in peer-reviewed journals.",
    },
    {
      title: "The Quantum Artificial Intelligence Lab at NASA Ames",
      year: "2013",
      description:
        "Neven announced a shared lab, hosted at NASA’s Ames Research Center with a D-Wave machine, where researchers from outside Google could apply for time on the machine through USRA. The announcement framed machine learning as hard optimisation and argued that the best results would come from mixing quantum and classical computing.",
    },
    {
      title: "Bringing superconducting gate-based hardware in-house",
      year: "2014",
      description:
        "Neven announced the hardware initiative that brought John Martinis and his UC Santa Barbara group to Google to design and build superconducting quantum processors. This moved the programme from studying someone else’s annealer to designing programmable gate-based chips that can run error correction, the line that led to Sycamore and Willow.",
    },
    {
      title: "A benchmark for beyond-classical sampling",
      year: "2016",
      description:
        "As a co-author of the Boixo et al. paper, Neven was part of the team that proposed random circuit sampling scored by cross entropy as a near-term test of quantum computational power, and that predicted about fifty superconducting qubits would be needed. The method was used in the 2019 Sycamore experiment.",
    },
    {
      title: "Leading the team behind below-threshold error correction",
      year: "2024",
      description:
        "Neven led the group, and is a co-author of the paper, that reported a distance-7 surface code memory with a logical error of 0.143% per cycle and an error suppression factor of 2.14 per distance step. It is evidence that larger surface codes on this hardware reduce errors rather than add them.",
    },
  ],
  legacy: [
    "Neven’s main legacy so far is institutional: a quantum group inside a large company that has kept going for more than a decade, built its own fabrication, and published its central results in peer-reviewed journals with long author lists and stated uncertainties. Whatever one thinks of the company’s framing, the papers on random circuit sampling and surface code error correction give other groups concrete, numerical benchmarks to test and to challenge.",
    "His career also shows how claims in the field have matured. The 2013 announcement spoke of tunnelling through ridges to find better models; the 2019 paper made a runtime claim that was immediately contested; by 2024 and 2025 Google led with error suppression that improves with scale and with repeatable physical measurements.",
    "The idea most personally associated with him, Neven’s law, remains contested: it described a few months of chip progress at Google, and as a general law it has no long track record.",
    "The measure of his programme will be whether it reaches the later milestones on its own roadmap, a long-lived logical qubit and then a large error-corrected computer, and whether a useful calculation that classical computers cannot match is shown and independently confirmed. As of the sources we opened, dated up to October 2025, those remain stated goals.",
  ],
  misconceptions: [
    {
      myth: "Neven personally built Google’s quantum chips.",
      fact: "He founded and leads the programme and is a co-author of its key papers, but the superconducting hardware came from a large team. The 2014 hardware initiative brought in John Martinis and his UC Santa Barbara group, and the 2019 Nature paper lists 77 authors.",
    },
    {
      myth: "Google proved in 2019 that classical computers would need 10,000 years.",
      fact: "The 10,000-year figure was Google’s estimate of classical cost. IBM argued the same task could be simulated in 2.5 days using disk storage. Google’s 2024 post itself says classical methods improved on the benchmark after 2019.",
    },
    {
      myth: "Neven’s law is an established physical law like Moore’s law.",
      fact: "It was a 2019 observation about a few months of progress on Google’s chips, reported by Quanta Magazine. Andrew Childs, quoted in the same article, was cautious about calling the trend doubly exponential, and classical methods also keep improving.",
    },
    {
      myth: "Neven’s early annealing work showed quantum speed-ups for machine learning.",
      fact: "The 2008 classifier paper used classical heuristic solvers, and the 2015 tunnelling study reported large factors only against single-core simulated annealing and quantum Monte Carlo, noting that other classical heuristics were competitive on the same instances.",
    },
  ],
  faq: [
    {
      q: "Who is Hartmut Neven?",
      a: "Hartmut Neven is the founder and lead of Google Quantum AI, the group that built the Sycamore and Willow superconducting processors. His Google Research profile lists him as a Vice President of Engineering. Before quantum computing he worked on computer vision: a 1996 PhD on vision-guided mobile robots, a research professorship at the University of Southern California, two computer vision start-ups, leadership of Google’s Visual Search team, and co-founding Project Glass.",
    },
    {
      q: "When did he start Google’s quantum computing effort?",
      a: "In his December 2024 Willow post he writes that he founded Google Quantum AI in 2012. The first public milestone came on 16 May 2013, when he announced the Quantum Artificial Intelligence Lab hosted at NASA’s Ames Research Center with a D-Wave machine. In September 2014 he announced the in-house hardware initiative with John Martinis’s team, which led to Google’s own superconducting chips.",
    },
    {
      q: "What is his nationality, and where was he born?",
      a: "None of the sources we opened for this profile state his nationality, birthplace or birth year, so we do not give them. The sources describe a career at the University of Southern California, where he was a research professor after his 1996 PhD, and then at Google, with work tied to NASA’s Ames Research Center and to Google’s quantum hardware facility in Santa Barbara.",
    },
    {
      q: "What is Neven’s law?",
      a: "It is Neven’s 2019 proposal, reported by Quanta Magazine, that quantum processors were gaining computational power relative to classical computers at a doubly exponential rate. It combines the exponential cost of simulating more qubits with exponential improvement in Google’s chips. It was based on a few months of progress from December 2018 to February 2019, and Andrew Childs, quoted in the same article, was cautious about it.",
    },
    {
      q: "What did the 2015 finite-range tunnelling paper find?",
      a: "On crafted problems with tall, narrow barriers and 945 variables, a D-Wave 2X reached 99% success about 10^8 times faster than simulated annealing and an optimised quantum Monte Carlo code, each on a single processor core. The abstract also said that other classical heuristics could solve most of these instances in comparable times, so the result was guidance for future annealer design rather than proof of a general speed-up.",
    },
    {
      q: "Was the 2019 Sycamore result really quantum supremacy?",
      a: "Google’s Nature paper reported that 53 qubits sampled a random circuit a million times in about 200 seconds and estimated about 10,000 years for a classical supercomputer. IBM argued an ideal classical simulation would take 2.5 days using disk storage. QuantumAtlas does not rule on the label. The 10,000-year and 2.5-day figures are both company estimates, and the task was chosen for being hard to simulate, not for being useful.",
    },
    {
      q: "What is Quantum Echoes?",
      a: "Quantum Echoes is Google’s name for an algorithm that measures an out-of-time-order correlator on the Willow chip, announced by Neven and Vadim Smelyanskiy on 22 October 2025. Google claims it ran about 13,000 times faster than the best classical algorithm on a top supercomputer and calls it the first verifiable quantum advantage, meaning repeatable on comparable quantum hardware. A proof-of-principle study with UC Berkeley compared results on two molecules with NMR.",
    },
    {
      q: "What comes next on Google’s quantum roadmap?",
      a: "According to the October 2025 Quantum Echoes post, Google’s next goal is Milestone 3 on its hardware roadmap, a long-lived logical qubit. The December 2024 Willow post shows six milestones ending with a large error-corrected quantum computer and names a useful, beyond-classical computation as the next challenge. These are Google’s stated goals; none of the sources we opened gives a date for reaching them.",
    },
  ],
  famousQuote: {
    text: "it looks like nothing is happening, nothing is happening, and then whoops, suddenly you’re in a different world",
    source: "Quoted by Kevin Hartnett, “A New Law to Describe Quantum Computing’s Rise?”, Quanta Magazine, 18 June 2019",
  },
  related: [
    { label: "Google in quantum computing", href: "/companies/google" },
    { label: "Google Sycamore processor", href: "/hardware/google-sycamore" },
    { label: "Google Willow processor", href: "/hardware/google-willow" },
    { label: "Quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Random circuit sampling", href: "/dictionary/random-circuit-sampling" },
    { label: "Cross-entropy benchmarking", href: "/dictionary/cross-entropy-benchmarking" },
    { label: "Surface code", href: "/dictionary/surface-code" },
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Quantum advantage vs supremacy", href: "/learn/quantum-advantage-vs-supremacy" },
    { label: "Quantum machine learning", href: "/dictionary/quantum-machine-learning" },
  ],
  relatedPeople: ["john-martinis", "edward-farhi", "jay-gambetta", "andrew-childs", "scott-aaronson"],
  reviewed: "December 2026",
  publications: [
    {
      title: "Training a Binary Classifier with the Quantum Adiabatic Algorithm",
      year: "2008",
      venue: "arXiv:0811.0416 (with V. S. Denchev, G. Rose, W. G. Macready)",
      url: "https://arxiv.org/abs/0811.0416",
    },
    {
      title: "What is the Computational Value of Finite Range Tunneling?",
      year: "2015",
      venue: "arXiv:1512.02206; journal DOI 10.1103/PhysRevX.6.031015",
      url: "https://arxiv.org/abs/1512.02206",
    },
    {
      title: "Characterizing Quantum Supremacy in Near-Term Devices",
      year: "2016",
      venue: "arXiv:1608.00263; journal DOI 10.1038/s41567-018-0124-x",
      url: "https://arxiv.org/abs/1608.00263",
    },
    {
      title: "Quantum supremacy using a programmable superconducting processor",
      year: "2019",
      venue: "Nature 574, 505–510",
      url: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      year: "2024",
      venue: "arXiv:2408.13687; journal DOI 10.1038/s41586-024-08449-y",
      url: "https://arxiv.org/abs/2408.13687",
    },
  ],
  sources: [
    {
      title: "Hartmut Neven, Google Research profile",
      url: "https://research.google/people/hartmut-neven/",
      note: "Checked the 1996 PhD and thesis title, the USC research professorship, the two vision start-ups and the 2006 acquisition, Visual Search, Project Glass, the competition wins and his Vice President of Engineering title. The page gives no birth date, birthplace, nationality or PhD university.",
    },
    {
      title: "Launching the Quantum Artificial Intelligence Lab (Google Research blog, 16 May 2013)",
      url: "https://research.google/blog/launching-the-quantum-artificial-intelligence-lab/",
      note: "Checked the date, Neven’s title as Director of Engineering, the NASA Ames host, the D-Wave machine, the USRA access arrangement, the tunnelling image and the hybrid quantum-classical remark.",
    },
    {
      title: "Hardware Initiative at Quantum Artificial Intelligence Lab (Google Research blog, 2 September 2014)",
      url: "https://research.google/blog/hardware-initiative-at-quantum-artificial-intelligence-lab/",
      note: "Checked the date, the superconducting hardware initiative, John Martinis and his UC Santa Barbara team joining, the London Prize mention and the continued D-Wave work on the Vesuvius and Washington processors.",
    },
    {
      title: "Training a Binary Classifier with the Quantum Adiabatic Algorithm (arXiv:0811.0416)",
      url: "https://arxiv.org/abs/0811.0416",
      note: "Checked authors, the 4 November 2008 date, the logarithmic bit-precision argument, the least-squares QUBO formulation and that results used classical heuristic solvers compared with AdaBoost.",
    },
    {
      title: "What is the Computational Value of Finite Range Tunneling? (arXiv:1512.02206)",
      url: "https://arxiv.org/abs/1512.02206",
      note: "Checked authors with Neven last, the 7 December 2015 date, the D-Wave 2X, 945 variables, the 10^8 factor against single-core SA and QMC, the caveat about other classical heuristics and the DOI.",
    },
    {
      title: "Characterizing Quantum Supremacy in Near-Term Devices (arXiv:1608.00263)",
      url: "https://arxiv.org/abs/1608.00263",
      note: "Checked authors, the 31 July 2016 date, the random circuit sampling task, the 42-qubit simulations, the estimate of about fifty superconducting qubits, the cross-entropy benchmark and the DOI.",
    },
    {
      title: "Quantum Supremacy using a Programmable Superconducting Processor (Google Research publication page)",
      url: "https://research.google/pubs/quantum-supremacy-using-a-programmable-superconducting-processor",
      note: "Checked Nature volume 574, pages 505–510, the 77-author list with Neven 76th, 53 qubits, the 2^53 state space, about 200 seconds for a million samples and the 10,000-year classical estimate.",
    },
    {
      title: "On “Quantum Supremacy” (IBM Quantum blog, 22 October 2019)",
      url: "https://www.ibm.com/quantum/blog/on-quantum-supremacy",
      note: "Checked the authors, the date, IBM’s 2.5-day estimate for an ideal classical simulation, the disk-storage argument and IBM’s objection to the term supremacy.",
    },
    {
      title: "A New Law to Describe Quantum Computing’s Rise? (Quanta Magazine, 18 June 2019)",
      url: "https://www.quantamagazine.org/does-nevens-law-describe-quantum-computings-rise-20190618/",
      note: "Checked the doubly exponential claim, the December 2018 to February 2019 chip progression, Neven’s quoted words including the famous quote, and the cautious remarks from Andrew Childs.",
    },
    {
      title: "Quantum error correction below the surface code threshold (arXiv:2408.13687)",
      url: "https://arxiv.org/abs/2408.13687",
      note: "Checked Neven in the author list, the 24 August 2024 date, the distance-7 code on 101 qubits, 0.143% per cycle, Λ = 2.14, the 2.4 lifetime gain, decoder latency and cycle time, and the repetition code error floor.",
    },
    {
      title: "Meet Willow, our state-of-the-art quantum chip (Google blog, 9 December 2024)",
      url: "https://blog.google/technology/research/google-willow-quantum-chip/",
      note: "Checked the 2012 founding statement, 105 qubits, the Santa Barbara fab, T1 near 100 µs, the 10^25-year RCS claim, the remark that RCS has no commercial use yet, the Shor 1995 reference and the roadmap graphic.",
    },
    {
      title: "Our Quantum Echoes algorithm is a big step toward real-world applications (Google blog, 22 October 2025)",
      url: "https://blog.google/innovation-and-ai/technology/research/quantum-echoes-willow-verifiable-quantum-advantage/",
      note: "Checked authors and titles, the date, the OTOC algorithm, the 105-qubit array, the 13,000-times claim, Google’s definition of verifiable, the 15- and 28-atom NMR study and the Milestone 3 goal.",
    },
  ],
};
