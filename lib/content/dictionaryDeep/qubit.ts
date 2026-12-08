import type { DictionaryTerm } from "../dictionary";

// Full entry for "qubit". Every number in the worked examples was recomputed with NumPy
// on 8 Dec 2026. Hardware descriptions are general and carry no device figures on purpose:
// device numbers belong on hardware pages, each with its own source.
export const qubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  definition:
    "A qubit (quantum bit) is the basic unit of information in a quantum computer. A classical bit is either 0 or 1. A qubit's state is described by two complex numbers called amplitudes, one for 0 and one for 1. Measuring the qubit gives 0 or 1 with probabilities set by those amplitudes, and before measurement gates can make the amplitudes interfere, which ordinary probabilities cannot do.",
  analogy:
    "A dimmer switch is closer than a coin. A light switch is a bit: on or off. A qubit's state can sit anywhere on a sphere of settings, and gates turn the dial. The analogy breaks at measurement: you never read the dial, only on or off, with odds set by where the dial pointed. And unlike any dimmer, two settings can cancel each other out.",
  misconceptions: [
    "A qubit in superposition is not secretly 0 or 1 waiting to be checked. Bell-test experiments rule out local hidden answers of that kind for entangled qubits.",
    "Superposition is not 'being 0 and 1 at the same time' in the sense of two copies doing work. It is one state with two amplitudes, and only interference between them gives an advantage.",
    "A qubit does not store two classical bits. One qubit yields at most one readable bit (Holevo's bound); superdense coding sends two bits only with the help of a shared entangled qubit.",
    "The probabilities are not the whole state. |+⟩ and |−⟩ have identical probabilities in the 0/1 basis but behave oppositely after a Hadamard gate.",
  ],
  comparison: [
    "Bit versus qubit: a bit is exactly 0 or 1. A qubit has two complex amplitudes and is read out as one bit.",
    "Random bit versus qubit: a random bit has probabilities, which are never negative and cannot cancel. A qubit's amplitudes can be negative or complex and can cancel, which is what interference means.",
    "Qubit versus qudit: a qudit has d levels instead of two. A transmon has more than two levels and is used as a qubit by staying in the lowest two; leaking into the third level is an error.",
    "Physical versus logical qubit: a logical qubit behaves like one qubit from the outside but is encoded in many physical qubits so errors can be corrected.",
  ],
  article: [
    {
      h: "The state of one qubit, written out",
      p: [
        "A qubit's state is a list of two complex numbers, one for the outcome 0 and one for the outcome 1. In Dirac notation the list is written |ψ⟩ = α|0⟩ + β|1⟩. The numbers α and β are called amplitudes. They are not probabilities themselves; the probabilities are their squared magnitudes.",
        "Two rules fix which lists are allowed. First, the probabilities must add up to one, so |α|² + |β|² = 1. This is called normalisation. Second, multiplying both amplitudes by the same complex number of size one, such as i or −1, changes nothing that can ever be measured. That shared factor is the global phase, and physicists treat two states that differ only by it as the same state.",
        "Those two rules remove two of the four real numbers in α and β, which leaves two. Every pure single-qubit state can therefore be written with two angles, θ between 0 and π, and φ between 0 and 2π:",
      ],
      formula: [
        "|ψ⟩ = α|0⟩ + β|1⟩,   |α|² + |β|² = 1",
        "|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩",
        "P(0) = |α|² = cos²(θ/2),   P(1) = |β|² = sin²(θ/2)",
      ],
    },
    {
      h: "Relative phase: the part that measurement in 0 and 1 cannot see",
      p: [
        "The angle φ is the relative phase between the two amplitudes. It does not change P(0) or P(1), so a measurement in the 0/1 basis cannot detect it. It still matters, because gates turn phase differences into probability differences.",
        "The standard example is the pair |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2. Measured directly, both give 0 half the time and 1 half the time. Apply a Hadamard gate first, and |+⟩ always gives 0 while |−⟩ always gives 1. The only difference between them was the sign of one amplitude. This is interference, and every quantum algorithm with a speed-up depends on it.",
      ],
    },
    {
      h: "The Bloch sphere picture",
      p: [
        "Because a pure state needs exactly two angles, it can be drawn as a point on the surface of a unit sphere, the Bloch sphere. θ is the angle down from the north pole and φ is the angle around the equator. |0⟩ sits at the north pole, |1⟩ at the south pole, and the equal superpositions |+⟩, |−⟩, |+i⟩ and |−i⟩ sit on the equator.",
        "The Cartesian coordinates of the point are the expectation values of the three Pauli operators. They can be computed straight from the amplitudes without finding the angles first:",
      ],
      formula: [
        "x = ⟨X⟩ = 2·Re(α*β)",
        "y = ⟨Y⟩ = 2·Im(α*β)",
        "z = ⟨Z⟩ = |α|² − |β|²",
      ],
      list: [
        "Single-qubit gates are rotations of the sphere. X is a half turn about the x axis, Z a half turn about the z axis, and H a half turn about the axis halfway between x and z.",
        "Opposite points on the sphere are orthogonal states. |0⟩ and |1⟩ are opposite, and so are |+⟩ and |−⟩. Orthogonal states are the only ones a single measurement can tell apart with certainty.",
        "Points inside the ball, not on the surface, are mixed states: a qubit that has lost some of its phase information through noise or entanglement with something else. The centre is the completely mixed state, a fair coin with nothing quantum left.",
      ],
    },
    {
      h: "Measurement and the Born rule",
      p: [
        "Measuring a qubit returns a single classical bit. The probability of each outcome is the squared magnitude of its amplitude, a rule named after Max Born. After the measurement the qubit is left in the state that matches the outcome, so a second measurement in the same basis repeats the first result.",
        "One measurement reveals almost nothing about the amplitudes. To estimate P(0) you repeat the preparation and measurement many times, called shots, and count. With N shots the count of zeros has a standard deviation of √(N·p·(1 − p)), so the uncertainty in the estimated probability shrinks only as 1/√N. Quantum software reports results as counts for this reason.",
        "A measurement can be made in any basis, not just 0 and 1. Measuring in the X basis is done in practice by applying H and then measuring in the 0/1 basis. Choosing the basis is part of designing an experiment: BB84 key distribution, Bell tests and state tomography all rely on switching bases.",
      ],
    },
    {
      h: "Many qubits: why the description doubles with each one",
      p: [
        "Two qubits have four basis states, |00⟩, |01⟩, |10⟩ and |11⟩, and a general two-qubit state needs one amplitude for each. Three qubits need eight, and n qubits need 2ⁿ. When the qubits are independent, the joint amplitudes are products of single-qubit amplitudes, computed with the tensor (Kronecker) product. Most two-qubit states cannot be written as such a product; those states are entangled.",
        "The doubling is what makes simulation on classical computers expensive. Storing every amplitude as a complex number in double precision takes 16 bytes, so memory grows as 16 × 2ⁿ bytes. The table shows where that becomes impossible on ordinary hardware.",
      ],
      table: {
        caption: "Memory to store a full state vector at 16 bytes per amplitude (computed, not measured)",
        head: ["Qubits n", "Amplitudes 2ⁿ", "Memory"],
        rows: [
          ["10", "1,024", "about 16 kB"],
          ["20", "1,048,576", "about 17 MB"],
          ["30", "about 1.07 billion", "about 17 GB"],
          ["40", "about 1.1 trillion", "about 17.6 TB"],
          ["50", "about 1.1 quadrillion", "about 18 PB"],
        ],
      },
    },
    {
      h: "What a qubit can and cannot store",
      p: [
        "It is tempting to say that n qubits hold 2ⁿ numbers and are therefore exponentially more powerful than n bits. That is wrong in an important way. Holevo's theorem, proved in 1973, shows that n qubits can carry at most n bits of classical information that a receiver can read out. The amplitudes exist in the description of the state, but measurement only ever returns n bits.",
        "A quantum algorithm is useful only when it arranges interference so that the amplitudes of wrong answers cancel and the right answer becomes likely before the measurement. Problems with the right structure, such as period finding in Shor's algorithm, allow this. Most problems do not, which is why quantum computers are not general-purpose faster computers.",
      ],
    },
    {
      h: "How physical qubits are built",
      p: [
        "Any quantum system with two states that can be prepared, controlled and measured can act as a qubit. In practice the main families are listed below. Each makes different trade-offs between gate speed, how long the state survives, how qubits connect, and how hard the device is to manufacture. Current figures for specific machines are on the hardware pages, each with its source.",
      ],
      table: {
        head: ["Platform", "What 0 and 1 are", "Typical trade-off"],
        rows: [
          ["Superconducting circuit (transmon)", "The two lowest energy levels of a small circuit containing a Josephson junction", "Fast gates and chip fabrication; needs millikelvin cooling and has shorter coherence than atoms"],
          ["Trapped ion", "Two internal energy states of a single charged atom", "Long coherence and high fidelity; slower gates and harder to scale in one trap"],
          ["Neutral atom", "Two atomic states of an atom held by laser light (optical tweezers)", "Large, reconfigurable arrays; gates use Rydberg states and atoms can be lost"],
          ["Photonic", "The path, timing or polarisation of a single photon", "Works at or near room temperature and travels well; two-photon gates are probabilistic and loss is the main enemy"],
          ["Spin in silicon", "The spin of an electron (or nucleus) in a quantum dot or donor", "Very small and close to chip industry methods; uniform devices are hard to make"],
        ],
      },
    },
    {
      h: "Physical qubits, logical qubits and the numbers that matter",
      p: [
        "A physical qubit is one piece of hardware. A logical qubit is information spread across many physical qubits by an error-correcting code, so that errors can be detected and fixed faster than they build up. Large useful algorithms are expected to need logical qubits, and each may cost hundreds to thousands of physical ones depending on the code and the error rate.",
        "For that reason a raw qubit count says little about a machine. The figures that decide what a qubit can do are:",
      ],
      list: [
        "T1, the energy relaxation time: how long an excited qubit typically stays in |1⟩ before decaying to |0⟩.",
        "T2, the coherence time: how long the relative phase survives. T2 can be at most 2·T1.",
        "Gate fidelity: how close each operation is to the ideal one. Two-qubit gate errors usually dominate.",
        "Readout fidelity: how often a measurement reports the right outcome.",
        "Connectivity: which pairs of qubits can interact directly. Missing links cost extra SWAP gates, and every gate adds error.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Normalise a state and read off the probabilities",
      setup: "A qubit is prepared in the unnormalised state (1 + i)|0⟩ + 1|1⟩. Find the normalised amplitudes and the probability of each outcome.",
      steps: [
        "|1 + i|² = 1² + 1² = 2,  |1|² = 1",
        "Sum = 2 + 1 = 3, so divide both amplitudes by √3",
        "α = (1 + i)/√3,  β = 1/√3",
        "P(0) = |α|² = 2/3 ≈ 0.667,  P(1) = |β|² = 1/3 ≈ 0.333",
      ],
      result: "The qubit gives 0 about two times in three. The factor (1 + i) carries a phase of 45°, which the probabilities do not show.",
    },
    {
      title: "Find the point on the Bloch sphere",
      setup: "Use the same state, α = (1 + i)/√3 and β = 1/√3.",
      steps: [
        "α*β = (1 − i)/√3 × 1/√3 = (1 − i)/3",
        "x = 2·Re(α*β) = 2/3 ≈ 0.667",
        "y = 2·Im(α*β) = −2/3 ≈ −0.667",
        "z = |α|² − |β|² = 2/3 − 1/3 = 1/3 ≈ 0.333",
        "Check: x² + y² + z² = 4/9 + 4/9 + 1/9 = 1, so the point is on the surface (a pure state)",
        "θ = 2·arccos(|α|) = 2·arccos(√(2/3)) ≈ 70.5°,  φ = arg(β) − arg(α) = 0° − 45° = −45°",
      ],
      result: "The state sits about 70.5° down from the north pole, rotated 45° clockwise from the +x direction when seen from above.",
    },
    {
      title: "How many shots to see the probabilities",
      setup: "The state above is measured 1,000 times. What counts should you expect, and how much do they vary from run to run?",
      steps: [
        "Expected zeros = 1,000 × 2/3 ≈ 667, expected ones ≈ 333",
        "Standard deviation = √(N·p·(1 − p)) = √(1,000 × 2/3 × 1/3) ≈ 14.9",
        "About 95% of runs land within two standard deviations: roughly 637 to 697 zeros",
      ],
      result: "Two runs of 1,000 shots can easily differ by 20 or 30 counts with nothing wrong. To halve the uncertainty you need four times as many shots.",
    },
    {
      title: "Interference with two Hadamard gates",
      setup: "Start in |0⟩, apply H, measure; then start again in |0⟩, apply H twice, measure.",
      steps: [
        "H|0⟩ = (|0⟩ + |1⟩)/√2  →  P(0) = P(1) = 1/2",
        "H|1⟩ = (|0⟩ − |1⟩)/√2",
        "H(H|0⟩) = ½[(|0⟩ + |1⟩) + (|0⟩ − |1⟩)] = |0⟩",
        "The two paths to |1⟩ have amplitudes +½ and −½ and cancel; the two paths to |0⟩ add to 1",
      ],
      result: "One H gives a fair coin, two give 0 every time. A random coin flipped twice would still be random; a qubit is not, because amplitudes can cancel.",
    },
    {
      title: "How many gates fit inside the coherence time",
      setup: "Take an illustrative qubit with T1 = 100 µs and a gate time of 50 ns. These are round numbers for the arithmetic, not figures for a particular device.",
      steps: [
        "Gates per T1 = 100 µs / 50 ns = 2,000",
        "Chance of no relaxation during 10 µs ≈ e^(−10/100) = e^(−0.1) ≈ 0.905",
        "So about 1 run in 10 loses its excitation within the first 10 µs from relaxation alone",
      ],
      result: "Coherence time on its own looks generous, but errors from every gate and every idle period add up, which is why error correction is needed for long algorithms.",
    },
  ],
  practice: [
    { q: "Is (|0⟩ + |1⟩)/2 a valid qubit state? If not, fix it.", a: "No. |1/2|² + |1/2|² = 1/2, not 1. Multiply by √2 to get (|0⟩ + |1⟩)/√2, which is |+⟩." },
    { q: "Do the states |0⟩ and −|0⟩ give different results in any experiment?", a: "No. They differ only by a global phase of −1, which cancels in every probability. They are the same physical state." },
    { q: "A qubit is in cos(30°)|0⟩ + sin(30°)|1⟩. What is P(1)?", a: "sin²(30°) = 0.25. Note that the state is written with 30°, so θ/2 = 30° and θ = 60° on the Bloch sphere." },
    { q: "Where on the Bloch sphere is (|0⟩ + i|1⟩)/√2?", a: "α*β = i/2, so x = 0, y = 1, z = 0. It is the +y point on the equator, usually written |+i⟩." },
    { q: "How many complex amplitudes describe a general 3-qubit state, and how many bits can you read out from it?", a: "2³ = 8 amplitudes, but a measurement returns only 3 bits. Holevo's bound says no scheme can extract more than 3 bits of classical information from 3 qubits." },
    { q: "Why is a 1,000-qubit machine not necessarily better than a 100-qubit machine?", a: "Because what limits an algorithm is the number of reliable operations, which depends on gate and readout error, coherence and connectivity. A smaller machine with much lower error rates can run deeper circuits." },
  ],
  tryIt: [
    { label: "Bloch Sphere Lab: rotate a single qubit and watch the measurement probabilities", href: "/bloch-sphere" },
    { label: "Circuit Builder: apply H once and twice and compare the counts", href: "/circuit-builder" },
    { label: "Shot count calculator: how many shots for a given precision", href: "/calculators/shot-count-calculator" },
    { label: "Classical simulation memory calculator: the 16 × 2ⁿ bytes table for any n", href: "/calculators/classical-simulation-memory-calculator" },
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" },
  ],
  sources: [
    { label: "B. Schumacher, “Quantum coding,” Physical Review A 51, 2738 (1995)", note: "The paper that introduced the word qubit. Cited from memory, not opened for this entry." },
    { label: "A. S. Holevo, bound on accessible information (1973)", note: "The result that n qubits carry at most n readable classical bits. Cited from memory; see any quantum information textbook for a proof." },
    { label: "M. A. Nielsen and I. L. Chuang, Quantum Computation and Quantum Information, Cambridge University Press", note: "Chapters 1 and 2 cover the qubit, the Bloch sphere, measurement and tensor products. Standard reference, cited from memory." },
    { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box” (2007)", note: "The transmon paper, summarised on this site.", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "The proposal for spin qubits in quantum dots, summarised on this site.", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "QuantumAtlas worked-example check", note: "All numbers in the worked examples and the memory table were recomputed in NumPy on 8 December 2026." },
  ],
};
