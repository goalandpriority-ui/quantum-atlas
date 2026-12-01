export const CONVERTER_REVIEWED = "December 2026";

export type CSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "cheat" | "order" | "examples" | "angles" | "bellqiskit" | "bellcirq" | "bellpennylane" | "bellqasm3";
};

export type ConverterGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: CSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. W. Cross, L. S. Bishop, J. A. Smolin and J. M. Gambetta, “Open quantum assembly language” (2017)", note: "The original OpenQASM specification, version 2." },
  { label: "A. Cross et al., “OpenQASM 3: A broader and deeper quantum assembly language” (2022)", note: "The version 3 language, with classical control and a larger standard gate library." },
  { label: "Qiskit, Cirq and PennyLane documentation", note: "Gate names, argument order and simulator options change between releases, so check the current documentation for the version you install." },
  { label: "Frameworks overview on this site", note: "A comparison of the main quantum software frameworks.", href: "/frameworks" },
  { label: "Circuit Builder gate reference", note: "Every gate used by the converter, with its matrix.", href: "/circuit-builder/gates" },
];

export const guides: ConverterGuide[] = [
  {
    slug: "why-convert-between-quantum-frameworks",
    title: "Why convert circuits between Qiskit, Cirq and PennyLane?",
    summary: "The same circuit can be written in several software kits. Why you might want to move between them, and what stays the same.",
    minutes: 6,
    sections: [
      {
        h: "Three kits, one idea",
        p: ["A quantum circuit is a list of gates on numbered qubits. Several open-source libraries let you write and run such circuits in Python. Qiskit comes from IBM, Cirq from Google and PennyLane from Xanadu. Each has its own style and its own strengths, and each can target simulators and some real devices. The gates themselves are the same mathematical objects in all of them."],
      },
      {
        h: "Reasons to switch",
        list: [
          "A tutorial or paper uses one kit and you use another.",
          "You want to run on a device that one kit supports and another does not.",
          "You want a feature that is stronger in one kit, such as automatic differentiation of circuit parameters in PennyLane.",
          "You are comparing how different simulators handle the same circuit.",
        ],
      },
      {
        h: "What the converter does",
        p: ["It takes a circuit from the Circuit Builder, an example, a share link, or pasted OpenQASM 2.0 or simple Qiskit code, and writes the same circuit as code for Qiskit, Cirq, PennyLane, OpenQASM 2.0 and OpenQASM 3.0. It also shows the exact outcome chances, so you know what the circuit should do before you run it elsewhere."],
        callout: "The converter produces text. It does not import or run Qiskit, Cirq or PennyLane. The guide on checking a conversion lists what has been verified.",
      },
    ],
    tryIt: [{ label: "Convert a circuit tab", href: "/quantum-circuit-converter" }, { label: "Frameworks overview", href: "/frameworks" }],
    faq: [
      { q: "Which framework should a beginner use?", a: "Any of them will teach the same ideas. Pick the one used by the course or documentation you follow. The Frameworks page compares them." },
      { q: "Will the circuit behave the same everywhere?", a: "In an ideal simulator, yes, apart from the bit-order convention. On real hardware, compilation and noise change the result." },
      { q: "Is OpenQASM a framework?", a: "No, it is a text format for circuits that many tools can read and write." },
    ],
    related: ["qubit-order-and-bit-strings", "openqasm-2-and-3-explained"],
  },
  {
    slug: "qubit-order-and-bit-strings",
    title: "Qubit order and bit strings: the mistake that mirrors your results",
    summary: "Qiskit writes qubit 0 on the right, this site and Cirq write it on the left. How to read results correctly in each.",
    minutes: 7,
    sections: [
      {
        h: "Two conventions",
        p: ["A result such as “100” can mean “qubit 0 is 1” or “qubit 2 is 1”, depending on the tool. This site, Cirq and PennyLane list qubit 0 first, so the first character is qubit 0, a convention called big-endian. Qiskit lists qubit 0 last, called little-endian, so the same physical outcome appears reversed."],
        table: "order",
      },
      {
        h: "Where it bites",
        list: [
          "Counts dictionaries in Qiskit have keys with qubit 0 on the right.",
          "A circuit with an X on qubit 0 only gives “001” in Qiskit and “100” here and in Cirq.",
          "Matrices for multi-qubit gates are written with the other ordering in Qiskit, which matters if you compare unitaries.",
        ],
      },
      {
        h: "A simple check",
        p: ["Build a circuit with a single X gate on qubit 0. Run it. If the printed result has the 1 on the left, the tool is big-endian. If it has the 1 on the right, it is little-endian. The Bit order tab of the lab lets you convert any outcome by hand."],
      },
      {
        h: "What the converter does about it",
        p: ["It does not change the circuit. Gate-for-gate the circuit is identical, and the code comment in the Qiskit output reminds you to reverse the strings. Every probability table in the lab uses this site’s order."],
      },
    ],
    tryIt: [{ label: "Bit order tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Is one convention correct?", a: "Neither is. They are conventions. Each is consistent within its own tool." },
      { q: "Why did Qiskit choose little-endian?", a: "The usual explanation is that it matches the way bits are numbered in a binary number, where bit 0 is the least significant, which makes integer arithmetic on registers natural." },
      { q: "Does it affect the physics?", a: "No. Only the labels on the outcomes change." },
    ],
    related: ["gates-and-angles-across-frameworks", "checking-that-a-conversion-is-correct"],
  },
  {
    slug: "gates-and-angles-across-frameworks",
    title: "Gates and angles across frameworks",
    summary: "Names, argument order and angle conventions for the 16 gates of the Circuit Builder, in five targets.",
    minutes: 8,
    sections: [
      {
        h: "The full table",
        p: ["Each row is one gate. The code in each cell is generated by the converter, so it is exactly what the Convert tab writes."],
        table: "cheat",
      },
      {
        h: "Rotation conventions",
        p: ["The rotation gates RX, RY and RZ of θ are defined the same way in all five targets: RX(θ) = exp(−iθX/2), and likewise for Y and Z. The angle is in radians. The converter writes common angles as fractions of pi, such as pi/3."],
        table: "angles",
      },
      {
        h: "The controlled-phase gate",
        p: ["Controlled phase applies a phase e^(iθ) to the state where both qubits are 1. In Qiskit it is cp, in OpenQASM 3.0 cp, in OpenQASM 2.0 cu1 and in PennyLane ControlledPhaseShift. Cirq expresses it as a CZ raised to the power θ/π, because CZ is the case θ = π."],
      },
      {
        h: "Daggers",
        p: ["S† and T† are single gates in Qiskit and OpenQASM (sdg, tdg). In PennyLane they are written with qml.adjoint, and in Cirq as the gate raised to the power −1."],
      },
      {
        h: "Global phase",
        callout: "RZ(θ) and a phase gate differ by a global phase. Global phase cannot be observed in measurements, so the outcome chances are identical, but a tool that prints the state vector may show a different overall phase.",
      },
    ],
    tryIt: [{ label: "Gate cheat sheet tab", href: "/quantum-circuit-converter" }, { label: "Circuit Builder gate reference", href: "/circuit-builder/gates" }],
    faq: [
      { q: "Why is there no Toffoli in some tutorials?", a: "It decomposes into smaller gates, and some tools do so automatically. The converter keeps it as one gate." },
      { q: "Do all tools support CCX?", a: "All five targets have a three-qubit Toffoli gate. Real hardware usually compiles it into one- and two-qubit gates." },
      { q: "Are the angle names always the same?", a: "The names differ (cp, cu1, ControlledPhaseShift) but the meaning is the same. Check the documentation of the version you use." },
    ],
    related: ["qubit-order-and-bit-strings", "converting-a-bell-circuit-line-by-line"],
  },
  {
    slug: "openqasm-2-and-3-explained",
    title: "OpenQASM 2.0 and 3.0: the common text format",
    summary: "What OpenQASM is, how version 3 differs from version 2, and what the converter writes in each.",
    minutes: 7,
    sections: [
      {
        h: "What it is",
        p: ["OpenQASM is a plain-text language for describing circuits. A file declares qubits and classical bits, lists gates one per line, and ends with measurements. Because it is only text, many tools can read and write it, which makes it a common meeting point between frameworks."],
      },
      {
        h: "Version 2.0",
        list: [
          "Header OPENQASM 2.0; and an include of qelib1.inc, which defines the standard gates.",
          "qreg q[3]; and creg c[3]; declare registers.",
          "Gates look like h q[0]; and cx q[0], q[1];",
          "Measurement is written measure q[0] -> c[0];",
          "The controlled-phase gate is called cu1.",
        ],
      },
      {
        h: "Version 3.0",
        list: [
          "Header OPENQASM 3.0; and include stdgates.inc.",
          "Declarations are qubit[3] q; and bit[3] c;",
          "Measurement is written c[0] = measure q[0];",
          "The controlled-phase gate is called cp.",
          "The language adds classical control flow and timing, which the converter does not use.",
        ],
      },
      {
        h: "What the importer reads",
        p: ["The Paste code tab reads OpenQASM 2.0 with these gates: h, x, y, z, s, sdg, t, tdg, rx, ry, rz, cx, cz, cu1 or cp, swap, ccx, plus measure and barrier. It does not read user-defined gates, loops, conditionals or version 3. It tells you which line it cannot read."],
        callout: "Angles may be written as numbers, pi, and the operations + − × ÷ with brackets, for example 3*pi/4.",
      },
    ],
    tryIt: [{ label: "Paste code tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Which version should I use?", a: "Use the one your target tool reads. Version 2.0 is read by the widest range of older tools, and version 3.0 is the current language." },
      { q: "Can I paste QASM from IBM Quantum or another site?", a: "If it uses only the gates above and at most 5 qubits, yes. Larger circuits are outside the lab’s limits." },
      { q: "Are barriers kept?", a: "They are ignored on import. The Qiskit export of the Circuit Builder inserts its own." },
    ],
    related: ["gates-and-angles-across-frameworks", "checking-that-a-conversion-is-correct"],
  },
  {
    slug: "converting-a-bell-circuit-line-by-line",
    title: "Converting a Bell circuit, line by line",
    summary: "The two-qubit circuit that creates entanglement, written in all five targets and compared.",
    minutes: 7,
    sections: [
      {
        h: "The circuit",
        p: ["A Hadamard on qubit 0, a CNOT from qubit 0 to qubit 1, then measurement of both. It produces 00 and 11 with probability 50 percent each."],
      },
      { h: "Qiskit", table: "bellqiskit" },
      { h: "Cirq", table: "bellcirq" },
      { h: "PennyLane", table: "bellpennylane" },
      { h: "OpenQASM 3.0", table: "bellqasm3" },
      {
        h: "What to notice",
        list: [
          "Qiskit builds a circuit object with methods and creates classical bits to receive measurements.",
          "Cirq builds a list of operations on named qubits and measures into a keyed result.",
          "PennyLane writes the circuit as a Python function, and returns exact probabilities and not shots.",
          "OpenQASM is the same list of gates as plain text.",
        ],
      },
    ],
    tryIt: [{ label: "Convert a circuit tab: choose “Bell state: your first entangled pair”", href: "/quantum-circuit-converter" }, { label: "Circuit Builder examples", href: "/circuit-builder/examples" }],
    faq: [
      { q: "Why does PennyLane have no measurement lines?", a: "It returns the probability vector of the chosen wires directly, so no sampling is involved unless you request shots." },
      { q: "Will Qiskit give exactly 50-50?", a: "With 1000 shots the counts vary around 500 each. The exact chances are 50 percent." },
      { q: "Is the order 00 and 11 the same in every tool?", a: "Yes for this circuit, because both bits are equal. Try an asymmetric circuit to see the order difference." },
    ],
    related: ["gates-and-angles-across-frameworks", "measurement-and-simulation-differences"],
  },
  {
    slug: "measurement-and-simulation-differences",
    title: "Measurement and simulation: shots, probabilities and mid-circuit readouts",
    summary: "The converter moves measurements to the end and treats unmeasured circuits in a specific way. Here is what that means for results.",
    minutes: 7,
    sections: [
      {
        h: "Shots versus exact chances",
        p: ["Real devices and shot-based simulators give a finite sample, so counts wobble. A state-vector simulator can return exact probabilities. The lab shows exact chances. The Qiskit and Cirq code samples 1000 shots, so expect small differences. PennyLane’s default returns exact probabilities."],
      },
      {
        h: "Where measurements go",
        p: ["The Circuit Builder lets you place a measurement in the middle of a circuit, but its simulator measures all marked qubits at the end. The converter does the same and puts all measurements after the last gate, with a comment saying so. For circuits that do not reuse a qubit after measuring it, this changes nothing."],
      },
      {
        h: "Circuits with no measurement",
        p: ["If a circuit has no measurement gate, the converter measures every qubit, so the code produces output when run. The lab’s probability panel shows the same thing."],
      },
      {
        h: "Initial states",
        p: ["The Circuit Builder lets you start a qubit in |1⟩. The converter writes that as an X gate at the start, which is equivalent and works in every target."],
        callout: "Circuits that measure a qubit and then keep using it, or classical control driven by results, are outside what the converter and the importer handle.",
      },
    ],
    tryIt: [{ label: "Convert a circuit tab", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Why do my Qiskit counts not match the lab exactly?", a: "Shot noise. Increase the number of shots, or compare to the exact probabilities." },
      { q: "Can I run a circuit with a mid-circuit measurement?", a: "Not through this converter. Real frameworks support it, but the lab’s simulator does not." },
      { q: "Does the converter add noise?", a: "No. All code describes an ideal circuit." },
    ],
    related: ["checking-that-a-conversion-is-correct", "from-circuit-builder-to-real-hardware"],
  },
  {
    slug: "checking-that-a-conversion-is-correct",
    title: "Checking that a conversion is correct",
    summary: "How to verify that the same circuit gives the same answer in two tools, and what the lab has and has not tested.",
    minutes: 8,
    sections: [
      {
        h: "What was tested here",
        list: [
          "All 13 example circuits were exported to OpenQASM 2.0 and to Qiskit code, read back by the importer, and simulated. The outcome probabilities matched the originals to nine decimal places.",
          "The angle reader was tested on expressions like 3*pi/4, −pi/2, (pi+pi)/4 and plain decimals.",
          "The Cirq, PennyLane and OpenQASM 3.0 outputs were written from the gate names in each tool’s documentation, as recalled when the lab was built, and were not run.",
        ],
        callout: "The generated Python was not run against installed copies of Qiskit, Cirq or PennyLane in the lab’s tests, since they were not available. Gate names and signatures change across releases, so try the code and check the version you use.",
      },
      {
        h: "A method for you",
        list: [
          "Compute the exact outcome chances in the lab.",
          "Run the converted code in your tool with a state-vector or exact-probability option if it has one.",
          "Convert the tool’s bit strings to this site’s order using the Bit order tab.",
          "Compare. Differences below shot noise are expected, and larger ones point to a conversion problem.",
        ],
      },
      {
        h: "The sizes of the examples",
        p: ["These are the circuits the conversion was tested on."],
        table: "examples",
      },
      {
        h: "Common causes of a mismatch",
        list: ["Reversed bit order.", "A rotation angle in degrees where radians are expected.", "A CZ-power exponent entered as θ instead of θ/π in Cirq.", "Measuring into classical bits in a different order."],
      },
    ],
    tryIt: [{ label: "Paste code tab: read your own circuit back", href: "/quantum-circuit-converter" }],
    faq: [
      { q: "Is a matching probability table proof of equal circuits?", a: "No. Different circuits can have the same output chances. It is a good sanity check, not a proof." },
      { q: "Should I compare state vectors?", a: "If your tool offers them, yes, but remember global phase and bit order may differ." },
      { q: "What if the code fails to run?", a: "Check the installed version and the documentation. Names such as the Aer import have changed between releases." },
    ],
    related: ["qubit-order-and-bit-strings", "measurement-and-simulation-differences"],
  },
  {
    slug: "from-circuit-builder-to-real-hardware",
    title: "From the Circuit Builder to real hardware",
    summary: "What changes when a circuit leaves the ideal simulator: compilation, native gates, noise and queues.",
    minutes: 8,
    sections: [
      {
        h: "Ideal versus real",
        p: ["The Circuit Builder and the converter describe an ideal circuit. A real quantum computer has limited connections between qubits, a fixed set of native gates and errors on every operation. Before running, software compiles the circuit into native operations. The result is usually longer than what you wrote."],
      },
      {
        h: "Compilation",
        list: [
          "Gates such as the Toffoli or controlled phase are broken into native one- and two-qubit gates.",
          "If two qubits that must interact are not connected, extra SWAP gates are inserted.",
          "The compiler may merge or cancel gates to shorten the circuit.",
        ],
      },
      {
        h: "What this does to results",
        p: ["Every added gate adds error, so deeper compiled circuits give noisier output. The ideal probabilities from the lab are the target to compare against, and the gap grows with circuit size. Error correction, covered in a separate lab, is the long-term remedy."],
      },
      {
        h: "Practical path",
        list: [
          "Build and understand the circuit in the Circuit Builder.",
          "Convert it to your framework and run it on a simulator.",
          "Only then try cloud hardware, with a small number of shots and the smallest version of your circuit.",
          "Expect results to differ from the ideal, and read the provider’s documentation for available devices, which change often.",
        ],
        callout: "This guide gives no figures for device error rates or availability, because they change quickly. See the Companies page and the providers’ own documentation.",
      },
    ],
    tryIt: [{ label: "Circuit Builder", href: "/circuit-builder" }, { label: "Frameworks overview", href: "/frameworks" }, { label: "Companies", href: "/companies" }],
    faq: [
      { q: "Do I need an account to run on hardware?", a: "Usually yes, with the provider whose device you want. Terms and free tiers change, so check their sites." },
      { q: "Will my Bell circuit give exactly 50-50 on hardware?", a: "No. You will also see 01 and 10 occasionally, because of errors." },
      { q: "Why keep the circuit small?", a: "Error grows with every gate, and small circuits keep results readable." },
    ],
    related: ["measurement-and-simulation-differences", "why-convert-between-quantum-frameworks"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
