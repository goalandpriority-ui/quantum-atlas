import type { Algorithm } from "../algorithmTypes";

export const quantumRandomAccessCodingAlgorithm: Algorithm = {
  slug: "quantum-random-access-coding",
  name: "Quantum Random Access Coding (QRAC)",
  year: "1999",
  inventor: "Andris Ambainis, Ashwin Nayak, Amnon Ta-Shma, and Umesh Vazirani; earlier idea by Stephen Wiesner (conjugate coding)",
  category: "foundational",
  speedupType: "none-proven",
  difficulty: 4,
  summary: "Encodes n classical bits into fewer than n qubits, allowing probabilistic recovery of any single bit — demonstrating quantum advantage in communication complexity.",
  problem: "Can you encode multiple classical bits into fewer qubits while still being able to decode any single bit with high probability?",
  howItWorks: "Uses quantum superposition to encode n bits into log(n) + O(1) qubits. To decode bit i, apply a specific measurement basis corresponding to position i. With optimal encoding, recovers any bit with probability exceeding 1/2 by a constant.",
  realWorldImpact: "Demonstrates fundamental quantum advantage in communication complexity — more relevant to quantum information theory than near-term applications, but underpins quantum fingerprinting and quantum communication protocols.",
  lastUpdated: "September 30, 2026",
  overview: [
    "A quantum random access code, or QRAC, stores several classical bits in a smaller number of qubits so that any one chosen bit can be recovered with probability better than one half. You cannot recover all the bits, because measuring a quantum state destroys it, but you get to choose which single bit to read, and a clever choice of encoding and measurement makes each individual bit recoverable with good probability.",
    "The simplest example stores two bits in a single qubit and recovers either bit with probability about 85 percent. It is one of the cleanest demonstrations that quantum states carry information in a different way from classical bits, and it is a standard tool in quantum communication complexity, in tests of quantum behavior with limited resources, and in some quantum optimization methods.",
  ],
  history: [
    "The idea builds on Stephen Wiesner's conjugate coding from around 1970, which was published in 1983. Ambainis, Nayak, Ta-Shma, and Vazirani introduced quantum random access codes in a 1999 STOC paper on dense quantum coding and a lower bound for one-way quantum automata, with a longer journal version in 2002. They gave the two-bits-in-one-qubit code and proved that you cannot compress more than a limited amount: Nayak showed in 1999 that to encode n bits so that each is recoverable with probability p, you need at least a number of qubits proportional to n times one minus the binary entropy of p.",
    "Later work studied codes with more bits per qubit and with shared randomness, including Hayashi, Iwama, Nishimura, Raymond, and Yamashita in 2006 and 2007, who studied random access coding more fully, and Tavakoli, Hameedi, Marques, and Bourennane in 2015, who extended them to d-level systems. Pawłowski and Żukowski showed in 2010 that shared entanglement improves the codes, and the codes became a tool for semi-device-independent tests of quantum behavior. In 2021 and later, Fuller, Hadfield, and coauthors used QRACs to encode three binary variables per qubit in a quantum relaxation approach to optimization, called quantum random access optimization.",
  ],
  intuition: [
    "A qubit state can be pictured as a point on a sphere, the Bloch sphere. Measuring along one axis, say the z axis, gives a yes-or-no answer determined by whether the point is in the upper or lower hemisphere. Measuring along the x axis gives a different yes-or-no answer, determined by the left or right hemisphere.",
    "To store two bits, choose one of four points on the sphere, placed on the equator of the x-z plane at 45 degrees between the axes, so that each of the four combinations of two bits corresponds to a different corner. If you later measure along z, the answer matches the first bit with probability cosine squared of 22.5 degrees, about 85.4 percent. If you measure along x, it matches the second bit with the same probability.",
    "The loss from 100 percent is the price for packing two bits into one qubit. A third axis allows three bits, using the eight corners of a cube inscribed in the sphere, and each bit is recoverable with probability about 78.9 percent. Beyond that, the success probability drops quickly toward one half, which is consistent with the general bounds.",
  ],
  steps: [
    "Choose the number of bits n and the number of qubits m, and a target success probability p.",
    "For each possible input string, define a quantum state of the m qubits. For the two-bit code, the four states are the points on the Bloch sphere equator at 45 degrees from the x and z axes.",
    "For each bit position i, define a measurement. In the two-bit code, measuring along z recovers the first bit and along x recovers the second.",
    "To encode, the sender prepares the state corresponding to the input string and sends the qubit.",
    "The receiver learns which bit is requested, and performs the matching measurement.",
    "The measurement result is the recovered bit, which is correct with the success probability of the code, 85.4 percent in the two-bit case.",
  ],
  workedExample: [
    "Let the two bits be 1 and 0, and encode them as the Bloch vector pointing at plus 45 degrees in the x-z plane, with the sign for the first bit set by z and the second by x. A request for the first bit leads to a measurement along z, giving the correct value with probability cosine squared of 22.5 degrees, which is about 0.854. A request for the second bit leads to a measurement along x, with the same probability.",
    "For three bits, the encoded Bloch vector points along one of the eight cube-diagonal directions with signs set by the three bits. Measuring along the x, y, or z axis recovers the corresponding bit with probability one half plus one half over the square root of 3, which is about 0.789.",
  ],
  complexity: [
    { label: "Two bits in one qubit", value: "Each bit recoverable with probability (1 plus 1 over the square root of 2) over 2, about 0.854" },
    { label: "Three bits in one qubit", value: "Each bit recoverable with probability (1 plus 1 over the square root of 3) over 2, about 0.789" },
    { label: "General limit (Nayak bound)", value: "Encoding n bits with per-bit success probability p requires at least about (1 minus H of p) times n qubits" },
    { label: "Holevo bound", value: "m qubits cannot carry more than m bits of accessible classical information" },
    { label: "Shared entanglement", value: "Improves success probabilities for some codes (Pawłowski and Żukowski, 2010)" },
  ],
  hardwareNeeds: [
    "A single-qubit or few-qubit device capable of preparing states along several Bloch sphere directions and measuring along different axes.",
    "Photons, ions, and superconducting qubits have all been used in demonstrations.",
    "For quantum optimization uses, a gate-based device with qubits encoding three variables each.",
  ],
  applications: [
    "Quantum communication complexity, to show tasks where quantum messages beat classical messages of the same size.",
    "Semi-device-independent tests of quantum behavior and dimension witnesses, which require little trust in the devices.",
    "Quantum random access optimization, which encodes binary optimization variables more compactly in qubits for near-term devices.",
    "Teaching the nature of quantum measurement and the limits of information storage in quantum states.",
  ],
  limitations: [
    "Only one bit can be read, because the measurement destroys the state, so the code is not a way to compress data for storage.",
    "The success probability falls as more bits are packed into one qubit.",
    "The Holevo and Nayak bounds prevent exponential compression of classical data.",
    "For optimization, the compact encoding introduces errors that must be handled by rounding.",
  ],
  misconceptions: [
    "A QRAC does not store n bits in about log n qubits. Nayak's bound requires a number of qubits proportional to n for any fixed success probability above one half.",
    "It does not let you read all the bits. You choose one in advance of the measurement.",
    "It does not violate the Holevo bound. The bound limits how much information can be extracted jointly, not the choice of one bit.",
  ],
  howItCompares: [
    "Classical random access codes can store no more than one bit per bit with high probability, while quantum codes pack more bits at reduced success probability.",
    "Superdense coding sends two classical bits with one qubit using shared entanglement, a different resource tradeoff.",
    "Quantum fingerprinting compresses information for equality testing, using logarithmically many qubits, which is a different task.",
  ],
  whyItMatters: [
    "QRACs are the simplest setting in which the limits and strengths of quantum information are visible at once. They show that quantum states can encode more than one accessible bit per qubit but not more than the Holevo bound, and they supply a clean test for quantum versus classical resources in communication.",
    "They have also found use in modern quantum optimization methods, which use the compact encoding to represent more variables on a given number of qubits.",
  ],
  faq: [
    { q: "What is a quantum random access code?", a: "A way to encode several classical bits into fewer qubits so that any single chosen bit can be recovered with probability above one half." },
    { q: "How many bits fit in one qubit?", a: "Two bits with success probability about 85 percent, or three bits with about 79 percent. More bits give success probabilities close to one half." },
    { q: "Does it violate the Holevo bound?", a: "No. The bound limits the total accessible information, and a QRAC reads only one bit." },
    { q: "What is it used for?", a: "Quantum communication complexity, semi-device-independent tests, and quantum random access optimization." },
    { q: "Can QRACs compress data exponentially?", a: "No. Nayak's bound shows that n bits require a number of qubits proportional to n for any fixed success probability above one half." },
  ],
  related: [
    "quantum-teleportation-protocol",
    "swap-test",
    "bb84-protocol",
    "qaoa",
  ],
};
