import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const whatIsQubitLesson: Lesson = {
  slug: "what-is-a-qubit",
  level: 1,
  levelTitle: "Foundations",
  title: "What is a Qubit?",
  seoTitle: "What is a Qubit? States, Physical Types, Decoherence and No-Cloning Explained",
  description:
    "What a qubit is mathematically and physically: two-level systems, the Bloch sphere, measurement, the main hardware platforms (superconducting, trapped ion, neutral atom, photonic, spin), T1 and T2 decoherence, and the no-cloning theorem, with worked examples.",
  intro: [
    "A qubit is the quantum version of a bit. Like a bit it has two distinguished states, written |0⟩ and |1⟩. Unlike a bit it can also be in states that are weighted combinations of the two, and it can be correlated with other qubits in ways no classical bits can. Those two differences, superposition and entanglement, are the entire reason quantum computing is a separate subject.",
    "This lesson treats a qubit from three angles, because you need all three to understand it. First the abstract definition, a two-level quantum system with a state described by two complex amplitudes. Second the physical reality, the different kinds of hardware that can play the role of a qubit and what makes each one good or bad. Third the rules the qubit obeys: measurement gives a random bit, noise destroys information on a timescale called coherence time, and quantum information cannot be copied.",
    "You will meet a few numbers from real devices, always with their source. Where a figure is only an illustration, it is labelled as such.",
  ],
  youWillLearn: [
    "The definition of a qubit as a two-level quantum system, and what the state vector means.",
    "Why the coin-flip analogy helps a little and misleads a lot.",
    "How an energy ladder, a polarisation or a spin becomes a qubit.",
    "The main physical platforms and their trade-offs.",
    "How a transmon is built to behave like a two-level system.",
    "What measurement does, with a worked probability calculation.",
    "What T1 and T2 mean, how they limit computing, and how to estimate their effect.",
    "The no-cloning theorem with a short proof, and why it shapes error correction.",
  ],
  prerequisites: [
    { slug: "the-math-of-a-qubit", title: "The Math of a Qubit" },
    { slug: "what-is-quantum-computing", title: "What is Quantum Computing?" },
  ],
  next: [
    { slug: "bit-vs-qubit", title: "Bit vs Qubit" },
    { slug: "superposition", title: "Superposition" },
    { slug: "quantum-hardware", title: "Quantum Hardware" },
  ],
  checkedOn: "December 11, 2026",
  refsNote:
    "The explanations are written for this site. Every reference below was opened on 11 December 2026, and each note says what was checked there. Statements about how different qubit platforms compare are qualitative summaries written for this lesson. Vendor and press claims are reported as claims.",
  sections: [
    {
      id: "definition",
      heading: "The definition: a two-level quantum system",
      blocks: [
        p("A qubit is any physical system that has two states you can reliably tell apart and that behaves according to quantum mechanics. The two distinguishable states are labelled |0⟩ and |1⟩ and called the computational basis. Everything else follows from the quantum rule that if |0⟩ and |1⟩ are allowed states, then so is any normalised combination of them."),
        math(["|ψ⟩ = α|0⟩ + β|1⟩,   α, β ∈ ℂ,   |α|² + |β|² = 1"], "The general state of one qubit."),
        p("The numbers α and β are amplitudes. They are complex, meaning each has a size and a phase. The size squared gives the chance of that outcome on measurement, so |α|² is the probability of reading 0 and |β|² is the probability of reading 1. The phase never shows up in a single measurement of this kind, but it changes how the qubit interferes with itself and with other qubits, which is where the computing power comes from."),
        h3("A qubit is information, not a thing"),
        p("It is important to separate the idea from the hardware. The qubit as defined above is a piece of mathematics, a unit vector in a two-dimensional complex space. Any physical object that implements this mathematics well enough can be a qubit: the lowest two energy levels of a tiny superconducting circuit, two internal states of a single trapped atom, the two polarisations of a photon, the up and down orientation of an electron’s spin. The same algorithm can in principle run on any of them."),
        callout("The Bloch sphere in one sentence", "Because of normalisation and the irrelevance of an overall phase, every single-qubit pure state corresponds to exactly one point on a sphere. North is |0⟩, south is |1⟩, and the equator holds the equal-weight superpositions such as |+⟩ and |−⟩. The Level 0 lesson on the math of a qubit derives this."),
        example(
          "Reading a state",
          "Take |ψ⟩ = (√3/2)|0⟩ + (1/2)|1⟩. The amplitudes are real, so no phase information is present.",
          "Check normalisation: (√3/2)² + (1/2)² = 3/4 + 1/4 = 1. Good.",
          "Probability of 0: |α|² = 3/4 = 75%. Probability of 1: |β|² = 1/4 = 25%.",
          "Bloch angle: cos(θ/2) = √3/2, so θ/2 = 30°, θ = 60°. The point lies 60° from the north pole, in the x–z plane (φ = 0).",
          "The state is much closer to |0⟩ than to |1⟩, which matches the 75/25 split."
        ),
      ],
    },
    {
      id: "coin",
      heading: "The coin analogy: what it gets right and wrong",
      blocks: [
        p("Teachers often compare a qubit to a spinning coin that is neither heads nor tails until it lands. The picture is memorable and it captures one true thing: before measurement, the outcome is not fixed, and the act of measuring produces a definite result. But the analogy fails in three ways that matter."),
        ol(
          "A spinning coin is in a definite state that you do not know. A qubit in superposition is not simply ‘heads or tails, unknown’. If it were, interference experiments such as H followed by H (which returns |0⟩ with certainty) would not work. The amplitudes are real features of the state.",
          "A coin has no phase. A qubit has a relative phase between its two amplitudes, and phase is invisible if you only ever ask ‘heads or tails?’ but decisive if you transform the state first and then ask. The states |+⟩ and |−⟩ give the same 50/50 split in the computational basis, yet are perfectly distinguishable by another measurement.",
          "Coins do not become entangled. Two qubits can share a joint state that has no description as ‘state of qubit 1 and state of qubit 2’. This has no analogy with coins at all."
        ),
        p("A better mental model is a pointer on the Bloch sphere that you can rotate by applying gates. Measurement in the standard basis asks whether the pointer is closer to the north or south pole and, in doing so, snaps the pointer to that pole. The closer the pointer was to north, the more likely the answer ‘0’."),
        example(
          "Same probabilities, different states",
          "Compare |+⟩ = (|0⟩ + |1⟩)/√2 and |−⟩ = (|0⟩ − |1⟩)/√2.",
          "Measured in the computational basis, both give 0 or 1 with probability ½. A coin model would call them identical.",
          "Apply a Hadamard to each: H|+⟩ = |0⟩ and H|−⟩ = |1⟩. Measuring now gives 0 with certainty for the first and 1 with certainty for the second.",
          "So the two states carry a hidden difference, the sign of the amplitude on |1⟩, and a suitable gate turns that difference into a visible one."
        ),
      ],
    },
    {
      id: "two-level",
      heading: "From physics to qubit: choosing two levels",
      blocks: [
        p("Real systems almost always have more than two states. An atom has many energy levels. A superconducting circuit is an electrical oscillator with an infinite ladder of levels. To use such a system as a qubit you select two of its levels, call them |0⟩ and |1⟩, and engineer the system so that your control signals move population between those two and do not leak into others."),
        diagram("energy-levels", "A multi-level system with two levels chosen as the qubit. A drive at frequency f01 = (E1 − E0)/h rotates the qubit, and the other levels must not respond."),
        p("Because the two levels have an energy difference ΔE, the qubit has a natural frequency f = ΔE/h, where h is Planck’s constant. Driving the system with a pulse oscillating near that frequency rotates the qubit state, with the pulse’s duration and phase setting the rotation angle and axis. This resonant driving is how almost every kind of qubit is controlled, whether the pulse is a microwave, a laser beam or a radio-frequency field."),
        example(
          "Why superconducting qubits need a dilution refrigerator",
          "Take a qubit frequency of f = 5 GHz, in the typical range of 3–6 GHz quoted for transmons in the Krantz et al. review.",
          "The energy gap is E = hf = 6.626 × 10⁻³⁴ J·s × 5 × 10⁹ Hz ≈ 3.3 × 10⁻²⁴ J.",
          "Compare with thermal energy kT. Setting hf = kT gives T = hf/k = 3.3 × 10⁻²⁴ / 1.38 × 10⁻²³ ≈ 0.24 K, about 240 millikelvin.",
          "At a temperature T the chance of a qubit being thermally excited is roughly e^(−hf/kT). At 20 mK, hf/kT = 0.24/0.020 = 12, so the probability is e^(−12) ≈ 6 × 10⁻⁶.",
          "At 300 K (room temperature), hf/kT ≈ 0.24/300 = 0.0008, so the qubit would be an almost 50/50 thermal mixture and useless. This is why the chips sit at about 10–20 millikelvin."
        ),
        p("Atomic qubits take a different route. They are prepared in the lower level by optical pumping with lasers, and the atoms are isolated in ultra-high vacuum, so the thermal concern is mainly the motion of the atoms, which is reduced by laser cooling, not a dilution refrigerator."),
      ],
    },
    {
      id: "platforms",
      heading: "The main physical platforms",
      blocks: [
        p("No single platform has won. Each has strengths that come directly from its physics, and each has a characteristic weakness. The table is qualitative on purpose. Specific numbers change every few months, and quoting a record without its conditions is how confusion starts."),
        table(
          ["Platform", "How the qubit is stored", "Control", "Main strengths", "Main difficulties"],
          [
            ["Superconducting circuit (transmon)", "Lowest two levels of a nonlinear electrical oscillator on a chip", "Microwave pulses", "Fast gates; made with chip-fabrication methods; large chips already built", "Short coherence compared with atoms; needs millikelvin cooling; wiring and crosstalk; fixed nearest-neighbour layout on most chips"],
            ["Trapped ion", "Two internal states of an atom held by electric fields in vacuum", "Lasers, or microwaves", "Identical natural qubits; very accurate gates; long coherence; flexible connectivity", "Slower gates; scaling to large numbers of ions needs ion shuttling or networking"],
            ["Neutral atom", "Internal states of atoms held in optical tweezers", "Lasers; interactions via highly excited Rydberg states", "Large arrays of hundreds of atoms; reconfigurable layouts", "Gate accuracy and repetition rate have lagged the best ions and superconducting devices; atom loss"],
            ["Photonic", "Polarisation, path or time-bin of single photons", "Optical elements and detectors", "Room-temperature operation for much of the system; natural for communication", "Photons do not interact easily, so two-qubit gates are hard; photon loss"],
            ["Spin qubit (silicon, quantum dots)", "Spin of an electron or nucleus in a semiconductor", "Microwaves and voltage pulses", "Tiny devices; compatible in principle with semiconductor manufacturing", "Device-to-device variation; wiring and control electronics for large arrays"],
          ],
          "A qualitative comparison. ‘Best’ depends on which DiVincenzo criterion you weight most."
        ),
        p("Notice that these differences map onto the DiVincenzo criteria from the previous lesson. Ions are strong on criterion 3 (coherence) and on gate quality. Superconducting circuits are strong on gate speed and on scalability through standard fabrication. Photons are strong at communication. A fault-tolerant machine will eventually need every criterion at once, which is why research continues on all of them."),
        callout("Real gate numbers, with their conditions", "An Oxford group reported a single-qubit error of about 1.5 × 10⁻⁷ on a trapped calcium ion using microwave control, while noting that two-qubit gates were around one error in 2,000 in the best demonstrations at that time. IonQ’s blog reports an estimated 99.99% two-qubit fidelity as a vendor preprint result. Single-qubit and two-qubit figures should never be compared as if they measured the same thing."),
        h3("Why not just pick the most accurate?"),
        p("Accuracy per gate is only one axis. A platform must also deliver speed, because a long algorithm has a time limit set by decoherence and by the total runtime you can afford. It must deliver scale, because useful algorithms need hundreds to millions of physical qubits. And it must deliver connectivity, because an algorithm that needs two distant qubits to interact must spend extra operations moving information, and each extra operation adds error. The overall picture changes with every new result, so this site’s Hardware section tracks it in detail."),
      ],
    },
    {
      id: "transmon",
      heading: "A closer look: how a transmon becomes a qubit",
      blocks: [
        p("The transmon is the qubit used by IBM, Google and many other companies, so it is worth understanding in a little detail. It is a superconducting electrical circuit: a capacitor in parallel with a Josephson junction, which acts as a nonlinear inductor. The Krantz et al. review describes the design in depth."),
        p("A circuit with a plain inductor and capacitor is a harmonic oscillator, whose energy levels are equally spaced. That is no use as a qubit, because a pulse tuned to the 0 → 1 transition would equally drive 1 → 2, 2 → 3 and so on, and the circuit would climb the ladder. The Josephson junction makes the inductance nonlinear, which makes the levels unevenly spaced: the 1 → 2 gap is a little smaller than the 0 → 1 gap. This difference is called the anharmonicity, and it is what lets a pulse address only the lowest two levels."),
        example(
          "Anharmonicity in numbers",
          "The Krantz et al. review states that transmons are typically designed with anharmonicity of roughly 100–300 MHz and qubit frequencies of about 3–6 GHz.",
          "Take f01 = 5.00 GHz and an anharmonicity of 250 MHz (the 1 → 2 transition is lower, at 4.75 GHz).",
          "A pulse with a frequency of 5.00 GHz and a width of about 20 ns has a frequency spread of roughly 1/(20 ns) = 50 MHz. That is well below the 250 MHz gap, so it barely excites 1 → 2.",
          "Use a pulse much shorter than about 4 ns (spread above 250 MHz) and the pulse starts to drive the unwanted transition, called leakage. So there is a trade-off: faster gates risk leakage, which is why pulse shapes are carefully designed.",
          "This illustrates a general rule for all platforms: the qubit is only as good as the isolation of its two chosen levels from the rest of the system."
        ),
        p("The review also explains design choices that set coherence. The ratio EJ/EC (Josephson energy over charging energy) is made large, typically at least about 50, because the sensitivity of the qubit frequency to charge noise is suppressed exponentially as the ratio grows, while the anharmonicity decreases only as a weak power. In the review’s own worked example, the transmon had T1 of about 85 µs and a Hahn-echo T2 of about 120 µs. That is one illustrative device, not a benchmark for the field."),
      ],
    },
    {
      id: "measurement",
      heading: "Measuring a qubit",
      blocks: [
        p("Measurement is the point where the quantum description meets the classical world. When you measure a qubit in the computational basis the result is 0 or 1, never anything in between. The probabilities come from the amplitudes: P(0) = |α|², P(1) = |β|². Afterwards the qubit’s state is no longer the old superposition. It is |0⟩ if you read 0 and |1⟩ if you read 1. This is sometimes called collapse."),
        p("Three consequences are worth stating plainly."),
        ul(
          "You cannot read α and β from a single measurement. You get one bit. To estimate the amplitudes you must prepare the same state many times and count outcomes, which is called tomography.",
          "Measuring in a different basis gives different information. Measuring in the {|+⟩, |−⟩} basis is the same as applying a Hadamard gate and then measuring in the standard basis.",
          "Measurement is irreversible in the sense that the original superposition cannot be recovered from the outcome."
        ),
        example(
          "Estimating a probability from shots",
          "A qubit is prepared in the state with θ = 60° on the Bloch sphere (the state from the first section). The theory predicts P(0) = cos²(θ/2) = cos²(30°) = 0.75.",
          "You run 400 shots and see 0 on 311 of them. The estimate is 311/400 = 0.7775.",
          "The standard error of an estimated probability near 0.75 with 400 shots is √(0.75 × 0.25 / 400) ≈ 0.0217, about 2.2 percentage points.",
          "The deviation from theory is 0.7775 − 0.75 = 0.0275, about 1.3 standard errors. That is entirely typical, so the data are consistent with the prediction.",
          "To halve the statistical error you need four times as many shots. This square-root law is why measuring small probabilities precisely is expensive on real hardware."
        ),
        p("Real readout is also imperfect. A qubit that is really in |1⟩ may be reported as 0 with some probability, and vice versa. Readout error on current superconducting and ion devices is typically much larger than single-qubit gate error, and is another entry in the error budget."),
      ],
    },
    {
      id: "gates-on-sphere",
      heading: "Controlling a qubit: gates as rotations of the pointer",
      blocks: [
        p("Once you have a qubit and can measure it, the third ingredient is control. A single-qubit gate is a rotation of the Bloch-sphere pointer. The three Pauli gates X, Y and Z are half-turns (180°) about the x, y and z axes. The Hadamard gate H is a half-turn about the axis halfway between x and z, which is why it swaps the north pole with the +x point on the equator."),
        diagram("bloch-cardinal", "The six standard states on the Bloch sphere. Gates move the pointer between them."),
        table(
          ["Gate", "Rotation", "Effect on |0⟩", "Effect on |+⟩"],
          [
            ["X", "180° about x", "|1⟩ (bit flip)", "|+⟩ (unchanged)"],
            ["Z", "180° about z", "|0⟩ (unchanged)", "|−⟩ (phase flip)"],
            ["Y", "180° about y", "i|1⟩", "−i|−⟩"],
            ["H", "180° about the x+z axis", "|+⟩", "|0⟩"],
            ["S", "90° about z", "|0⟩", "|+i⟩"],
          ],
          "How a few common gates act on two standard states. Global phases such as the i and −i are physically irrelevant."
        ),
        p("The physical meaning is concrete. On a superconducting transmon, an X-type gate is a microwave pulse at the qubit frequency with the right duration (a π pulse). A Z rotation is often done without any pulse at all, by changing the reference phase used for later pulses, which makes it essentially free and perfectly accurate. On an ion, the same rotations are done with laser or microwave pulses. Different hardware, same mathematics."),
        example(
          "A three-gate circuit, tracked on the sphere",
          "Start with |0⟩ at the north pole. Apply H: the pointer moves to +x, giving |+⟩ = (|0⟩ + |1⟩)/√2.",
          "Apply S (a 90° turn about z): the pointer moves from +x to +y, giving |+i⟩ = (|0⟩ + i|1⟩)/√2. The probabilities are still 50/50.",
          "Apply H again. A Hadamard swaps the x and z axes and flips y, so the pointer goes from +y to −y. By algebra: H|+i⟩ = ((1 + i)/2)|0⟩ + ((1 − i)/2)|1⟩, which is the state |−i⟩ up to a global phase. Each outcome still has probability |1 ± i|²/4 = ½.",
          "So after this circuit a measurement in the standard basis is still a fair coin, yet the state is not |+⟩ any more: it sits on the −y axis. Probabilities in one basis do not describe the state, and you have to follow phases to follow the qubit."),
        C.xflip,
        C.hth,
      ],
    },
    {
      id: "no-own-state",
      heading: "A qubit that belongs to a pair has no state of its own",
      blocks: [
        p("Everything so far described a qubit that is, on its own, in a definite pure state. Real qubits are usually part of a bigger system, and that changes the picture in an important way."),
        p("Take two qubits in the Bell state (|00⟩ + |11⟩)/√2. The pair has a perfectly definite joint state. But if you ask what state the first qubit is in by itself, there is no pure state |ψ⟩ that describes it. Measured alone, it gives 0 or 1 with probability ½ each, in every basis you try. Its Bloch pointer is not on the sphere but at the centre. In the language of the density matrix, the first qubit is in the maximally mixed state I/2."),
        example(
          "Locating the pointer",
          "For the Bell state, the expectation values of the three Pauli measurements on the first qubit alone are ⟨X⟩ = 0, ⟨Y⟩ = 0, ⟨Z⟩ = 0.",
          "The Bloch vector has components (⟨X⟩, ⟨Y⟩, ⟨Z⟩) = (0, 0, 0): the centre of the ball.",
          "A pure state has a vector of length 1 (on the surface). A length below 1 signals a mixed state, either because of ignorance or, as here, because of entanglement with something else.",
          "The same shrinking happens when noise couples a qubit to its environment. Decoherence is exactly entanglement with parts of the world you are not tracking."
        ),
        p("This is a useful way to unify three ideas. Entanglement between two qubits, decoherence from the environment, and measurement are all cases where a qubit becomes correlated with something outside itself, and so loses a pure state of its own. The Level 5 lesson on density matrices develops this properly. For now, remember that the Bloch sphere is a picture of a single isolated qubit, and that the inside of the ball represents everything else."),
      ],
    },
    {
      id: "rabi",
      heading: "A real calibration experiment: Rabi oscillations",
      blocks: [
        p("The first thing an experimentalist does with a new qubit is a Rabi experiment, because it shows the qubit behaving as a controllable two-level system. Apply a resonant drive pulse of fixed amplitude and varying duration t, then measure in the computational basis, repeating many times at each duration."),
        p("If the drive rotates the Bloch pointer about an axis in the equatorial plane at angular rate Ω, the pointer starts at |0⟩ (north) and swings down towards |1⟩ (south) and back up. The probability of reading 1 after time t is"),
        math(["P(1) = sin²(Ωt / 2) = (1 − cos Ωt) / 2"], "Rabi oscillation of a resonantly driven qubit."),
        p("The qubit sits at |1⟩ when Ωt = π, which is a π pulse, the X gate. It sits on the equator when Ωt = π/2, a π/2 pulse, which makes an equal superposition much like a Hadamard. In practice, the oscillation slowly decays because of decoherence, and its envelope is itself a measurement of coherence."),
        example(
          "Calibrating a π pulse from data",
          "Suppose the measured P(1) first peaks at a pulse duration of 25 ns. A full swing from |0⟩ to |1⟩ is a π rotation, so Ωt = π at t = 25 ns, giving Ω = π / 25 ns ≈ 0.126 rad/ns, or a Rabi frequency Ω/2π = 20 MHz.",
          "A π/2 pulse then needs half the time, 12.5 ns, which gives P(1) = sin²(π/4) = 0.5.",
          "Now check the sensitivity. If the pulse is 2% too long (25.5 ns), the rotation angle is 1.02π, so P(1) = sin²(0.51π) = cos²(0.01π) ≈ 0.999. The population error is only about 10⁻³, but the pointer’s position is off by 0.02π ≈ 3.6°.",
          "Small calibration errors of this kind add up over hundreds of gates, which is why devices are recalibrated regularly and why gate quality is a daily engineering concern, not a fixed property."
        ),
        p("The same experiment, with different hardware to supply the drive, is performed on every platform in the table above, on superconducting circuits with microwave pulses and on ions or atoms with laser or microwave fields. That is the sense in which the qubit is an abstraction that many physical systems can implement."),
      ],
    },
    {
      id: "coherence",
      heading: "Coherence: T1, T2 and why qubits are short-lived",
      blocks: [
        p("A qubit is never perfectly isolated. Its environment, which includes the chip’s material, nearby electromagnetic fields, and even the control lines, is constantly interacting with it. The result is that the qubit loses the delicate features of its state on characteristic timescales. Two of those are measured on every device."),
        diagram("t1-decay", "Left: T1 decay of the excited-state population, P(t) = e^(−t/T1). Right: T2 dephasing of the Ramsey signal. After one T1 the excited population has fallen to about 37%."),
        h3("T1: energy relaxation"),
        p("Prepare the qubit in |1⟩, wait a time t, then measure. The probability that you still find 1 decays exponentially as e^(−t/T1). The time T1 is when it has fallen to 1/e, about 37%. T1 is limited by loss mechanisms such as defects in the materials, radiation and coupling to the control wiring."),
        h3("T2: dephasing"),
        p("Prepare an equal superposition, let the qubit sit for time t, then check how well the relative phase was preserved. The signal decays on a time T2. Energy relaxation itself destroys phase, so T2 can never exceed 2·T1, a bound stated in the Krantz et al. review. Slow fluctuations add extra dephasing. A Hahn echo, which flips the qubit halfway through the wait, cancels slow noise and gives a longer time, written T2E or T2-echo."),
        example(
          "What T1 means for a circuit",
          "Use the illustrative T1 = 85 µs from the review’s transmon example, and an idle wait of 20 µs, which is plausible during a mid-circuit readout.",
          "Probability that a |1⟩ survives: e^(−20/85) = e^(−0.235) ≈ 0.79. So 21% of excited states have already decayed during that wait.",
          "Wait 85 µs and the survival drops to e^(−1) ≈ 0.37. Wait 170 µs and it is e^(−2) ≈ 0.135.",
          "For a circuit lasting 1 µs (about twenty 50 ns two-qubit gates in sequence), the loss from T1 alone is about 1 − e^(−1/85) ≈ 1.2%. That is already a larger error than the best gate error rates reported on other platforms, which shows why coherence and gate time have to be judged together."
        ),
        callout("The ratio that matters", "Raw coherence time is not the figure of merit. What matters is T1 and T2 relative to the duration of the gates and the accuracy of those gates. A qubit with a 1 second coherence and 1 ms gates gives roughly 1,000 operations. A qubit with 100 µs coherence and 50 ns gates gives roughly 2,000."),
        p("Decoherence is not exotic. It is the same effect that makes a macroscopic object look classical: it interacts with so many environmental degrees of freedom that interference between its alternatives is washed out. A quantum computer is a machine built to delay that washing-out long enough to compute."),
      ],
    },
    {
      id: "no-cloning",
      heading: "The no-cloning theorem",
      blocks: [
        p("A classical bit can be copied freely: read it, then write it somewhere else. Quantum information cannot be copied in general. This is the no-cloning theorem, established in 1982 by Wootters and Zurek and independently by Dieks. It is a theorem, not an engineering limitation, and it has large consequences."),
        diagram("no-cloning", "A hypothetical copier would send any state |ψ⟩ together with a blank qubit to two copies |ψ⟩|ψ⟩. Linearity makes this impossible for non-orthogonal states."),
        h3("A short proof"),
        p("Suppose a single unitary operation U could copy any state: U(|ψ⟩|0⟩) = |ψ⟩|ψ⟩ for every |ψ⟩. Apply it to two different states |ψ⟩ and |φ⟩. Unitary operations preserve inner products, so the inner product before the operation equals the inner product after."),
        math(["Before:  ⟨ψ|φ⟩ ⟨0|0⟩ = ⟨ψ|φ⟩", "After:   ⟨ψ|φ⟩ ⟨ψ|φ⟩ = ⟨ψ|φ⟩²", "So   ⟨ψ|φ⟩ = ⟨ψ|φ⟩²,  which means ⟨ψ|φ⟩ = 0 or 1."]),
        p("An inner product of 1 means the states are the same, and 0 means they are orthogonal. Therefore a single machine can only copy states from a set that are all either identical or mutually orthogonal. For instance a copier works for |0⟩ and |1⟩ (that is just the classical case), but it cannot also copy |+⟩, because ⟨0|+⟩ = 1/√2, which is neither 0 nor 1."),
        example(
          "Why a ‘CNOT copier’ fails",
          "The CNOT gate, with the first qubit as control and the second prepared in |0⟩, maps |0⟩|0⟩ → |0⟩|0⟩ and |1⟩|0⟩ → |1⟩|1⟩. It looks like a copier.",
          "Feed it |+⟩ = (|0⟩ + |1⟩)/√2. By linearity the output is (|00⟩ + |11⟩)/√2, which is an entangled Bell state.",
          "A real copy would be |+⟩|+⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2, which is a different state.",
          "So CNOT copies the basis labels, as a classical copier would, but when given a superposition it creates entanglement instead of a copy. This is also the basic step in building entangled states."
        ),
        h3("Consequences"),
        ul(
          "Quantum error correction cannot use majority-vote copies. It spreads information into entangled codes instead, and extracts error syndromes without learning the encoded data.",
          "Quantum key distribution is secure in part because an eavesdropper cannot copy an unknown quantum state without disturbing it. Level 7 covers this.",
          "Quantum money and certain one-time programs are possible in principle because states cannot be duplicated.",
          "Debugging a quantum program on hardware is harder. You cannot inspect the state in the middle of a run without measuring it and so changing it."
        ),
        callout("What no-cloning does not forbid", "You can move a quantum state from one place to another, as in quantum teleportation, because the original is destroyed in the process. You can also copy a known state, since you can simply prepare it again, and you can copy classical information about a state, such as a measurement result. What is forbidden is copying an unknown state."),
      ],
    },
    {
      id: "metrics",
      heading: "How to judge the quality of a qubit",
      blocks: [
        p("Because every physical qubit is imperfect, the field has a standard set of figures of merit. When you read a hardware spec sheet or paper, look for these."),
        table(
          ["Metric", "What it measures", "Why it matters"],
          [
            ["T1", "Energy-relaxation time", "Sets how long a |1⟩ survives"],
            ["T2 (and T2-echo)", "Phase-coherence time, at most 2·T1", "Sets how long interference patterns survive"],
            ["Single-qubit gate error", "Chance a one-qubit gate goes wrong", "Usually the smallest error, the easiest to improve"],
            ["Two-qubit gate error", "Chance a two-qubit (entangling) gate goes wrong", "Typically the dominant error and the main bottleneck for error correction"],
            ["Readout error", "Chance of misreporting 0 or 1", "Affects every shot and every error-correction round"],
            ["Gate time", "Duration of an operation", "Together with T1 and T2 sets the usable circuit depth"],
            ["Connectivity", "Which qubit pairs can interact directly", "Poor connectivity forces extra swap operations"],
            ["Crosstalk and leakage", "Unwanted effects on neighbours and on levels outside the qubit", "Create correlated errors that are hard to correct"],
          ],
          "The usual figures of merit for physical qubits."
        ),
        p("From these you can estimate how large a circuit will work. As shown in the previous lesson, a circuit with N operations and error ε per operation succeeds with probability roughly e^(−εN). Doubling the gate error halves the number of operations you can afford at a given success probability. That is the arithmetic behind the race for better gates."),
        h3("Physical qubits versus logical qubits"),
        p("Everything above concerns physical qubits, the actual devices. A logical qubit is a more reliable qubit made out of many physical ones using an error-correcting code. The logical qubit has its own, much smaller error rate that falls as more physical qubits are devoted to it, provided the physical qubits are good enough. IBM’s published plan, for example, targets 200 logical qubits running 100 million operations by 2029. A statement about ‘qubits’ should always be read as physical or logical, and a figure for one says nothing about the other."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["A qubit holds 0 and 1 at the same time and so stores two bits", "It stores a state with two complex amplitudes, but measuring returns one bit. The amount of information you can retrieve from n qubits is at most n bits, a result called the Holevo bound (see the next lesson)."],
            ["A qubit is a tiny coin", "A coin has no phase and no entanglement. A qubit has both."],
            ["Superposition means we do not know the state", "In a superposition the state is known exactly. What is uncertain is the outcome of one particular measurement."],
            ["Qubits can be backed up", "Unknown quantum states cannot be copied (no-cloning)."],
            ["Longer coherence automatically means a better qubit", "Gate speed, gate accuracy, readout and scale matter as well."],
            ["All qubit types are interchangeable", "The same algorithm can run on any platform in principle, but overheads and error profiles differ widely."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A qubit is in the state (1/2)|0⟩ + (√3/2)|1⟩. What is the probability of reading 1, and what is θ?", "P(1) = 3/4 = 75%. cos(θ/2) = 1/2, so θ/2 = 60° and θ = 120°."],
          ["Give a pair of states that have the same computational-basis probabilities but are physically different.", "|+⟩ and |−⟩, or |0⟩ + i|1⟩ against |0⟩ − i|1⟩ (normalised). They differ in relative phase and are separated by a Hadamard or a suitable basis change."],
          ["A qubit has f = 6 GHz. At what temperature does hf = kT?", "T = hf/k = (6.626 × 10⁻³⁴ × 6 × 10⁹) / (1.381 × 10⁻²³) ≈ 0.288 K."],
          ["T1 = 100 µs. What fraction of |1⟩ states survive a 50 µs wait?", "e^(−50/100) = e^(−0.5) ≈ 0.61, so about 61%."],
          ["A qubit has T1 = 60 µs. What is the largest possible value of T2?", "T2 ≤ 2·T1 = 120 µs."],
          ["Show with inner products why |0⟩ and |+⟩ cannot both be copied by one device.", "Copying requires ⟨ψ|φ⟩ = ⟨ψ|φ⟩². With ⟨0|+⟩ = 1/√2 we would need 1/√2 = 1/2, which is false."],
          ["What does the CNOT gate do to |+⟩|0⟩, and why is that not a copy?", "It gives (|00⟩ + |11⟩)/√2, a Bell state. A copy would be |+⟩|+⟩, which has all four terms."],
          ["Why is a transmon built with unequally spaced levels?", "So that a pulse resonant with the 0 → 1 transition does not also drive 1 → 2. The spacing difference is the anharmonicity."],
          ["Why are single-qubit gate error and two-qubit gate error not interchangeable figures of merit?", "They measure different operations. Two-qubit gates are usually much worse and dominate the error budget of a circuit."]
        ),
      ],
    },
  ],
  refs: [
    { title: "A Quantum Engineer’s Guide to Superconducting Qubits", url: "https://arxiv.org/abs/1904.06560", publisher: "P. Krantz et al., arXiv:1904.06560 (Applied Physics Reviews)", note: "Opened 11 December 2026. (abstract and PDF). Checked: transmon design values used in this lesson; T2 can never be larger than 2T1; example T1 = 85 µs and echo T2 = 120 µs." },
    { title: "Limitations on quantum information (Basics of quantum information)", url: "https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/quantum-circuits/limitations-on-quantum-information", publisher: "IBM Quantum Learning", note: "Opened 11 December 2026. Checked: the no-cloning theorem, that it is impossible to create a perfect copy of an unknown quantum state; standard basis states can be cloned with a controlled-NOT, but |+⟩ cannot." },
    { title: "Quantum cloning", url: "https://arxiv.org/abs/quant-ph/0511088", publisher: "V. Scarani, S. Iblisdir, N. Gisin, A. Acín, Reviews of Modern Physics 77, 1225 (2005)", note: "Opened 11 December 2026. Abstract checked: the impossibility of perfectly copying an arbitrary quantum state. The review's history section, read for the no-cloning lesson on 10 December 2026, credits the 1982 proofs by Wootters and Zurek and by Dieks." },
    { title: "The Physical Implementation of Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0002077", publisher: "D. P. DiVincenzo, arXiv:quant-ph/0002077 (25 February 2000)", note: "Opened 11 December 2026. (abstract and PDF). Checked the five requirements, in the paper's words: a scalable physical system with well characterized qubits; initialization to a simple fiducial state; long relevant decoherence times, much longer than the gate operation time; a universal set of quantum gates; a qubit-specific measurement capability; plus two for communication, interconverting stationary and flying qubits and faithfully transmitting flying qubits." },
    { title: "Oxford physicists set new world record for qubit operation accuracy", url: "https://www.ox.ac.uk/news/2025-06-10-oxford-physicists-set-new-world-record-qubit-operation-accuracy", publisher: "University of Oxford, 10 June 2025", note: "Opened 11 December 2026. Checked: one error in 6.7 million operations (about 1.5 × 10⁻⁷) on a trapped calcium ion with microwave control; two-qubit gates around one error in 2,000 in the best demonstrations to date." },
    { title: "Accelerating towards fault tolerance: unlocking 99.99% two-qubit gate fidelity", url: "https://www.ionq.com/blog/accelerating-towards-fault-tolerance-unlocking-99-99-two-qubit-gate", publisher: "IonQ blog, October 21, 2025", note: "Opened 11 December 2026. Checked: an estimated two-qubit fidelity of 99.99%; technical paper released on arXiv; peer review not mentioned. Reported here as a vendor claim." },
    { title: "IBM Sets the Course to Build World’s First Large-Scale, Fault-Tolerant Quantum Computer", url: "https://newsroom.ibm.com/2025-06-10-IBM-Sets-the-Course-to-Build-Worlds-First-Large-Scale,-Fault-Tolerant-Quantum-Computer-at-New-IBM-Quantum-Data-Center", publisher: "IBM Newsroom, June 10, 2025", note: "Opened 11 December 2026. Checked: Starling to be delivered by 2029 in a new IBM Quantum Data Center in Poughkeepsie, New York; 200 logical qubits; 100 million quantum operations." },
  ],
};
