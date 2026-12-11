export const QFT_REVIEWED = "December 2026";

export type QSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "rotations" | "basis" | "qpegrid" | "qpequbits" | "cost" | "aqft" | "period";
};

export type QftGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: QSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "P. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer” (1994, journal version 1997)", note: "Uses the quantum Fourier transform to find a period, followed by continued fractions to read it.", href: "/research/shor-prime-factorization-1997" },
  { label: "A. Kitaev, “Quantum measurements and the Abelian stabilizer problem” (1995)", note: "Phase estimation as a way to measure an eigenvalue of a unitary, in the form that led to the circuit used today.", href: "/research/kitaev-abelian-stabilizer-phase-estimation-1995" },
  { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited” (1998)", note: "Presents phase estimation with the counting register and the inverse QFT, the layout this lab follows." },
  { label: "D. Coppersmith, “An approximate Fourier transform useful in quantum factoring” (1994, IBM research report)", note: "Introduces dropping the smallest controlled rotations to cut the gate count." },
  { label: "J. Cooley and J. Tukey, “An algorithm for the machine calculation of complex Fourier series” (1965)", note: "The classical fast Fourier transform that the QFT is compared with." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 5", note: "The standard textbook treatment of the QFT, phase estimation and order finding, including the counting-qubit rule used here." },
];

export const guides: QftGuide[] = [
  {
    slug: "what-is-the-quantum-fourier-transform",
    title: "What is the quantum Fourier transform?",
    summary: "The QFT is the discrete Fourier transform written as a gate sequence on n qubits. It turns a hidden period into a sharp peak, and that is its whole job inside Shor’s algorithm and phase estimation.",
    minutes: 9,
    sections: [
      {
        h: "The ordinary Fourier transform in one paragraph",
        p: [
          "A discrete Fourier transform takes a list of N numbers and returns another list of N numbers. The output says how much of each frequency is present in the input. If the input repeats every r steps, the output has large values at frequencies that are multiples of N/r and small values elsewhere. That one fact, a period in the input becomes a peak in the output, is the reason Fourier transforms appear in signal processing, in image compression and, in quantum computing, in the algorithms that find hidden periods.",
          "The quantum Fourier transform is the same linear map, applied to the amplitudes of a quantum state instead of to a list of stored numbers. A register of n qubits has N = 2^n amplitudes, one for each basis state, so the register can hold exactly the kind of list a Fourier transform acts on. The input list is the list of amplitudes. The output list is the list of amplitudes after the transform.",
        ],
      },
      {
        h: "The definition",
        p: ["On the basis state |j⟩, with j an integer from 0 to N − 1, the transform gives an equal-size mixture of every basis state, each carrying a phase that depends on the product j·k:"],
        formula: ["F |j⟩  =  N^(−1/2)  Σ over k = 0 … N−1  of  e^(2πi·j·k / N) |k⟩"],
        list: [
          "Every output state |k⟩ has the same size of amplitude, 1/√N, so a basis state goes to a flat spread. Measuring it would tell you almost nothing.",
          "The information is in the phases. For output |k⟩ the phase is j·k/N of a full turn, taken modulo 1. A larger j makes the phase wind faster as k increases.",
          "A general state is a sum of basis states, and F acts on each piece and adds the results. This is what linearity means.",
        ],
      },
      {
        h: "What it does to a basis state",
        p: [
          "The table below lists the phase of each output state for the first four inputs on three qubits (N = 8). Read each row from left to right: the row for j = 0 is all zeros, which is the equal superposition with no phase twist. The row for j = 1 climbs by 1/8 of a turn at each step. The row for j = 2 climbs by 2/8, and so on. The input j is stored as the speed at which the phase winds.",
          "This is the picture to keep in mind. The QFT does not move amplitude around much; it converts the label of a basis state into a rotation pattern across the register. The inverse transform does the opposite, and it can read a rotation pattern back into a label.",
        ],
        table: "basis",
      },
      {
        h: "What it does to a periodic state",
        p: [
          "Now suppose the input is an equal superposition of the basis states x = a, a + r, a + 2r, and so on up to N. This is a quantum list that repeats every r steps. After the transform, the amplitude is concentrated on outputs that are close to multiples of N/r.",
          "When r divides N exactly, the peaks are exact: there are r equally likely outputs, each at chance 1/r, and every other output has chance zero. The offset a changes the phases of the peaks but does not move them. This offset-blindness matters: the algorithm learns the period without learning where in the list the pattern starts. When r does not divide N, N/r is not a whole number, so the peaks smear over two neighbouring outputs, and most of the probability stays within one step of a multiple of N/r. You can see both cases in the Period finding tab of the lab.",
        ],
      },
      {
        h: "Why it is a legal quantum operation",
        p: [
          "Quantum gates must be unitary: they preserve the total chance of 100 percent and can be undone. The Fourier matrix with the 1/√N factor is unitary. Its inverse is the same matrix with the sign of the exponent flipped, and the inverse is also a valid quantum operation. Phase estimation uses the inverse QFT, so both directions matter.",
          "The lab checks this numerically on every state you build: the circuit result is compared with the formula above, and the largest difference is displayed. It stays below 1e-12 because the simulator is exact and the circuit really does equal the matrix.",
        ],
      },
      {
        h: "What it is not",
        p: [
          "It is easy to read the QFT as a faster Fourier transform for data. It is not, and the guide on the classical FFT explains why. To use it you must first load your data into the amplitudes of a register, and at the end a measurement gives one sample, not the full list of N numbers. The QFT is useful when the input state is easy to prepare, for example because an oracle or a modular exponentiation produced it, and when one sample of the output is enough, for example because a peak position gives you the period.",
        ],
        callout: "The QFT turns a period into a peak. It does not give you a list of Fourier coefficients you can read out.",
      },
    ],
    tryIt: [
      { label: "Lab, Fourier transform tab: pick one basis state and step through the circuit", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Quantum Fourier Transform", href: "/algorithms/quantum-fourier-transform" },
      { label: "Dictionary: quantum Fourier transform", href: "/dictionary/quantum-fourier-transform" },
    ],
    faq: [
      { q: "Is the quantum Fourier transform the same as the discrete Fourier transform?", a: "It applies the same matrix, but to the amplitudes of a quantum state. The difference is in how you get data in and out, not in the mathematics of the map." },
      { q: "Why does a basis state give equal chances for every output?", a: "Because the transform spreads each input over all outputs with the same size and different phases. The phase pattern carries the input value." },
      { q: "What is N here?", a: "N = 2 to the power n, the number of basis states of an n-qubit register." },
    ],
    related: ["building-the-qft-circuit-step-by-step", "qft-versus-the-classical-fft", "period-finding-and-continued-fractions"],
  },
  {
    slug: "building-the-qft-circuit-step-by-step",
    title: "Building the QFT circuit, gate by gate",
    summary: "A Hadamard and a ladder of controlled phase rotations per qubit, then a row of swaps. This guide derives why that circuit equals the Fourier matrix, with a worked three-qubit example.",
    minutes: 10,
    sections: [
      {
        h: "The target: a product of single-qubit states",
        p: [
          "The definition of the QFT sums over N terms, which looks too heavy for a short circuit. The key fact is that the output factorises into a product of n single-qubit states. Write the input integer j in binary as j₁j₂…jₙ, with j₁ the most significant bit. Then the output is a product state in which each qubit carries a different pattern of phases.",
        ],
        formula: [
          "F |j₁ j₂ … jₙ⟩  =  2^(−n/2)  (|0⟩ + e^(2πi·0.jₙ)|1⟩)  (|0⟩ + e^(2πi·0.jₙ₋₁jₙ)|1⟩)  …  (|0⟩ + e^(2πi·0.j₁j₂…jₙ)|1⟩)",
        ],
        list: [
          "The notation 0.j₁j₂…jₙ means the binary fraction j₁/2 + j₂/4 + … + jₙ/2^n. It is j divided by N.",
          "The first factor depends only on the least significant bit. The last factor depends on all the bits. The factors are in reverse order compared with the input, and this is the source of the final swaps.",
          "There is no entanglement in the output of a basis-state input. Every qubit is its own little state, and each is prepared by a short sequence of gates.",
        ],
      },
      {
        h: "One qubit at a time",
        p: [
          "Take the first qubit, holding j₁. A Hadamard gate turns |0⟩ into an equal superposition with a plus sign and |1⟩ into an equal superposition with a minus sign. That minus sign is a phase of e^(2πi·0.j₁), because 0.j₁ is 1/2 when j₁ is 1, and e^(πi) is −1. So a single Hadamard produces the factor (|0⟩ + e^(2πi·0.j₁)|1⟩)/√2.",
          "To bring in the next bit, j₂, we need an extra phase of e^(2πi·j₂/4), which is a quarter turn when j₂ is 1 and nothing when j₂ is 0. A controlled phase gate does that: it multiplies the state by the phase only when its control qubit (holding j₂) is 1. This gate is called R₂. The next bit, j₃, needs an eighth of a turn, which is R₃, and so on. The gate R_k adds a phase of 2π/2^k on the state where both qubits are 1.",
        ],
        table: "rotations",
      },
      {
        h: "Worked example on three qubits",
        p: ["Label the qubits 1, 2 and 3 from the most significant. The circuit is, in order:"],
        list: [
          "Hadamard on qubit 1. Controlled R₂ with control qubit 2 and target qubit 1. Controlled R₃ with control qubit 3 and target qubit 1. Qubit 1 now holds the factor with the phase 0.j₁j₂j₃.",
          "Hadamard on qubit 2. Controlled R₂ with control qubit 3 and target qubit 2. Qubit 2 now holds the factor with phase 0.j₂j₃.",
          "Hadamard on qubit 3. Qubit 3 now holds the factor with phase 0.j₃.",
          "Swap qubit 1 with qubit 3. Qubit 2 stays where it is. The factors are now in the order the definition requires.",
        ],
      },
      {
        h: "Why the swaps are needed",
        p: [
          "After the Hadamards and rotations, the qubit that holds j₁ has become the qubit that carries the longest binary fraction, which is the last factor of the product above. The output is therefore a reversed copy of what the definition asks for. A row of ⌊n/2⌋ swaps puts it right. Some algorithms leave the swaps out and read the register in reverse order, which is fine when the next step is a measurement and the bit order can be fixed in classical processing. Phase estimation is one case where the order matters, so the lab keeps the swaps.",
          "When you press Next in the lab, the last step is named Reverse qubit order. Look at the table before and after: the sizes do not change, only the order of the qubit labels does.",
        ],
      },
      {
        h: "The inverse circuit",
        p: [
          "To undo the transform, run the same gates in the opposite order with every rotation angle negated. The swaps come first, then for each qubit from the last to the first, the controlled rotations with negative angles, and then the Hadamard. The lab’s phase-estimation tab uses this circuit, and its tests confirm that applying the forward circuit and then the inverse returns the original state to numerical precision.",
        ],
      },
      {
        h: "Counting the gates",
        p: [
          "Qubit 1 needs one Hadamard and n − 1 rotations, qubit 2 needs one Hadamard and n − 2, and so on. In total there are n Hadamards and n(n − 1)/2 controlled phases, plus ⌊n/2⌋ swaps. That is a number of gates that grows like n², where n is the number of qubits, which is the logarithm of the vector length N. The cost guide compares this with the classical fast Fourier transform.",
        ],
        callout: "The circuit is short because the Fourier output factorises into n single-qubit states. That structure, not any trick of simulation, is what makes the QFT cheap.",
      },
    ],
    tryIt: [
      { label: "Lab: step through the circuit for n = 3, one qubit per step", href: "/qft-phase-estimation-lab" },
      { label: "Circuit Builder example: Quantum Fourier Transform", href: "/circuit-builder/examples#quantum-fourier-transform" },
      { label: "Lesson: Qiskit quantum Fourier transform", href: "/learn/qiskit-quantum-fourier-transform" },
    ],
    faq: [
      { q: "Why does the circuit need controlled phase gates?", a: "Each output qubit must carry a phase that depends on several input bits at once. A controlled phase gate lets one qubit’s value change the phase of another." },
      { q: "Can the swaps be skipped?", a: "Yes, if you read the output register in reverse order afterwards. Algorithms that feed the result into another quantum step usually need them." },
      { q: "Is the order of the rotations important?", a: "The controlled phase gates all commute with one another, so the order within one qubit’s ladder does not matter. The Hadamards must come in the order shown." },
    ],
    related: ["what-is-the-quantum-fourier-transform", "approximate-qft-and-gate-counts", "run-qft-and-phase-estimation-in-code"],
  },
  {
    slug: "qft-versus-the-classical-fft",
    title: "The QFT versus the classical FFT: what the speed-up really is",
    summary: "n squared gates on n qubits sounds exponentially cheaper than the n times 2^n steps of the fast Fourier transform. The gap is real, but only if you can load the input and live with reading a single sample.",
    minutes: 8,
    sections: [
      {
        h: "The classical side",
        p: [
          "A naive Fourier transform of N numbers takes about N² multiplications, since each of the N outputs is a sum of N terms. The fast Fourier transform, published in its modern form by Cooley and Tukey in 1965, reduces this to about N log N by splitting the sum recursively into even and odd parts. It is one of the most heavily used algorithms in computing, and for the sizes people use in practice it is extremely fast.",
          "With N = 2^n, the classical cost is about n·2^n arithmetic operations. For n = 30, which means about a billion numbers, that is around thirty billion operations. The count grows a little faster than the vector length itself.",
        ],
      },
      {
        h: "The quantum side",
        p: [
          "The QFT circuit on n qubits uses n(n − 1)/2 controlled phases, n Hadamards and ⌊n/2⌋ swaps, as the previous guide counted. For n = 30 that is 435 + 30 + 15 = 480 gates. The table below puts the exact gate counts next to the classical count. The gap grows without limit, since n² against n·2^n is polynomial against exponential in n.",
        ],
        table: "cost",
      },
      {
        h: "The catch, part one: getting data in",
        p: [
          "The classical FFT starts from a list of N numbers that already sits in memory. The QFT starts from a quantum state whose amplitudes are those numbers. Preparing a general state with N arbitrary amplitudes takes, in the worst case, a number of operations that grows with N, which cancels the advantage before the transform even starts. The QFT only pays off when the input state can be prepared cheaply, for example because it comes out of an earlier quantum step. In Shor’s algorithm, the input is a periodic state produced by modular exponentiation on a superposition, which is cheap relative to N.",
        ],
      },
      {
        h: "The catch, part two: getting data out",
        p: [
          "At the end of the classical FFT, you hold all N output numbers. At the end of the QFT, you hold a quantum state with N amplitudes, and a measurement gives you one n-bit outcome drawn with probability equal to the squared size of the amplitude. You cannot copy the state to read the amplitudes one by one. To estimate all N amplitudes to a fixed accuracy you would need a number of runs that grows with N.",
          "So the QFT is not a drop-in replacement for the FFT. It is a way to make a peak appear at a location that you then read with one or a few measurements. The algorithms that use it are designed so that this is enough: the position of the peak is the answer.",
        ],
      },
      {
        h: "When is it useful?",
        list: [
          "When the input state has hidden structure, such as a period, that the transform will concentrate into a few outputs.",
          "When the input is prepared by a quantum process rather than stored as data.",
          "When the answer you want is a property, such as the period or a phase, that a peak reveals in one measurement.",
        ],
        p: [
          "The two main users are period finding, covered in a separate guide, and phase estimation. Both take advantage of the same fact: a state with a hidden regularity is cheap to make, and the QFT turns the regularity into a readable number.",
        ],
        callout: "Compare like with like. The QFT’s gate count is for a transform you cannot read out in full. The FFT’s operation count is for a transform you can.",
      },
      {
        h: "A fair way to say it",
        p: [
          "It is accurate to say that the QFT circuit is exponentially smaller than the best known classical circuit for the same linear map on the same N amplitudes. It is not accurate to say that quantum computers compute Fourier transforms exponentially faster, without adding that the input and output conditions above are part of the claim. The honest summary is that the QFT is a subroutine whose advantage is real inside algorithms that are built to use it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Gate counts tab: move the qubit slider to 40 and compare", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
    ],
    faq: [
      { q: "Does the QFT make Fourier analysis of my data faster?", a: "Not for ordinary data. Loading N numbers into amplitudes costs about N operations and reading them back needs many repeated runs." },
      { q: "Where does the exponential gap come from?", a: "From the circuit: n² gates acting on 2^n amplitudes at once. The register is exponentially large in the number of qubits, while the gate count is not." },
      { q: "Is the classical FFT optimal?", a: "It is the best widely used algorithm, at about N log N. A matching lower bound for general inputs is not something I can cite here." },
    ],
    related: ["what-is-the-quantum-fourier-transform", "approximate-qft-and-gate-counts", "period-finding-and-continued-fractions"],
  },
  {
    slug: "quantum-phase-estimation-explained",
    title: "Quantum phase estimation explained",
    summary: "Given a unitary U and one of its eigenvectors, phase estimation reads out the eigenvalue as a binary number. This guide builds the circuit, shows why it works and what happens when the phase does not fit the grid.",
    minutes: 10,
    sections: [
      {
        h: "The problem",
        p: [
          "A unitary operation U multiplies certain special states, its eigenvectors, by a pure phase. If |ψ⟩ is an eigenvector, then U|ψ⟩ = e^(2πiφ)|ψ⟩ for some φ between 0 and 1, which we measure in full turns. The task is to find φ. This is the basic measurement behind the algorithms that find eigenvalues, the quantum simulation of molecules, and the order finding at the centre of Shor’s algorithm.",
          "You are allowed to apply U, and controlled versions of U, to the eigenvector as many times as you like. You are not allowed to read the phase directly, because a global phase on a state cannot be measured. The trick is to use the control qubit’s phase, which can be measured by interference.",
        ],
      },
      {
        h: "The circuit",
        list: [
          "Prepare t counting qubits in |0…0⟩ and the target register in the eigenvector |ψ⟩.",
          "Apply a Hadamard to every counting qubit. The counting register is now an equal superposition of all N = 2^t numbers k.",
          "For the counting qubit j, apply a controlled U raised to the power 2^j. The first counting qubit, the most significant one, controls U^(2^(t−1)); the last controls U^1.",
          "Apply the inverse quantum Fourier transform to the counting register.",
          "Measure the counting register. The result m, divided by N, is the estimate of φ.",
        ],
        p: [
          "In the lab the target qubit is the state |1⟩ of U = diag(1, e^(2πiφ)). Because it is an exact eigenvector, it is never changed by the controlled gates, so the simulator leaves it out and applies the kicked-back phase directly to the counting qubit. This is exact, not an approximation, and the tests compare it with the closed-form probabilities.",
        ],
      },
      {
        h: "Why it works: phase kickback",
        p: [
          "A controlled-U with the target in an eigenvector does not change the target. It multiplies the control qubit’s |1⟩ branch by e^(2πiφ). The effect lands on the control, which is why the effect is called phase kickback. With U^(2^j), the phase on that qubit is 2^j·φ turns.",
          "After the Hadamards and all the controlled powers, the counting register holds a state in which every k from 0 to N − 1 has the same size of amplitude and a phase of k·φ turns:",
        ],
        formula: ["(1/√N)  Σ over k  of  e^(2πi·φ·k) |k⟩"],
      },
      {
        h: "Reading the phase with the inverse QFT",
        p: [
          "Compare that state with the output of the QFT on a basis state |m⟩, which is (1/√N) Σ e^(2πi·m·k/N)|k⟩. If φ equals m/N exactly, the two states are identical. So the inverse QFT sends the counting register to |m⟩, and the measurement returns m with certainty. The inverse QFT is therefore a decoder for a phase pattern. The earlier guide on the transform showed that a basis state is encoded as a winding speed, and here we are decoding the winding speed.",
          "Try it in the lab with Snap φ to a t-bit fraction. The chance of the best outcome becomes 100 percent, and the simulated and closed-form probabilities agree to better than 1e-9.",
        ],
      },
      {
        h: "When the phase does not fit the grid",
        p: [
          "If φ is not a multiple of 1/N, the register state is not any single basis state’s Fourier image. It is a mix, and measurement returns one of several outcomes. The probability of outcome m depends on the gap δ = φ − m/N between the true phase and the grid point:",
        ],
        formula: ["P(m)  =  ( sin(π·N·δ) / ( N · sin(π·δ) ) )²"],
        table: "qpegrid",
      },
      {
        h: "What you are guaranteed",
        list: [
          "The most likely outcome is always one of the two grid points next to φ, and its chance is at least 4/π², about 40.5 percent.",
          "The chance that the outcome is within one grid step of φ is at least 8/π², about 81.1 percent.",
          "Adding counting qubits shrinks the grid and, together with a few extra qubits, pushes the success chance as close to 1 as you like. The next guide gives the rule.",
        ],
        p: [
          "These two bounds are textbook results. In the lab you can slide φ over its whole range and watch the readings stay above them. The test suite behind the lab does the same for many phases and every size of counting register from 1 to 8 qubits.",
        ],
      },
      {
        h: "What if the input is not an eigenvector?",
        p: [
          "Any state can be written as a sum of eigenvectors of U. Run the circuit on such a sum, and the register returns one eigenphase, picked with probability equal to the squared weight of that eigenvector in the input. That is the Two eigenvectors option in the lab: the bar chart is a weighted mix of two single-phase patterns. The practical consequence is that to find a particular eigenvalue you need an input with a good overlap with its eigenvector, and finding such an input is its own hard problem in applications such as chemistry.",
        ],
        callout: "Phase estimation reads one eigenvalue of U per run. Which one you get is random, with chances set by the overlap of your input with each eigenvector.",
      },
    ],
    tryIt: [
      { label: "Lab, Phase estimation tab: change φ and watch the peak", href: "/qft-phase-estimation-lab" },
      { label: "Algorithm page: Quantum Phase Estimation", href: "/algorithms/quantum-phase-estimation" },
      { label: "Lesson: Quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    ],
    faq: [
      { q: "Who invented phase estimation?", a: "Alexei Kitaev described the measurement in 1995, and the version with a counting register and an inverse QFT is usually credited to the 1998 paper by Cleve, Ekert, Macchiavello and Mosca. Check the original sources for exact credit." },
      { q: "Why is the target register unchanged?", a: "Because it is an eigenvector. The gate multiplies it by a phase, and that phase is moved to the control by the way a controlled operation is defined." },
      { q: "Does the algorithm need to know φ?", a: "No. It outputs an estimate of φ. It needs only the ability to apply controlled powers of U to an input with overlap on the eigenvector." },
    ],
    related: ["how-many-counting-qubits-for-phase-estimation", "period-finding-and-continued-fractions", "what-is-the-quantum-fourier-transform"],
  },
  {
    slug: "how-many-counting-qubits-for-phase-estimation",
    title: "How many counting qubits does phase estimation need?",
    summary: "Accuracy of n bits with failure chance ε costs about n plus a few extra qubits, but the real price is the number of times U must be applied: it doubles with every extra counting qubit.",
    minutes: 8,
    sections: [
      {
        h: "Two knobs: accuracy and confidence",
        p: [
          "With t counting qubits, the grid of possible answers has spacing 1/2^t turns. Doubling the grid resolution costs one qubit. But because the true phase generally falls between grid points, the reading is random, and a tighter promise about how often the reading is good costs more qubits again.",
          "The standard counting rule has two inputs. You choose n, the number of bits of φ you want correct, and ε, the largest chance of failing that you accept. Then the number of counting qubits that is enough is:",
        ],
        formula: ["t  =  n + ⌈ log₂( 2 + 1/(2ε) ) ⌉"],
      },
      {
        h: "Reading the rule",
        p: [
          "The first term is the obvious one: n bits of answer need n counting qubits. The second term is the safety margin and depends only on ε, not on n. A failure chance of 25 percent needs 2 extra qubits, 10 percent needs 3, and 1 percent needs 6. The table below lists the values. Note that the rule is sufficient, not exact. For a particular phase a smaller register may do as well, and the lab’s Within one step number lets you test that on your own φ.",
        ],
        table: "qpequbits",
      },
      {
        h: "The real cost: applications of U",
        p: [
          "Counting qubit j controls U^(2^j). If you build U^(2^j) by applying U that many times, the total number of applications of U across the whole circuit is 1 + 2 + 4 + … + 2^(t−1) = 2^t − 1. So each extra counting qubit doubles the cost, and this exponential factor is the price of a precision that improves like 1/2^t.",
          "This is a feature, not a flaw, because the precision gain is also exponential in t. Estimating a phase to precision 1/N takes about N applications of U. A classical sampling approach that averages repeated noisy measurements improves with the square root of the number of samples, so its cost to reach precision 1/N grows roughly like N². Phase estimation’s linear scaling in 1/precision is often called Heisenberg-type scaling, and it is why the method is attractive for simulation.",
          "In some problems U^(2^j) can be built directly with fewer gates than 2^j repetitions of U. Modular exponentiation in Shor’s algorithm is such a case: repeated squaring gives U^(2^j) at the cost of one modular multiplication. The lab counts nothing here; it simulates exact, ideal gates.",
        ],
      },
      {
        h: "A worked choice",
        p: [
          "Suppose you want 8 bits of φ and can accept a 10 percent chance of a bad reading. The rule gives t = 8 + ⌈log₂(2 + 5)⌉ = 8 + 3 = 11 counting qubits. The deepest controlled gate is U raised to 2^10 = 1,024, and the total number of U applications, if built by repetition, is 2,047.",
          "Now suppose you accept a 1 percent failure chance instead: t = 8 + ⌈log₂(2 + 50)⌉ = 8 + 6 = 14. Three more qubits mean a factor of eight in the cost, for a modest gain in confidence. Slide the two controls in the lab to see this trade-off. The lab does not simulate more than 8 counting qubits, because the full state has to fit in the browser; the rule itself is plain arithmetic and works for any size.",
        ],
      },
      {
        h: "Variants that save qubits",
        p: [
          "One well-known variant uses a single counting qubit, measured and reused, with classical feedback that adjusts later rotations. It reads the phase one bit at a time and needs fewer qubits at the cost of more sequential steps. Several such iterative and semi-classical schemes exist, under different names in different papers, so check the specific source when you need one. The accuracy–cost relationship above still applies: more bits need deeper powers of U.",
        ],
        callout: "The qubit count is small. The depth is what grows: each extra bit of precision doubles the length of the longest controlled power of U.",
      },
      {
        h: "On real devices",
        p: [
          "Long controlled powers of U mean deep circuits. Without error correction, noise accumulates over the circuit and wipes out the phase information, which is why phase estimation at useful precision is generally associated with fault-tolerant machines rather than today’s devices. The Noise Lab on this site shows how errors flatten the kind of interference patterns that phase estimation relies on.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Phase estimation tab: How many counting qubits? calculator", href: "/qft-phase-estimation-lab" },
      { label: "Quantum Noise Lab: see how errors flatten interference", href: "/quantum-noise-lab" },
    ],
    faq: [
      { q: "Why does failure chance cost qubits?", a: "Because φ rarely sits exactly on the grid. Extra qubits make the grid finer than the accuracy you want, so the correct n bits are read with high probability even when the last bits are noisy." },
      { q: "Is t = n + something always enough?", a: "The textbook rule says it is enough for the stated accuracy and failure chance. It may be more than you need for a particular phase." },
      { q: "Can I get the precision without the deep circuits?", a: "Not by this method. The 1/N precision is paid for by running a power of U that is about N long, whether in one deep circuit or across several steps." },
    ],
    related: ["quantum-phase-estimation-explained", "period-finding-and-continued-fractions", "approximate-qft-and-gate-counts"],
  },
  {
    slug: "period-finding-and-continued-fractions",
    title: "Period finding: from a QFT peak to the period",
    summary: "After the QFT, a measurement lands close to a multiple of N/r. Continued fractions turn that reading into the period r. This is the classical post-processing in Shor’s algorithm, shown with exact numbers.",
    minutes: 10,
    sections: [
      {
        h: "The setting",
        p: [
          "Shor’s algorithm for factoring reduces the problem to finding the period r of the function f(x) = a^x mod M, for some number a with no factor in common with M. A register of qubits holds a superposition of the inputs x, and a second register holds f(x). Measuring the second register leaves the first in an equal superposition of the x values that give the same f(x). Since f repeats every r steps, those x values are a, a + r, a + 2r, and so on, a periodic state with an unknown offset.",
          "The lab’s Period finding tab starts at exactly this state. You choose the register size, the period r and the offset, and the page computes the exact output distribution of the QFT.",
        ],
      },
      {
        h: "When r divides N",
        p: [
          "Take N = 2^t. If r divides N, as it does for r = 2, 4 or 8, the output has exactly r peaks at the multiples k·N/r, each with chance 1/r. All other outputs have chance exactly zero. A measurement gives m = k·N/r for a random k from 0 to r − 1, so m/N = k/r. Reduce the fraction k/r to lowest terms. If k and r share no factor, the reduced denominator is r, and the period is found.",
          "The probability that k is coprime to r is φ(r)/r, where φ is Euler’s totient, the count of numbers below r that share no factor with it. For r = 8 that is 4/8 = 50 percent. The table lists the exact chances the lab computes for several values of r on a 6-qubit register, next to φ(r)/r for the cases where r divides 64.",
        ],
        table: "period",
      },
      {
        h: "When r does not divide N",
        p: [
          "In real factoring runs r is not a power of two, so N/r is not a whole number and the peaks are blurred. The QFT output puts most of its probability on the integers closest to k·N/r, but spread across two neighbours. The reading m satisfies |m/N − k/r| ≤ 1/(2N) with a good probability, which the lab reports as the mass on the nearest integer to each multiple.",
          "Shor’s analysis chooses N between M² and 2M², where M is the number being factored. Then 1/(2N) is less than 1/(2r²), because r is smaller than M. That inequality is the condition under which the fraction k/r is guaranteed to appear among the continued-fraction approximations of m/N, by a classical theorem of Legendre.",
        ],
      },
      {
        h: "Continued fractions in practice",
        p: [
          "A continued fraction writes a number as an integer plus 1 over an integer plus 1 over …, and the successive truncations, called convergents, are the best rational approximations with growing denominators. The lab computes them with the Euclidean algorithm. Take N = 256 and the reading m = 171. The ratio 171/256 is about 0.668, and its convergents are 0/1, 1/1, 2/3 and 171/256. With a denominator bound of 15, the last convergent allowed is 2/3, so the algorithm proposes r = 3. That is what a period-3 state on 8 qubits produces: the peak for k = 2 sits at 2·256/3 = 170.67, and 171 is the nearest integer.",
          "The bound matters. Without a limit on the denominator you would always accept m/N itself, whose denominator is a power of two. The bound, chosen from what you know about r, picks the convergent that is plausible. In the lab, use the Largest allowed denominator slider to see that a bound lower than r makes recovery fail.",
        ],
      },
      {
        h: "When a run gives only part of the answer",
        list: [
          "If k and r share a factor, the reduced fraction has a smaller denominator that divides r. The lab labels these readings a divisor. They are not wrong, only incomplete.",
          "If m = 0, nothing is learned. The lab labels it nothing.",
          "A reading can also land on a neighbour that gives the wrong fraction. The lab labels it wrong, and in Shor’s algorithm the candidate period is checked by computing a^r mod M.",
        ],
        p: [
          "In practice, one run is often not enough. Collecting denominators from several runs and taking their least common multiple recovers r from partial readings, because each denominator divides r and different runs tend to miss different factors. The probability of a full-period reading per run is the number the lab prints, which is exactly the sum of the outputs that decode to r.",
        ],
        callout: "The quantum step finds a number close to k/r times N. The rest is ordinary arithmetic on a classical computer.",
      },
      {
        h: "Where this sits in Shor’s algorithm",
        p: [
          "After the period r is found, factors of M come from greatest common divisors of a^(r/2) ± 1 with M, provided r is even and a^(r/2) is not −1 mod M. The Shor’s Algorithm Lab on this site walks through that chain on small numbers. This guide has covered only the Fourier part.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab, Period finding tab: measure and decode, then raise the denominator bound", href: "/qft-phase-estimation-lab" },
      { label: "Shor’s Algorithm Lab: the full factoring chain", href: "/shors-algorithm-lab" },
      { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" },
      { label: "People: Peter Shor", href: "/people/peter-shor" },
    ],
    faq: [
      { q: "Why continued fractions and not just rounding?", a: "Rounding m/N gives a fraction with denominator N. Continued fractions find the simplest nearby fraction, which has the small denominator r we want." },
      { q: "What is the chance of success per run?", a: "When r divides N it is φ(r)/r. In other cases the lab sums the exact probabilities of every outcome that decodes to r." },
      { q: "Does the offset affect the answer?", a: "It changes the phases of the peaks but not their positions, so the period can be read without knowing the offset." },
    ],
    related: ["quantum-phase-estimation-explained", "what-is-the-quantum-fourier-transform", "how-many-counting-qubits-for-phase-estimation"],
  },
  {
    slug: "approximate-qft-and-gate-counts",
    title: "The approximate QFT: how many rotations can you drop?",
    summary: "The smallest controlled rotations in the QFT turn the phase by tiny angles. Dropping them cuts the gate count a lot and costs little accuracy. This guide shows the counts and a measured fidelity table.",
    minutes: 8,
    sections: [
      {
        h: "Where the gates are",
        p: [
          "The exact QFT on n qubits uses n(n − 1)/2 controlled phase rotations. Most of them are the long-range ones: qubit 1 is rotated by controls from every other qubit, so it receives the rotations R₂ up to R_n. The rotation R_k turns the phase by 2π/2^k, so the last rotation on a large register turns it by a very small angle.",
          "That is a problem in practice for two reasons. The long-range gates link qubits that may be far apart on a chip, which is costly. And on a fault-tolerant machine, a rotation by a very small angle must be built from a limited gate set, which takes many gates for each rotation. Dropping the tiniest rotations is therefore attractive.",
        ],
      },
      {
        h: "The approximation",
        p: [
          "The approximate QFT keeps the Hadamards and the swaps but only the controlled rotations R_k with k at most some cutoff m. This idea is credited to Coppersmith in a 1994 report on quantum factoring. The number of controlled phases kept, for 2 ≤ m ≤ n, is m(m − 1)/2 + (n − m)(m − 1). For n = 8 and m = 3 that is 3 + 10 = 13, against 28 for the full circuit.",
          "The cutoff trades gates against accuracy. The accuracy is measured by fidelity: the squared overlap between the state the approximate circuit produces and the state the exact circuit produces, which is 100 percent when they are identical.",
        ],
        table: "aqft",
      },
      {
        h: "Reading the fidelity table",
        p: [
          "The table is a measurement from this page’s own simulation. For each cutoff it averages the fidelity over six random input states on eight qubits. Random states are a hard, generic test: they have no structure for the transform to concentrate, so every rotation matters somewhere.",
          "Three things stand out. First, a cutoff of R₂ alone, which keeps only the nearest-neighbour rotations, gives a low fidelity: the approximate circuit is far from the true transform on generic states. Second, the fidelity rises quickly as m grows, and by the middle values it is already close to 100 percent. Third, the full cutoff R₈ gives exactly 100 percent, as it must, because nothing has been dropped. The test suite behind the lab checks that average fidelity never falls as the cutoff rises, across the cutoffs it tries.",
          "This is a sample, not a bound. A different set of input states gives different numbers, and structured inputs such as periodic states may behave better or worse. The literature reports that a cutoff growing slowly with n is enough for the accuracy that factoring needs, but I have not rederived that here, so treat the claim as one to check against the source.",
        ],
      },
      {
        h: "The full count against the cost of the classical FFT",
        p: [
          "Even the exact circuit is small. For 64 qubits it has 2,016 controlled phases. The approximation matters for hardware, where each long-range two-qubit gate is expensive and error-prone, rather than for asymptotics. The table below repeats the exact counts for comparison.",
        ],
        table: "cost",
      },
      {
        h: "Using the slider",
        p: [
          "In the Gate counts tab, choose a number of qubits and a cutoff. The page shows the gates kept and the average fidelity, with the smallest rotation angle in degrees. For n = 10 you will see the fidelity climb more slowly than for n = 6 at the same cutoff, as longer registers have more rotations that matter. A cutoff that grows with n tracks the accuracy better than a fixed one.",
        ],
        callout: "Dropping rotations is a trade you can measure. Here the numbers come from a simulation of random states, so use them as an illustration and not as a guarantee for your circuit.",
      },
    ],
    tryIt: [
      { label: "Lab, Gate counts tab: Approximate QFT sliders", href: "/qft-phase-estimation-lab" },
      { label: "Circuit Builder example: Quantum Fourier Transform", href: "/circuit-builder/examples#quantum-fourier-transform" },
    ],
    faq: [
      { q: "Who proposed the approximate QFT?", a: "It is credited to Don Coppersmith in a 1994 IBM report. Check the original for details." },
      { q: "Does dropping rotations change the algorithm’s answer?", a: "It changes the output state slightly. Whether the final answer is still found with high probability depends on the application." },
      { q: "Is the fidelity in the table a guarantee?", a: "No. It is an average over six random states from this page’s simulation." },
    ],
    related: ["building-the-qft-circuit-step-by-step", "qft-versus-the-classical-fft", "how-many-counting-qubits-for-phase-estimation"],
  },
  {
    slug: "run-qft-and-phase-estimation-in-code",
    title: "Run the QFT and phase estimation in code",
    summary: "A short NumPy script that reproduces the lab’s numbers, a Qiskit outline for a real circuit, and the bit-order mistakes that make results look wrong.",
    minutes: 8,
    sections: [
      {
        h: "Start with NumPy: the matrix and the formula",
        p: [
          "The cleanest check of the lab is a few lines of NumPy. The first function builds the QFT matrix straight from the definition. The second computes the phase-estimation outcome probabilities from the sum of phases that the controlled powers produce, and applies the inverse transform’s decoding by direct summation.",
        ],
        code: `import numpy as np

def qft_matrix(n):
    N = 2 ** n
    j, k = np.meshgrid(np.arange(N), np.arange(N))
    return np.exp(2j * np.pi * j * k / N) / np.sqrt(N)

def qpe_probs(t, phi):
    N = 2 ** t
    m = np.arange(N)
    k = np.arange(N)
    amps = np.exp(2j * np.pi * np.outer(m / N - phi, k)).sum(axis=1) / N
    return np.abs(amps) ** 2

F = qft_matrix(3)
print("unitary:", np.allclose(F.conj().T @ F, np.eye(8)))
print("F|0> is uniform:", np.allclose(F[:, 0], 1 / np.sqrt(8)))

p = qpe_probs(5, 0.34)
best = int(p.argmax())
print("best outcome:", format(best, "05b"), best / 32, "chance", round(float(p[best]), 4))
print("sum of chances:", round(float(p.sum()), 6))
print("chance within one step:", round(float(p[10] + p[11]), 4))`,
        callout: "This script was run before publishing. Output: unitary True; F|0> uniform True; best outcome 01011 = 0.34375 with chance 0.9536; chances sum to 1.0; chance within one step 0.9713. The lab shows the same 95.4 percent and 97.1 percent for t = 5 and φ = 0.34.",
      },
      {
        h: "What the script shows",
        list: [
          "The matrix is unitary, so it is a legal quantum operation, and its first column is the equal superposition, which is the QFT of |0⟩.",
          "For a phase of 0.34 turns with five counting qubits, the grid has spacing 1/32 = 0.03125. The nearest grid point is 11/32 = 0.34375, and the best reading lands there about 95 percent of the time. Neighbours 10/32 and 11/32 together carry about 97 percent.",
          "The probabilities add to 1, a cheap sanity check that catches many indexing mistakes.",
        ],
        p: [
          "Matching the lab to a script written separately is a useful habit. The lab’s own tests compare its gate-level circuit with the closed form for every register size from 1 to 8 qubits, and the numbers above agree with the lab’s output to four decimal places.",
        ],
      },
      {
        h: "A Qiskit outline",
        p: [
          "The outline below builds a phase estimation circuit for a phase gate with eigenphase 0.34, using five counting qubits. It has not been run for this page, so treat it as a starting point. Class names and helper functions in Qiskit change between versions: check the current documentation for how the QFT and the controlled phase gates are exposed in your installed release.",
        ],
        code: `# Not run. Check class names against your installed Qiskit version.
from math import pi
from qiskit import QuantumCircuit
from qiskit.circuit.library import QFT

t, phi = 5, 0.34
qc = QuantumCircuit(t + 1, t)
qc.x(t)                               # target in the eigenstate |1> of the phase gate
for q in range(t):
    qc.h(q)
for q in range(t):
    # Qiskit qubit 0 is the least significant, so qubit q controls U^(2^q)
    qc.cp(2 * pi * phi * (2 ** q), q, t)
qc.append(QFT(t, inverse=True, do_swaps=True).to_gate(), range(t))
qc.measure(range(t), range(t))`,
      },
      {
        h: "Bit order: the usual source of wrong answers",
        p: [
          "This lab and most textbooks put the most significant bit first. Qiskit does the opposite: qubit 0 is the least significant bit, and printed bit strings are read with qubit 0 on the right. That is why the outline above lets counting qubit q control U^(2^q), where the lab’s first qubit controls the largest power. If you build a circuit with the wrong convention, the controlled powers are attached to the wrong qubits, and the result is a distribution that looks scrambled rather than peaked.",
        ],
        list: [
          "If the peak is in the wrong place, suspect the bit order first, then the swaps.",
          "If the register reads as the bit-reversed number, you left the swaps out or used a QFT with swaps turned off.",
          "If the result is flat when you expected a peak, the eigenstate is wrong: check that the target qubit really is in an eigenstate of your gate.",
          "Compare the simulated counts with the closed-form probabilities from the NumPy script before trusting a new circuit.",
        ],
      },
      {
        h: "Reading the counts",
        p: [
          "The output of a run is a set of bit strings with counts. Convert the most common string to an integer m (checking the bit order) and divide by 2^t to get the estimate of φ. With few shots the counts of rarer outcomes are noisy, so compare the shape with the closed form rather than every number. On a noisy device the peak is lower and the neighbouring outcomes are higher, which the Noise Lab shows for simpler circuits.",
        ],
        callout: "A phase estimation circuit is easy to get almost right. Check it against a closed form before reading anything into the result.",
      },
    ],
    tryIt: [
      { label: "Lab: compare your counts with the Phase estimation tab", href: "/qft-phase-estimation-lab" },
      { label: "Lesson: Qiskit quantum Fourier transform", href: "/learn/qiskit-quantum-fourier-transform" },
      { label: "Lesson: Quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    ],
    faq: [
      { q: "Why compare with NumPy?", a: "Because NumPy gives the exact distribution in a few lines, so any difference with your circuit’s counts points to a mistake, not to randomness." },
      { q: "Does the Qiskit code run as shown?", a: "It was not run for this page. Library details change between versions, so check the documentation of your installed release." },
      { q: "Why does Qiskit print bit strings backwards?", a: "Qiskit labels qubit 0 as the least significant bit and writes it on the right of the string." },
    ],
    related: ["quantum-phase-estimation-explained", "building-the-qft-circuit-step-by-step", "how-many-counting-qubits-for-phase-estimation"],
  },
];
