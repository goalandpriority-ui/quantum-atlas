import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const mathOfAQubitLesson: Lesson = {
  slug: "the-math-of-a-qubit",
  level: 0,
  levelTitle: "Math Foundations",
  title: "The Math of a Qubit",
  seoTitle: "The Math of a Qubit: State Vectors, the Bloch Sphere and Gates as Rotations",
  description:
    "How one qubit is described exactly: amplitudes, normalisation, global phase, the two Bloch angles, the six standard states, measurement probabilities on the sphere, and how every single-qubit gate is a rotation. Worked examples and diagrams throughout.",
  intro: [
    "A qubit looks like it should need four real numbers: two complex amplitudes, each with a real and an imaginary part. In fact one qubit needs only two real numbers, and those two numbers are the latitude and longitude of a point on a sphere. This lesson shows exactly where that simplification comes from and how to use the resulting picture, the Bloch sphere, to compute with a single qubit.",
    "Along the way you will see why every single-qubit gate is a rotation, why the Hadamard gate moves the north pole to the equator, and how a measurement probability is read straight off the height of a point. You need the previous lesson on linear algebra, in particular kets, inner products and unitary matrices.",
    "The Bloch sphere describes one qubit that has a definite state of its own. It cannot describe several qubits at once. That limit is explained near the end, because it is where the subject becomes interesting.",
  ],
  youWillLearn: [
    "Why a qubit state has exactly two free real parameters.",
    "How to write any state as cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩ and read it as a point on a sphere.",
    "How the six standard states (|0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, |−i⟩) sit on the three axes.",
    "How to compute measurement probabilities from the geometry.",
    "How to read the standard gates as rotations and track a state through a short circuit.",
    "What the Bloch sphere cannot represent.",
  ],
  prerequisites: [{ slug: "linear-algebra-for-quantum-computing", title: "Linear Algebra for Quantum Computing" }],
  next: [
    { slug: "multi-qubit-systems-tensor-products", title: "Multi-Qubit Systems & Tensor Products" },
    { slug: "what-is-a-qubit", title: "What is a Qubit?" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "The explanations on this page are written for this site. I opened the Preskill, Watrous and IBM pages to confirm title, author and scope; I did not read their full texts here. The pointer to Nielsen and Chuang Section 1.2 comes from the book's standard contents and was not opened.",
  sections: [
    {
      id: "state",
      heading: "The general state of one qubit",
      blocks: [
        p("The state of one qubit is a unit vector in a two-dimensional complex space. Writing the two standard basis states as |0⟩ and |1⟩, every state has the form"),
        math(["|ψ⟩ = α|0⟩ + β|1⟩,   with α, β complex and |α|² + |β|² = 1"]),
        p("The numbers α and β are called amplitudes. If you measure in the {|0⟩, |1⟩} basis, you get 0 with probability |α|² and 1 with probability |β|². The amplitudes themselves are never observed directly; only the probabilities of outcomes are."),
        p("This description has an immediate problem. Each complex number has two real components, so α and β together carry four real numbers. Yet we will see that a qubit has only two genuine degrees of freedom. The extra two are removed by two facts: the state must be normalised, and an overall phase has no physical effect."),
      ],
    },
    {
      id: "counting",
      heading: "From four numbers down to two",
      blocks: [
        h3("Step 1: normalisation removes one"),
        p("The condition |α|² + |β|² = 1 ties the two magnitudes together. If you choose |α| freely between 0 and 1, then |β| = √(1 − |α|²) is forced. We can capture this with a single angle θ by writing |α| = cos(θ/2) and |β| = sin(θ/2). Since cos² + sin² = 1, normalisation is automatic. Three real numbers are left: θ and the two phases of α and β."),
        h3("Step 2: global phase removes another"),
        p("Multiplying the entire state by a phase factor e^(iγ) changes both amplitudes but leaves every measurement probability in every basis unchanged. States differing only by a global phase describe the same physical situation. So we may use that freedom to make α a non-negative real number. Two real numbers remain: θ, and the relative phase φ between the two amplitudes."),
        math(["|ψ⟩ = cos(θ/2)|0⟩ + e^(iφ) sin(θ/2)|1⟩", "0 ≤ θ ≤ π,   0 ≤ φ < 2π"], "The general pure state of one qubit up to global phase."),
        callout("What is lost and what is kept", "Global phase is lost, because it is unobservable. Relative phase is kept, because it controls interference. The states |+⟩ and |−⟩ have the same magnitudes, ½ each for outcomes 0 and 1, and differ only in the relative phase φ = 0 versus φ = π. They are completely different physical states."),
        example(
          "Find θ and φ for a given state",
          "Take |ψ⟩ = (1/√2)|0⟩ + (i/√2)|1⟩.",
          "Magnitudes: |α| = |β| = 1/√2, so cos(θ/2) = sin(θ/2) = 1/√2, which means θ/2 = π/4 and θ = π/2.",
          "Phase: β/α = i = e^(iπ/2), so φ = π/2.",
          "This state, written |+i⟩, lies on the equator (θ = π/2) a quarter turn from |+⟩ (φ = π/2)."
        ),
      ],
    },
    {
      id: "sphere",
      heading: "The Bloch sphere",
      blocks: [
        p("Two angles are exactly what you need to name a point on a sphere. Treat θ as the polar angle measured down from the north pole and φ as the azimuthal angle measured around the vertical axis. The resulting unit sphere is called the Bloch sphere, and every pure single-qubit state is one point on its surface."),
        diagram("bloch-axes", "The Bloch sphere. The state |ψ⟩ is an arrow from the centre to the surface. The polar angle θ is measured from the +z axis, and the azimuth φ goes around the z axis."),
        h3("Why θ/2 and not θ?"),
        p("The half angle is the part that confuses everyone at first. It appears because |0⟩ and |1⟩ are orthogonal, which in the state space means the angle between them is 90° (a quarter turn), yet on the Bloch sphere they must be opposite poles, 180° apart. Orthogonal states always map to opposite points on the sphere, so the state-space angle is exactly half the sphere angle. That is why the polar angle appears as θ/2 inside the amplitudes."),
        h3("Cartesian coordinates"),
        p("The point on the sphere has ordinary three-dimensional coordinates"),
        math(["x = sin θ cos φ", "y = sin θ sin φ", "z = cos θ"]),
        p("and there is a deep reason these coordinates are meaningful. They are the average values of the three Pauli measurements. If you could prepare the state many times and measure X, Y or Z each time, the averages of the ±1 results would be x, y and z. For example, for the Z measurement the outcomes +1 and −1 occur with probabilities cos²(θ/2) and sin²(θ/2), so the average is cos²(θ/2) − sin²(θ/2) = cos θ = z."),
        example(
          "Check ⟨Y⟩ for |+i⟩",
          "|+i⟩ = (|0⟩ + i|1⟩)/√2 is the +1 eigenvector of Y, so measuring Y gives +1 every time and the average is exactly 1.",
          "On the sphere: θ = π/2, φ = π/2, so y = sin(π/2)·sin(π/2) = 1, while x = 0 and z = 0. The point sits on the +y axis, in agreement."
        ),
      ],
    },
    {
      id: "cardinal",
      heading: "The six standard states",
      blocks: [
        p("Three axes give six special points, the two ends of each axis. These six states appear in nearly every quantum algorithm and every textbook, so it pays to know them by sight."),
        diagram("bloch-cardinal", "The six standard states sit where the coordinate axes pierce the sphere. States at opposite ends of an axis are orthogonal."),
        table(
          ["Axis", "North or + end", "South or − end", "Eigenstates of"],
          [
            ["z", "|0⟩ = (1, 0)", "|1⟩ = (0, 1)", "Pauli Z"],
            ["x", "|+⟩ = (|0⟩ + |1⟩)/√2", "|−⟩ = (|0⟩ − |1⟩)/√2", "Pauli X"],
            ["y", "|+i⟩ = (|0⟩ + i|1⟩)/√2", "|−i⟩ = (|0⟩ − i|1⟩)/√2", "Pauli Y"],
          ],
          "Each pair of opposite states is an orthonormal basis, so measuring along an axis can tell its two ends apart perfectly."
        ),
        p("Measuring along one axis tells you nothing about another. A state at the +x pole gives a perfectly random result when measured along z, and a perfectly random result along y, but a certain result along x. The Bloch picture makes the pattern visible: the certainty of a measurement along some direction is how close the state is to one end of it."),
      ],
    },
    {
      id: "probability",
      heading: "Measurement probabilities from geometry",
      blocks: [
        p("Because probabilities come from squared inner products, they can be read from the geometry of the sphere. Measuring in the standard basis gives"),
        math(["P(0) = cos²(θ/2) = (1 + z)/2", "P(1) = sin²(θ/2) = (1 − z)/2"], "The probability of 0 depends only on the height z of the state above the equator."),
        p("So a state on the equator (z = 0) is a 50-50 coin for a Z measurement. The north pole gives 0 with certainty and the south pole gives 1 with certainty. The azimuth φ does not affect this particular measurement at all, which is why phase seems invisible until you measure in a different basis."),
        p("The same idea works for any basis, not only z. If you measure along the axis in direction n (a unit vector) and the state is at r on the sphere, then"),
        math(["P(+n) = (1 + r · n)/2"], "The dot product of two unit vectors is the cosine of the angle between them."),
        example(
          "Probability of measuring |+i⟩ along x",
          "The state at +y is r = (0, 1, 0) and the x-axis direction is n = (1, 0, 0), so r · n = 0.",
          "P(+x) = (1 + 0)/2 = 50%. Measuring the Y eigenstate along x is a fair coin, as the table above predicted."
        ),
        example(
          "Overlap between two arbitrary states",
          "State A at θ = 60°, φ = 0 and state B at θ = 120°, φ = 0 both lie on the same great circle (the xz plane). Their angle apart on the sphere is 60°.",
          "The squared overlap |⟨A|B⟩|² = (1 + cos 60°)/2 = (1 + 0.5)/2 = 0.75.",
          "So if a qubit is in state A and you test whether it equals B, it passes with probability 75%."
        ),
      ],
    },
    {
      id: "rotations",
      heading: "Gates are rotations of the sphere",
      blocks: [
        p("A unitary gate keeps lengths and overlaps unchanged. On the Bloch sphere, that means it must move all points rigidly, keeping the angles between them. In three dimensions the only rigid motions fixing the centre are rotations. This gives a remarkable fact: every single-qubit gate is a rotation of the Bloch sphere (up to an unobservable global phase)."),
        p("Rotations about the three coordinate axes are given by matrices built from the Pauli matrices:"),
        math(["Rx(α) = cos(α/2) I − i sin(α/2) X", "Ry(α) = cos(α/2) I − i sin(α/2) Y", "Rz(α) = cos(α/2) I − i sin(α/2) Z", "Rz(α) = diag(e^(−iα/2), e^(iα/2))"], "A rotation by angle α about an axis. The half angle α/2 appears for the same reason as θ/2 above."),
        table(
          ["Gate", "Rotation on the sphere", "Effect on the poles"],
          [
            ["X", "Half turn (π) about x", "|0⟩ ↔ |1⟩, north pole to south pole"],
            ["Z", "Half turn (π) about z", "Poles fixed; |+⟩ ↔ |−⟩ on the equator"],
            ["Y", "Half turn (π) about y", "|0⟩ ↔ |1⟩ with a different phase"],
            ["S", "Quarter turn (π/2) about z", "|+⟩ → |+i⟩"],
            ["T", "Eighth turn (π/4) about z", "Moves along the equator by 45°"],
            ["H", "Half turn (π) about the axis (x + z)/√2", "|0⟩ → |+⟩, |1⟩ → |−⟩; swaps the x and z axes"],
          ],
          "Up to global phase. The Hadamard is a rotation about the axis halfway between x and z."
        ),
        p("Notice the pattern: gates that only change phase (Z, S, T) rotate about the vertical axis, so they spin the state around its latitude without changing the probability of 0 or 1. Gates that change those probabilities (X, Y, H) tilt the state toward a different latitude."),
        callout("A rotation of 2π is a sign", "The half angle in Rz(α) means that rotating by 2π gives −I, not I. The matrix has changed by a global phase of −1, which is unobservable, so the sphere picture is correct; it just means that unitary matrices cover the set of sphere rotations twice. This is the same fact that makes the spin of an electron come back to itself only after two full turns."),
        h3("Why every gate is a rotation"),
        p("Any 2×2 unitary matrix can be written as a global phase times a rotation about some axis n by some angle α: U = e^(iγ)(cos(α/2) I − i sin(α/2) n·σ), where n·σ = nxX + nyY + nzZ. This is why a quantum computer with only a few rotation gates can in principle reach any single-qubit gate, a point that matters when universality of gate sets is discussed."),
      ],
    },
    {
      id: "tracking",
      heading: "Tracking a state through a circuit",
      blocks: [
        p("The sphere lets you follow a qubit by eye. Here are two short circuits worked in full, once with the sphere and once with matrices, so you can see the pictures agree."),
        example(
          "Circuit: H, then S, then H, starting from |0⟩",
          "Sphere view. Start at the north pole. H is a half turn about (x + z)/√2, which sends the north pole to +x (the state |+⟩).",
          "S is a quarter turn about z, which carries +x to +y (the state |+i⟩).",
          "H again swaps the roles of x and z and flips y, so +y goes to −y. The final state is |−i⟩.",
          "Matrix view. H|0⟩ = (1, 1)/√2. S multiplies the |1⟩ amplitude by i, giving (1, i)/√2. H of that is ((1 + i)/2, (1 − i)/2).",
          "Both amplitudes have squared length ½. Their ratio is (1 − i)/(1 + i) = −i, which is the relative phase of |−i⟩. The two methods agree."
        ),
        example(
          "Circuit: Z on |+⟩ versus X on |+⟩",
          "|+⟩ sits at +x. Z is a half turn about the z axis, which carries +x to −x, so Z|+⟩ = |−⟩.",
          "X is a half turn about the x axis, which leaves +x where it is. So X|+⟩ = |+⟩, an eigenstate unchanged (up to a phase).",
          "Matrix check: X(1, 1)/√2 = (1, 1)/√2. ✓."
        ),
        example(
          "Why phase gates cannot be seen by a Z measurement",
          "Start from |+⟩ and apply T several times. Each T turns the state by 45° around z, along the equator.",
          "At every step z = 0, so P(0) = P(1) = ½ and a standard measurement shows nothing.",
          "But the point has moved. Apply H afterwards, and the new z coordinate depends on the angle. The phase was stored, and only a change of basis reveals it."
        ),
      ],
    },
    {
      id: "limits",
      heading: "What the Bloch sphere cannot show",
      blocks: [
        p("The sphere is a complete description of one isolated qubit in a pure state, and it stops there. Two limits are worth understanding now."),
        h3("Mixed states live inside the ball"),
        p("A qubit that is entangled with something else, or that was prepared by a noisy process, does not have a state vector of its own. It has a density matrix. These states correspond to points inside the sphere, not on its surface. The centre is the maximally mixed state, a perfectly random qubit with no preferred direction. The Density Matrices and Mixed States lesson makes this precise."),
        h3("Several qubits have no sphere"),
        p("Two qubits need four complex amplitudes. After removing normalisation and global phase that leaves six real parameters, and the set of two-qubit states is not a product of two spheres. If it were, entanglement could not exist. Product states can be drawn as two separate spheres, but a general two-qubit state cannot, and the individual qubits of a maximally entangled pair each sit at the very centre of their own sphere."),
        callout("A useful test", "If you can place each qubit on its own sphere surface without losing information, the joint state is a product state. If one qubit's point lies strictly inside the ball, it is entangled with something else, or noisy."),
        p("The next lesson explains how several qubits combine into one joint space, and why the number of parameters grows so quickly that it becomes the central difficulty of simulating quantum systems on classical computers."),
      ],
    },
    {
      id: "interference",
      heading: "Phases at work: a one-qubit interferometer",
      blocks: [
        p("The sphere makes the most important circuit in the subject easy to follow. Take a qubit in |0⟩, apply a Hadamard, then a phase rotation Rz(φ), then another Hadamard, and finally measure in the standard basis. This is the quantum analogue of an interferometer: the first H splits the state into two paths, the middle gate delays one path by a phase φ, and the second H recombines them."),
        example(
          "Compute the interferometer output",
          "After the first H the state is |+⟩ = (|0⟩ + |1⟩)/√2, on the +x axis.",
          "Rz(φ) = diag(e^(−iφ/2), e^(iφ/2)) turns this into (e^(−iφ/2)|0⟩ + e^(iφ/2)|1⟩)/√2, which is a point on the equator at azimuth φ.",
          "The second H gives amplitude of |0⟩ equal to (e^(−iφ/2) + e^(iφ/2))/2 = cos(φ/2).",
          "So P(0) = cos²(φ/2) and P(1) = sin²(φ/2). Sweeping φ from 0 to 2π makes P(0) oscillate between 1 and 0."
        ),
        p("On the sphere the story is: H lifts the north pole to +x, the phase gate walks the point around the equator by φ, and the second H maps the x axis back to z so that the equatorial angle is read as height. The phase, which a direct Z measurement could never see, has been converted into a probability."),
        callout("The template behind many algorithms", "Prepare a superposition, imprint information as a phase, then interfere. This pattern is the heart of Deutsch-Jozsa, phase estimation and Grover's search. Phases are cheap to imprint and invisible until the interference step turns them into measurable counts."),
        p("A closely related fact: HZH = X and HXH = Z. A phase flip sandwiched between two Hadamards becomes a bit flip. In the interferometer, φ = π gives P(0) = 0, which is exactly the same as applying X before the measurement."),
      ],
    },
    {
      id: "euler",
      heading: "Every gate from three rotations",
      blocks: [
        p("A single-qubit unitary has four real parameters: three that set the rotation of the sphere, and one global phase. A convenient way to name the rotation is by three successive turns about two axes, called an Euler decomposition:"),
        math(["U = e^(iγ) Rz(a) Ry(b) Rz(c)"], "Any single-qubit unitary can be written this way for some angles a, b, c and a global phase γ."),
        p("The reasoning is geometric. Any orientation of the sphere can be reached by first turning about z (to choose a longitude), then tilting about y (to choose a latitude), then turning about z again (to fix the final longitude). This is the same decomposition used in aerospace to describe the orientation of a rotating body."),
        example(
          "Decompose the Hadamard",
          "Z is a half turn about z, up to a global phase: Rz(π) = −iZ, so Z = i·Rz(π).",
          "Ry(π/2) = (1/√2)[[1, −1], [1, 1]]. Multiply Ry(π/2)·Z = (1/√2)[[1, −1], [1, 1]]·[[1, 0], [0, −1]] = (1/√2)[[1, 1], [1, −1]] = H.",
          "So H = Ry(π/2)·Z, which is, up to a global phase, a half turn about z followed by a quarter turn about y. On the sphere this sends the north pole (unchanged by the z turn) to +x, as it should."
        ),
        p("There are two consequences worth remembering. First, a physical device needs to implement only rotations about two axes, and many hardware platforms are built this way, using microwave or laser pulses that rotate the qubit about a chosen axis by a chosen angle. Second, you can count: a single-qubit gate costs three parameters of real information, so compiling an arbitrary one into native gates takes a bounded number of pulses."),
      ],
    },
    {
      id: "distinguish",
      heading: "How well can you tell two states apart?",
      blocks: [
        p("Orthogonal states, such as |0⟩ and |1⟩, can be told apart perfectly with one measurement. Non-orthogonal states cannot. This limit has deep consequences, including the impossibility of copying an unknown quantum state and the security of quantum key distribution."),
        p("Suppose you are given one copy of a qubit, and you are told it is either |a⟩ or |b⟩ with equal probability. The best possible chance of guessing correctly is given by the Helstrom bound, which for two pure states is"),
        math(["P(success) = ½ (1 + √(1 − |⟨a|b⟩|²))"], "The overlap |⟨a|b⟩|² is (1 + cos γ)/2, where γ is the angle between the two points on the Bloch sphere."),
        p("When the states are orthogonal, ⟨a|b⟩ = 0 and P = 1. When they are identical, |⟨a|b⟩| = 1 and P = ½, which is a coin flip. The closer two points sit on the Bloch sphere, the harder they are to distinguish."),
        example(
          "Distinguish |0⟩ from |+⟩",
          "⟨0|+⟩ = 1/√2, so |⟨0|+⟩|² = ½.",
          "P(success) = ½(1 + √(1 − ½)) = ½(1 + 0.7071) ≈ 0.854.",
          "The two states are 90° apart on the sphere. A naive strategy of measuring in the standard basis only succeeds 75% of the time (always correct on |0⟩, a coin flip on |+⟩), so a measurement basis placed symmetrically between the two states does measurably better."
        ),
        callout("Why this matters for security", "In the BB84 key distribution protocol, information is encoded in non-orthogonal states from two bases. An eavesdropper cannot tell them apart perfectly, and any attempt to measure disturbs them, which the legitimate parties can detect. The bound above is the quantitative core of that claim."),
      ],
    },
    {
      id: "inside",
      heading: "Inside the sphere: mixed states and noise",
      blocks: [
        p("Pure states live on the surface. Real qubits are noisy, and a noisy qubit is a probabilistic mixture of pure states. Mixing pulls the point inward: the average of two points on a sphere lies inside the ball. A qubit that is equally likely to be |0⟩ or |1⟩ averages the north and south poles to the centre. That point is the maximally mixed state, with no preferred direction."),
        p("The description that works for both pure and mixed states is the density matrix, written ρ. For a qubit it can always be written in terms of the Bloch vector r = (x, y, z), with length at most 1:"),
        math(["ρ = ½ (I + x X + y Y + z Z)"], "A pure state has |r| = 1. A mixed state has |r| < 1. The centre r = 0 is ρ = I/2."),
        diagram("bloch-shrink", "Noise shrinks the Bloch vector. A pure state starts on the surface and decays toward the centre, which is the maximally mixed state."),
        p("This gives a clear picture of the common noise processes. Each one shrinks the ball in a characteristic way:"),
        table(
          ["Noise process", "What it does to the Bloch vector (x, y, z)"],
          [
            ["Depolarising, probability p", "Everything shrinks: (x, y, z) → (1 − p)(x, y, z)"],
            ["Phase flip (Z error), probability p", "x and y shrink by (1 − 2p); z is unchanged"],
            ["Bit flip (X error), probability p", "y and z shrink by (1 − 2p); x is unchanged"],
            ["Amplitude damping, rate γ (decay to |0⟩)", "x and y shrink by √(1 − γ); z → γ + (1 − γ)z"],
          ],
          "Standard single-qubit noise models in their usual conventions."
        ),
        example(
          "Amplitude damping on |1⟩",
          "|1⟩ is at z = −1. With damping strength γ = 0.3, the new z is γ + (1 − γ)(−1) = 0.3 − 0.7 = −0.4.",
          "The state moved from the south pole toward the north. At γ = 1 it would reach z = +1, meaning it has fully decayed to |0⟩. This is a picture of energy relaxation, the process behind the T₁ time of a real device."
        ),
        p("Coherence times quoted by hardware makers map onto this picture. T₁ describes how fast the vertical component z relaxes. T₂ describes how fast the horizontal components x and y shrink, which is the loss of phase information. Error correction, which later lessons cover, is the art of detecting this shrinkage and pushing the state back out toward the surface."),
      ],
    },
    {
      id: "problems",
      heading: "Worked problems",
      blocks: [
        example(
          "Problem 1: Locate the state (|0⟩ + e^(iπ/4)|1⟩)/√2",
          "The magnitudes are equal, so θ/2 = π/4 and θ = π/2, putting the point on the equator.",
          "The relative phase is π/4, so φ = 45°. The point is on the equator, halfway between +x and +y.",
          "Coordinates: x = cos 45° ≈ 0.707, y = sin 45° ≈ 0.707, z = 0."
        ),
        example(
          "Problem 2: What does the sequence H, T, H do to |0⟩?",
          "H|0⟩ = |+⟩ at +x. T is a rotation by π/4 about z, moving the point 45° around the equator.",
          "The second H maps the x axis to z. The state's z coordinate is now the old x coordinate, cos 45° ≈ 0.707.",
          "So P(0) = (1 + z)/2 ≈ 0.854 and P(1) ≈ 0.146. This is the interferometer formula with φ = π/4: cos²(π/8) ≈ 0.854."
        ),
        example(
          "Problem 3: A qubit has Bloch vector (0, 0, 0.5). Is it pure?",
          "The length is 0.5, less than 1, so it is a mixed state.",
          "P(0) = (1 + 0.5)/2 = 0.75. It could arise, for example, from preparing |0⟩ with probability 0.75 and |1⟩ with probability 0.25. Different preparations can give the same density matrix, and no measurement can tell them apart."
        ),
        example(
          "Problem 4: Two states are 60° apart on the sphere. What is their best discrimination probability?",
          "Overlap squared: (1 + cos 60°)/2 = 0.75.",
          "P(success) = ½(1 + √(1 − 0.75)) = ½(1 + 0.5) = 0.75."
        ),
      ],
    },
    {
      id: "tomography",
      heading: "Measuring the Bloch vector in practice",
      blocks: [
        p("The Bloch coordinates are averages, so they can be estimated from data. This procedure is called state tomography, and it is how experimentalists check that a device really prepared the state they intended. The recipe follows directly from the geometry."),
        ol(
          "Prepare the qubit in the unknown state many times, say N times in total.",
          "For about a third of the runs, measure in the standard basis (Z). For another third, apply a Hadamard first so that you are really measuring X. For the remaining third, apply S† and then H, which measures Y.",
          "In each group, count the fraction of runs that gave outcome 0. If that fraction is f, the average of the ±1 results is 2f − 1, which estimates the coordinate z, x or y respectively.",
          "Assemble the three numbers into a Bloch vector. If its length is close to 1 the state is nearly pure; a shorter vector signals noise."
        ),
        p("There is a statistical limit to how precisely you can do this. A coordinate estimated from n coin-flip-like trials has a standard error of √((1 − z²)/n). Halving the error needs four times as many runs."),
        example(
          "How many shots do you need?",
          "Suppose the true value is z = 0.6, and you collect n = 1,000 shots in the Z basis.",
          "The standard error is √((1 − 0.36)/1000) = √0.00064 ≈ 0.025, so you would report z = 0.60 ± 0.03.",
          "To bring this down to 0.005 you need 25 times as many shots, about 25,000, because the error scales as 1/√n."
        ),
        p("This is also why results from real quantum computers are reported as counts over many shots, typically thousands, and never as a single run. One shot returns one bit. The state's amplitudes only show up in the statistics, and the precision you can claim is set by the number of repetitions."),
        callout("Caveat for real experiments", "Tomography also assumes that the measurements themselves are accurate. In real devices the readout has errors of its own, typically a few percent per qubit, and those distort the estimated vector. Careful experiments calibrate or mitigate the readout error before drawing conclusions about the state."),
        p("For one qubit three measurement bases are enough. For n qubits the number of required settings grows as 3ⁿ and the number of parameters as roughly 4ⁿ, which makes full tomography impractical beyond a handful of qubits. Researchers therefore use cheaper methods that estimate only the properties they care about, such as the fidelity with a target state."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Reading orthogonal as perpendicular on the sphere. Orthogonal states are opposite points (180° apart), not points a quarter turn apart.",
          "Dropping the half angle. The amplitudes contain θ/2 and α/2, not θ and α.",
          "Thinking the sphere shows probabilities of 0 and 1 as arrows pointing there. Only the height z matters for that measurement.",
          "Believing global phase is physically meaningful because you can see it in the matrix. The sphere has no place to show it, because it is not observable.",
          "Applying the Bloch picture to two qubits at once.",
          "Treating the sphere as a map of a real-space rotation. It is an abstract space of states; a qubit rotating on the sphere is not spinning in the lab."
        ),
      ],
    },
    {
      id: "check",
      heading: "Test yourself",
      blocks: [
        check(
          ["Where is |−⟩ on the Bloch sphere?", "On the equator at φ = π, the −x axis. Its coordinates are (−1, 0, 0)."],
          ["What are θ and φ for |1⟩?", "θ = π (south pole). φ is undefined because the |0⟩ amplitude is zero, so the azimuth has no meaning at a pole."],
          ["A state has z = 0.6. What is P(0)?", "P(0) = (1 + z)/2 = 0.8, so 80%."],
          ["What does H do to the y axis?", "It reflects it to −y, since H swaps x and z and flips y. So |+i⟩ goes to |−i⟩."],
          ["Why do |0⟩ and |1⟩ sit 180° apart on the sphere but are only a quarter turn apart in the state space?", "Because the sphere angle is twice the state-space angle. This is the origin of the θ/2 in the amplitudes."],
          ["Is a point inside the Bloch ball a pure state?", "No. It is a mixed state with a density matrix. Pure states are on the surface only."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Basics of quantum information: Single systems", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/introduction", publisher: "IBM Quantum Learning, presented by John Watrous", note: "Opened. Introduces single-system states, measurements and unitary operations." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened. Chapter 2 (Foundations I: States and Ensembles) covers the qubit and the Bloch sphere in depth." },
    { title: "Quantum Computation and Quantum Information, 10th Anniversary Edition", url: "https://www.cambridge.org/9781107002173", publisher: "Nielsen and Chuang, Cambridge University Press (2011)", note: "Section 1.2 introduces the Bloch sphere and Chapter 8 covers quantum noise; not opened in full here." },
    { title: "The Theory of Quantum Information", url: "https://cs.uwaterloo.ca/~watrous/TQI/", publisher: "John Watrous, Cambridge University Press (2018)", note: "Opened. Free manuscript for personal use; a rigorous treatment of states and channels." },
    { title: "Quantum state discrimination", url: "https://arxiv.org/pdf/0810.1970", publisher: "S. M. Barnett and S. Croke, arXiv:0810.1970", note: "Opened (abstract and Section 3.1). Source for the Helstrom minimum-error formula for two pure states." },
  ],
};
