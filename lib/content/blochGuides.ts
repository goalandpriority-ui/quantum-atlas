export const BLOCH_REVIEWED = "December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "named" | "gates" | "ry" | "basis" | "order" | "puzzles";
};

export type BlochGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "F. Bloch, “Nuclear induction” (1946)", note: "The sphere is named after Felix Bloch, who used the picture for spin in magnetic fields." },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, section 1.2 and chapter 4", note: "The standard textbook treatment of the Bloch sphere and single-qubit gates." },
  { label: "C. Dawson and M. Nielsen, “The Solovay–Kitaev algorithm” (2005)", note: "A readable account of how short gate sequences approximate any rotation." },
  { label: "Dictionary: Bloch sphere", note: "A short definition on this site.", href: "/dictionary/bloch-sphere" },
];

export const guides: BlochGuide[] = [
  {
    slug: "what-is-the-bloch-sphere",
    title: "What is the Bloch sphere? A map of every single-qubit state",
    summary: "One qubit state is one point on a sphere. Here is why that works, and what the two angles mean.",
    minutes: 8,
    sections: [
      {
        h: "From two complex numbers to one point",
        p: [
          "A qubit state is a|0⟩ + b|1⟩, where a and b are complex numbers with |a|² + |b|² = 1. That looks like four real numbers, but two things remove most of the freedom. The probabilities must add to 1, which removes one. And a global phase, multiplying both a and b by the same unit complex number, changes nothing you can ever measure, which removes another. Two real numbers remain, and two numbers are exactly what you need to name a point on a sphere.",
          "The standard choice is to write the state with two angles: |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩. The angle θ runs from 0 to 180 degrees and says how far the state is from the north pole. The angle φ runs from 0 to 360 degrees and says how far around the equator it points.",
        ],
        formula: ["|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)·sin(θ/2)|1⟩", "x = sin θ cos φ,  y = sin θ sin φ,  z = cos θ"],
      },
      {
        h: "Why half angles?",
        p: [
          "The states |0⟩ and |1⟩ are completely distinguishable, which in the mathematics means they are at right angles (orthogonal). On the sphere they sit at opposite poles, 180 degrees apart. So angles on the sphere are double the angles between the state vectors. That is where the θ/2 comes from. It is the same reason a full turn on the sphere (360 degrees) brings a state back to itself, while the matrices of the rotation gates need a 720-degree turn to return to exactly the same numbers.",
        ],
      },
      {
        h: "The six named states",
        p: ["Six points sit on the three coordinate axes. They appear in almost every textbook, and they are the ones the lab’s Set state tab offers as buttons."],
        table: "named",
      },
      {
        h: "What the picture leaves out",
        list: [
          "The global phase. Two states that differ only by a global phase are the same point.",
          "Anything about more than one qubit. A pair of qubits needs more than two spheres, as the guide on mixed and entangled states explains.",
          "Noise. A real, noisy qubit does not sit on the surface but inside the ball.",
        ],
      },
      {
        h: "Try it",
        p: ["Open the lab, go to Set state, and drag θ from 0 to 180 while φ is 0. The vector slides from |0⟩ through |+⟩ to |1⟩. Now set θ to 90 and drag φ: the vector circles the equator through |+⟩, |+i⟩, |−⟩ and |−i⟩. Watch the amplitudes under the sphere change as you go."],
      },
    ],
    tryIt: [{ label: "Open the Bloch Sphere Lab", href: "/bloch-sphere" }, { label: "Lesson: what is a qubit", href: "/learn/what-is-a-qubit" }, { label: "Lesson: the math of a qubit", href: "/learn/the-math-of-a-qubit" }],
    faq: [
      { q: "Is the Bloch sphere a real sphere in space?", a: "No. It is a map of state space. Moving a point on it does not mean anything moves in physical space, although for a spin in a magnetic field the picture does match the direction of the spin." },
      { q: "Why does φ not matter at the poles?", a: "At |0⟩ and |1⟩ the amplitude of the other state is zero, so its phase has nothing to attach to." },
    ],
    related: ["reading-the-bloch-sphere", "single-qubit-gates-as-rotations"],
  },
  {
    slug: "reading-the-bloch-sphere",
    title: "Reading a Bloch sphere: probability, phase and the three axes",
    summary: "Height tells you the measurement odds in the standard basis. Longitude tells you the phase. How to read both at a glance.",
    minutes: 7,
    sections: [
      {
        h: "Height is probability",
        p: [
          "In the standard (0/1) basis, the chance of reading 0 is (1 + z)/2, and of reading 1 is (1 − z)/2. So the north pole gives 0 with certainty, the south pole gives 1 with certainty, and anywhere on the equator is a fair coin. Only the height matters. Two states at the same height have the same 0/1 statistics, whatever their longitude.",
        ],
        formula: ["P(0) = (1 + z) / 2", "P(1) = (1 − z) / 2"],
      },
      {
        h: "Longitude is phase",
        p: [
          "Longitude, the angle φ, is the relative phase between the |0⟩ and |1⟩ parts. It does not change the 0/1 odds, but it changes what a later gate does. The states |+⟩, |−⟩, |+i⟩ and |−i⟩ all have a 50/50 outcome in the standard basis. They differ only in longitude, and a Hadamard gate turns those hidden differences into visible ones.",
        ],
      },
      {
        h: "The three axes are three questions",
        list: [
          "z asks: is it more like 0 or like 1?",
          "x asks: is it more like |+⟩ or like |−⟩?",
          "y asks: is it more like |+i⟩ or like |−i⟩?",
        ],
        p: ["A state’s x, y and z components are the answers, from −1 to +1, to those three questions. The state is fully known when you know all three, and measuring one question disturbs the answers to the other two. That is the uncertainty principle drawn as geometry."],
      },
      {
        h: "Measurement odds in all three bases",
        p: ["The table gives the chance of the first outcome in each basis for a few states. Notice that no state is certain in all three bases at once."],
        table: "basis",
      },
      {
        h: "Reading the lab’s display",
        list: [
          "The three numbers x, y, z under the sphere are the coordinates of the tip.",
          "θ and φ are the two angles that name the same point.",
          "P(0) and P(1) are the standard-basis odds from the height.",
          "The amplitude line gives the actual complex numbers, with the global phase fixed so that the |0⟩ amplitude is real and not negative.",
        ],
      },
    ],
    tryIt: [{ label: "Watch the odds change in the lab", href: "/bloch-sphere" }, { label: "Lesson: superposition, visually", href: "/learn/superposition-visual" }],
    faq: [
      { q: "If phase does not change probabilities, why track it?", a: "Because every algorithm that gets a speedup uses interference, and interference depends on phase. Phase is stored on the sphere as longitude." },
      { q: "Can I read the amplitudes directly from the picture?", a: "Yes: the |0⟩ amplitude is cos(θ/2), and the |1⟩ amplitude has size sin(θ/2) and phase φ." },
    ],
    related: ["what-is-the-bloch-sphere", "measurement-and-bases"],
  },
  {
    slug: "single-qubit-gates-as-rotations",
    title: "Single-qubit gates as rotations of the sphere",
    summary: "X, Y, Z, H, S and T are all fixed rotations. Seeing the axis and angle explains what each gate does.",
    minutes: 8,
    sections: [
      {
        h: "Every gate is a rotation",
        p: [
          "A gate on one qubit is a 2 by 2 unitary matrix. On the Bloch sphere every such matrix acts as a rotation about some axis by some angle, up to a global phase that does not matter. That is why the sphere is such a good picture for single qubits: a circuit becomes a path of rotations.",
        ],
      },
      {
        h: "The standard gates",
        p: ["The table lists each gate’s axis and angle, and where it sends |0⟩. It is computed by the same code that powers the lab."],
        table: "gates",
      },
      {
        h: "Reading the table",
        list: [
          "The Pauli gates X, Y and Z are half-turns about the x, y and z axes.",
          "S and T are quarter and eighth turns about z. They add phase and move the state around the equator.",
          "H is a half-turn about the axis between x and z. It swaps the standard basis with the plus/minus basis, which is why it turns phase differences into probability differences.",
          "√X is a quarter-turn about x. Many hardware platforms use it as a native gate.",
        ],
      },
      {
        h: "Why T is special",
        p: [
          "The gates H, S, X, Y and Z only ever move the six named states among themselves: they are the symmetries of the octahedron whose corners are those six points. This group is the Clifford group, and circuits made only of Clifford gates can be simulated efficiently on an ordinary computer (the Gottesman–Knill theorem).",
          "T is a rotation by only 45 degrees, so it sends |+⟩ to a point on the equator that is not one of the six. Adding T to the Clifford gates gives a set that can approximate any single-qubit rotation, and that is why T gates are counted as the main cost in fault-tolerant computing. Try H then T in the lab and look at where the vector lands.",
        ],
      },
      {
        h: "Gates as moves in a puzzle",
        p: ["Because each gate is a rotation, reaching a target state is a puzzle: find the shortest chain of rotations. The challenges tab turns this into a game, and the last guide lists shortest solutions."],
      },
    ],
    tryIt: [{ label: "Apply each gate in the lab", href: "/bloch-sphere" }, { label: "Gate reference", href: "/circuit-builder/gates" }, { label: "Dictionary: Clifford group", href: "/dictionary/clifford-group" }, { label: "Dictionary: T gate", href: "/dictionary/t-gate" }],
    faq: [
      { q: "Why do S and T not change probabilities from |0⟩?", a: "They rotate about z, so |0⟩ stays on the axis. Their effect shows up on states with a component in the x–y plane." },
      { q: "Are there gates that are not rotations?", a: "Every single-qubit unitary is a rotation on the sphere. Measurement is not a unitary gate, and it is not a rotation: it jumps the vector to an axis." },
    ],
    related: ["rotation-gates-rx-ry-rz", "why-gate-order-matters"],
  },
  {
    slug: "rotation-gates-rx-ry-rz",
    title: "Rx, Ry and Rz: rotating by any angle, and preparing any state",
    summary: "The continuous rotation gates, their half-angle matrices, and a two-gate recipe for preparing any point on the sphere.",
    minutes: 7,
    sections: [
      {
        h: "Three rotations, any angle",
        p: [
          "Rx(θ), Ry(θ) and Rz(θ) rotate the Bloch vector by the angle θ about the x, y and z axes. Their matrices use θ/2 inside the cosine and sine, again because sphere angles are double state angles. For example Ry(θ) = [[cos θ/2, −sin θ/2], [sin θ/2, cos θ/2]].",
        ],
        formula: ["Rx(π) = X, Ry(π) = Y, Rz(π) = Z (each up to a global phase)", "Rz(π/2) = S, Rz(π/4) = T (up to a global phase)"],
      },
      {
        h: "Ry sets the probabilities",
        p: ["Starting from |0⟩, Ry(θ) tilts the vector down by θ in the x–z plane. The chance of reading 1 is sin²(θ/2). The table shows common angles."],
        table: "ry",
      },
      {
        h: "A recipe for any state",
        p: [
          "To prepare the state at angles (θ, φ) from |0⟩, apply Ry(θ) and then Rz(φ). The first sets the height, the second turns the vector around to the right longitude. Try it in the lab: choose Ry with an angle, then Rz with another, and compare the result with the same θ and φ set in the Set state tab.",
        ],
      },
      {
        h: "Any single-qubit gate from three rotations",
        p: ["Any single-qubit gate can be written, up to a global phase, as Rz(α) Ry(β) Rz(γ). This is the Z–Y–Z decomposition, and compilers use it to turn arbitrary gates into the rotations that hardware implements."],
      },
      {
        h: "Where rotation gates are used",
        list: [
          "Loading data: encoding a number into the angle of a qubit.",
          "Variational algorithms: circuits whose angles are tuned by an optimiser.",
          "Calibration: experimentalists scan the angle and watch the probability oscillate.",
          "Hardware: on many devices, Rz is nearly free because it can be done by shifting the phase reference of later pulses.",
        ],
      },
    ],
    tryIt: [{ label: "Prepare a state with Ry then Rz", href: "/bloch-sphere" }, { label: "Rotation gates in the gate reference", href: "/circuit-builder/gates#ry" }],
    faq: [
      { q: "Is Ry(π/2) the same as H?", a: "No. Ry(π/2) takes |0⟩ to |+⟩ like H does, but it rotates other states differently. H is a half-turn about a tilted axis." },
      { q: "Why is a 720-degree rotation needed to return the matrix to itself?", a: "The matrix uses half angles, so a 360-degree turn gives −1 times the identity, a global phase. The sphere cannot show it, and it has no effect on measurements." },
    ],
    related: ["single-qubit-gates-as-rotations", "why-gate-order-matters"],
  },
  {
    slug: "measurement-and-bases",
    title: "Measurement on the Bloch sphere: bases, odds and collapse",
    summary: "Measuring along an axis asks one yes/no question. The answer is random with odds from the geometry, and the vector then jumps to the axis.",
    minutes: 8,
    sections: [
      {
        h: "A measurement is a choice of axis",
        p: [
          "Measuring a qubit in the standard basis asks whether the vector is nearer the north or south pole. Measuring in the X basis asks whether it is nearer +x or −x, and in the Y basis nearer +y or −y. In general you can choose any axis, and the question is always whether the vector leans towards one end or the other.",
          "The chance of the first outcome is (1 + n·m)/2, where n is the state’s unit vector and m is the measurement axis and n·m their dot product. A state exactly along the axis gives that outcome with certainty. A state at right angles to the axis gives a fair coin.",
        ],
        formula: ["P(first outcome) = (1 + n · m) / 2"],
      },
      {
        h: "Collapse",
        p: ["After the measurement the vector sits exactly on the axis, at the end matching the result. The earlier position is lost, which is why one qubit cannot be measured twice to learn more about its original state. To find a state’s position you need many identical copies and measurements in several bases."],
      },
      {
        h: "Odds for a few states",
        table: "basis",
      },
      {
        h: "Measuring in the X or Y basis on real hardware",
        p: [
          "Most hardware only measures in the standard basis. To measure along another axis, first rotate that axis onto z, then measure in the standard basis. For the X basis, apply H and then measure. For the Y basis, apply S† and then H and then measure. In the lab, apply those gates to a state and compare the Z-basis odds with the X- or Y-basis odds you had before.",
        ],
        callout: "The Measure tab’s “many copies” counts are drawn at random, so they wobble around the exact odds by about √(p(1−p)/N). With 1,000 copies expect an error of around 1 to 2 percentage points.",
      },
      {
        h: "Learning a state from measurements",
        p: ["If you can prepare the same state again and again, measuring x, y and z on many copies lets you estimate all three coordinates. This is called state tomography. It needs more copies for more qubits, and the number grows very fast, which is one reason tomography is used on small systems only."],
      },
    ],
    tryIt: [{ label: "Measure in three bases in the lab", href: "/bloch-sphere" }, { label: "Dictionary: measurement and collapse", href: "/dictionary/measurement-collapse" }],
    faq: [
      { q: "Why can’t I read x, y and z from one measurement?", a: "One measurement gives one bit, along one axis. And it collapses the state, so the other components are lost." },
      { q: "Does measuring in the X basis change the state differently?", a: "Yes. The state collapses onto the x axis, to |+⟩ or |−⟩, instead of onto the z axis." },
    ],
    related: ["reading-the-bloch-sphere", "bloch-sphere-limits-mixed-and-entangled"],
  },
  {
    slug: "why-gate-order-matters",
    title: "Why the order of gates matters: non-commuting rotations",
    summary: "Rotations about different axes do not commute. A table of examples, the one tricky exception, and what it means for circuits.",
    minutes: 6,
    sections: [
      {
        h: "The effect",
        p: [
          "Hold a book and turn it a quarter-turn about a vertical axis, then a quarter-turn about a horizontal one. Now start again and do the two in the opposite order. The book ends up facing differently. Rotations in three dimensions do not generally commute, and the Bloch sphere makes this visible, since each gate is a rotation.",
        ],
      },
      {
        h: "Examples from |0⟩",
        table: "order",
      },
      {
        h: "Same axis always commutes",
        p: ["Rotations about the same axis commute: Rz(α) then Rz(β) is Rz(α + β) in either order. That is why S and T can be combined freely with Z. The trouble starts when the axes differ."],
      },
      {
        h: "A subtle exception: the same point, different matrices",
        p: [
          "X and Z anticommute as matrices: XZ = −ZX. The two products differ by a factor of −1, which is a global phase. On the Bloch sphere, which ignores global phase, X then Z and Z then X give the same point. So “the vectors agree” does not mean “the matrices agree”. The difference matters when the gate is controlled by another qubit, because a controlled operation turns a global phase into a relative phase.",
        ],
      },
      {
        h: "Useful identities",
        list: [
          "H·Z·H = X and H·X·H = Z: a Hadamard on each side swaps the roles of x and z.",
          "H·S·H is a quarter-turn about x, since the sandwich moves the z axis onto x.",
          "S·S = Z and T·T = S.",
        ],
        p: ["You can test any of these in the lab: apply the sequence, then compare with the single gate."],
      },
      {
        h: "What it means for circuit design",
        p: ["Compilers reorder gates only when they commute, and cancel gates only when they undo each other. When you read a circuit diagram, remember that it runs left to right and that swapping two neighbouring gates is not safe unless their rotations commute."],
      },
    ],
    tryIt: [{ label: "Compare two orders in the lab", href: "/bloch-sphere" }, { label: "Reading a circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" }],
    faq: [
      { q: "Do all quantum gates fail to commute?", a: "No. Gates on different qubits commute, and gates that rotate about the same axis commute. It is gates sharing a qubit with different axes that do not." },
      { q: "Is the order shown left to right in circuits?", a: "Yes, the first gate in time is on the left, but in the matrix product the first gate appears on the right. Be careful when you convert between the two." },
    ],
    related: ["single-qubit-gates-as-rotations", "bloch-sphere-puzzles-and-shortest-sequences"],
  },
  {
    slug: "bloch-sphere-limits-mixed-and-entangled",
    title: "What the Bloch sphere cannot show: mixed states and entanglement",
    summary: "Noisy qubits live inside the ball. A qubit entangled with another sits at the centre. And two qubits cannot be drawn as two spheres.",
    minutes: 7,
    sections: [
      {
        h: "Inside the ball",
        p: [
          "Every point on the surface is a pure state: one definite quantum state. Points inside the ball, at distance less than 1 from the centre, are mixed states: statistical blends of pure states, or a qubit whose partner we have ignored. The distance from the centre is the length of the Bloch vector, and the centre itself is the completely random state, equally likely to give any outcome in any basis.",
        ],
      },
      {
        h: "Noise shrinks the vector",
        p: [
          "Decoherence moves a qubit from the surface towards the interior. One kind, dephasing, squeezes the vector towards the z axis, so a state on the equator loses its phase information while keeping its 0/1 odds. Another kind, amplitude damping, pulls the vector towards |0⟩, which is energy loss. The simplest kind, depolarising noise, shrinks the whole vector evenly towards the centre.",
          "This lab shows pure states only. The Entanglement Lab applies noise to two-qubit states, and the density matrix lesson covers the one-qubit case.",
        ],
      },
      {
        h: "Entanglement looks like noise",
        p: [
          "Take one qubit of a Bell pair and describe it alone. Its Bloch vector has length 0, the centre of the ball, because on its own it is completely random. Yet the pair as a whole is in a single pure state. Part of a pure entangled state looks mixed. This is the same “whole known, parts unknown” signature described in the Entanglement Lab.",
          "More generally, when the whole system is in a pure state, the length of one qubit’s Bloch vector measures how much entanglement it shares with the rest: length 1 means no entanglement at all with anything else, and length 0 means maximal.",
        ],
      },
      {
        h: "Why not two spheres for two qubits?",
        p: [
          "Two spheres would hold 2 + 2 = 4 real numbers. Two qubits actually have 6 free real numbers for a pure state (after normalisation and phase), and a general mixed state has 15. Two separate spheres can only show product states. The extra numbers describe correlations between the qubits, which have no place in a single-qubit picture.",
        ],
      },
      {
        h: "Practical advice",
        list: [
          "Use the Bloch sphere for single qubits, gate design and calibration.",
          "For multi-qubit circuits use the state vector or density matrix, as in the Circuit Builder’s Qubits tab, which shows one Bloch vector per qubit and its length.",
          "Treat a short Bloch vector as a warning sign: noise, or entanglement with something you are not looking at.",
        ],
      },
    ],
    tryIt: [{ label: "Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Lesson: density matrices and mixed states", href: "/learn/density-matrices-mixed-states" }, { label: "Dictionary: density matrix", href: "/dictionary/density-matrix" }],
    faq: [
      { q: "Can a gate ever take a qubit from the surface to the inside?", a: "No. Gates are rotations and keep the vector on the surface. Only noise, measurement without looking at the result, or entanglement with another system can shorten it." },
      { q: "What is the Bloch vector length of a measured but unread qubit?", a: "If you measure and then forget the result, the state is a mix of the two outcomes, a point on the measurement axis inside the ball." },
    ],
    related: ["measurement-and-bases", "reading-the-bloch-sphere"],
  },
  {
    slug: "bloch-sphere-puzzles-and-shortest-sequences",
    title: "Bloch sphere puzzles: shortest gate sequences and strategy",
    summary: "The shortest solutions to the lab’s challenges, found by exhaustive search, plus a way of thinking that finds them by hand.",
    minutes: 7,
    sections: [
      {
        h: "The challenge",
        p: ["Starting from |0⟩, reach a target point using the gates H, S, S†, T, T†, X, Y and Z. The shortest sequences below were found by a breadth-first search over all sequences, so no shorter one exists with these gates."],
        table: "puzzles",
      },
      {
        h: "How to think about it",
        list: [
          "Height first: H moves a pole to the equator, X moves a pole to the other pole.",
          "Longitude second: once on the equator, Z, S, S†, T and T† only spin the vector around the z axis, by 180, 90, −90, 45 and −45 degrees.",
          "Tilting off the equator needs another H, because only gates with an axis other than z change the height.",
          "A sandwich H·T·H is a rotation by 45 degrees about x. It tilts a pole by 45 degrees.",
        ],
      },
      {
        h: "Counting cost",
        p: [
          "In fault-tolerant machines the T gate is the expensive one. A sequence with the fewest T gates is usually preferred over one with the fewest total gates. In the table the first five challenges use no T gate at all, because their targets are among the six named points that Clifford gates reach.",
        ],
      },
      {
        h: "What about any target?",
        p: [
          "Sequences of H and T can get arbitrarily close to any point on the sphere, but the sequence length grows as the accuracy improves. The Solovay–Kitaev theorem says the length grows only polynomially in the logarithm of the inverse accuracy, so approximating a rotation to high precision is feasible. Practical compilers use more specialised methods to reduce the T count further.",
        ],
        callout: "Check the cited reference before using specific numbers for gate counts at a given accuracy. They depend on the algorithm.",
      },
      {
        h: "Make your own",
        p: ["Use the Set state tab to put the vector somewhere, note the coordinates, then see if you can reach the same point from |0⟩ with a short sequence. Points on the six axes and on the equator at multiples of 45 degrees are easy. Points such as 60 degrees north need Ry and are not reachable exactly with a short H, T sequence."],
      },
    ],
    tryIt: [{ label: "Play the challenges", href: "/bloch-sphere" }, { label: "Universal gate sets", href: "/dictionary/universal-gate-set" }],
    faq: [
      { q: "Why does the search stop at 8 gates?", a: "The lab’s search is limited for speed. All the listed challenges are solved well within that limit." },
      { q: "Is the shortest solution unique?", a: "Often not. Different sequences can reach the same point, for example H then Z and H then Y both reach |−⟩ from |0⟩. The lab shows one shortest solution." },
    ],
    related: ["why-gate-order-matters", "single-qubit-gates-as-rotations"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
