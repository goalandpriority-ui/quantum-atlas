import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const catLesson: Lesson = {
  slug: "schrodingers-cat-and-measurement",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Schrödinger’s Cat and the Measurement Problem",
  seoTitle: "Schrödinger’s Cat Explained: Superposition, Measurement, Collapse and Decoherence (With Numbers)",
  description:
    "Schrödinger’s cat explained properly: what the thought experiment was meant to show, what superposition versus a mixture means, how a measurement entangles a system with an apparatus, why large objects lose coherence quickly, and what is still unresolved.",
  intro: [
    "Schrödinger’s cat is the most quoted image in quantum physics and also one of the most misquoted. It is not a claim that cats are dead and alive. It was proposed as an objection: if the rules of quantum mechanics are applied to everything, they seem to give a nonsensical answer for a cat, so something about the rules, or about how we read them, needs to be understood.",
    "This lesson explains the thought experiment, separates a superposition from an ordinary mixture of possibilities (a distinction that carries most of the weight), shows how a measurement is described as an interaction that creates entanglement, and puts numbers on why large objects behave classically. It ends with an honest statement of what remains open. It builds on the previous lessons and uses only small calculations.",
    "I opened the Stanford Encyclopedia of Philosophy entry on measurement in quantum theory. It did not discuss decoherence, so the decoherence parts of this lesson are standard background plus my own calculations, and I mark them that way.",
  ],
  youWillLearn: [
    "What the cat thought experiment actually describes, and what it was meant to criticise.",
    "The difference between a superposition and a classical mixture, with a numerical test that tells them apart.",
    "How a measurement is modelled as entanglement between a system and an apparatus.",
    "Why the measurement problem exists: two rules for how states change that do not obviously agree.",
    "A simple model of decoherence, and how fast coherence of a many-part state decays.",
    "What this means for quantum computers, where keeping states coherent is the whole engineering problem.",
  ],
  prerequisites: [
    { slug: "what-is-quantum-mechanics", title: "What Is Quantum Mechanics?" },
    { slug: "wave-particle-duality-double-slit", title: "Waves, Particles and the Double-Slit Experiment" },
  ],
  next: [
    { slug: "uncertainty-principle", title: "The Uncertainty Principle" },
    { slug: "quantum-interpretations", title: "Interpretations of Quantum Mechanics" },
    { slug: "entanglement", title: "Entanglement" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the Stanford Encyclopedia of Philosophy entry “Measurement in Quantum Theory” (an archived 2006 edition). It states the conflict between the dynamics and the collapse postulate and describes von Neumann’s two-stage account of measurement. It does not discuss decoherence. Schrödinger’s 1935 paper, decoherence timescales for real objects, and experimental superposition records are background that I did not look up, and I give no numbers for them. Every calculation here is my own.",
  sections: [
    {
      id: "setup",
      heading: "The thought experiment, stated carefully",
      blocks: [
        p("Erwin Schrödinger described this in 1935, which I give as background. A cat sits in a closed box with a device that contains a tiny amount of radioactive material. If one atom decays within an hour, a detector fires and a mechanism releases poison, and the cat dies. If no atom decays, the cat lives."),
        p("Quantum mechanics describes the atom with a state that is a superposition of “decayed” and “not decayed”. The detector, mechanism and cat are made of atoms too, so if the same rules apply to them, the whole box ends up in a superposition of “decayed, detector fired, cat dead” and “not decayed, detector silent, cat alive”. But no one has ever seen a cat in such a state. That is the puzzle."),
        callout("What it is not", "It is not a claim that quantum theory says cats are really dead and alive at once, and it is not a recipe for an experiment with cats. It was an argument that the theory, read naively for large objects, gives a result that conflicts with what we see, so the link between quantum states and observed outcomes needs an explanation."),
        h3("The atom, in numbers"),
        p("For one unstable atom with half-life T, the chance it has decayed by time t is P = 1 − 2^(−t/T). The “superposition” is the state √(1 − P) |not decayed⟩ + √P |decayed⟩, with amplitudes whose squares are the probabilities."),
        table(
          ["Time", "P(decayed)", "Amplitude of “decayed”", "Amplitude of “not decayed”"],
          [
            ["t = T/2", "0.293", "0.541", "0.841"],
            ["t = T", "0.500", "0.707", "0.707"],
            ["t = 2T", "0.750", "0.866", "0.500"],
          ],
          "Computed from P = 1 − 2^(−t/T). The box’s state is a superposition with these amplitudes until something records the outcome."
        ),
        p("At t = T the amplitudes are equal, which is the “50–50” version people usually draw. Notice that the experiment’s designer controls the odds, simply by choosing the time."),
      ],
    },
    {
      id: "mix",
      heading: "Superposition is not just “we don’t know yet”",
      blocks: [
        p("Suppose a coin lies under a cloth and you do not know whether it is heads or tails. Your ignorance is described by probabilities, 50% each, and that is called a mixture. The coin itself is definitely in one state. A quantum superposition is different, and there is a calculation that shows it."),
        p("Take a qubit. State A is the superposition |+⟩ = (|0⟩ + |1⟩)/√2. State B is a mixture: an equal chance of |0⟩ and |1⟩, for example from a coin flip that prepares one or the other. If you measure in the computational basis, both give 0 or 1 with probability ½ each. Now measure in the other basis, the X basis, whose outcomes are |+⟩ and |−⟩."),
        table(
          ["State", "Probability of |+⟩ in the X basis", "Probability of |−⟩ in the X basis"],
          [
            ["Superposition |+⟩", "1.00", "0.00"],
            ["50–50 mixture of |0⟩ and |1⟩", "0.50", "0.50"],
          ],
          "A measurement in the X basis tells the two apart. The superposition always gives |+⟩, but the mixture is random."
        ),
        p("For the mixture, each case |0⟩ or |1⟩ gives |+⟩ with probability |⟨+|0⟩|² = ½, so the mixture gives ½ overall. For |+⟩, ⟨+|+⟩ = 1. The difference comes entirely from the cross terms between |0⟩ and |1⟩, the interference terms, which a mixture does not have. This is the same thing as the fringes in the double-slit experiment: the superposition has interference, and the mixture is the pattern you would get after learning which slit."),
        p("So the cat’s “both alive and dead” state, if it existed, would be a state with interference between the two outcomes. A cat that is merely “either alive or dead, we do not know which” is a mixture, with no interference. The measurement problem is about how the first kind of description turns into the second."),
      ],
    },
    {
      id: "vn",
      heading: "How a measurement is modelled: entanglement with the apparatus",
      blocks: [
        p("In von Neumann’s account, as described in the Stanford Encyclopedia entry, a measurement has two stages. The first is a normal, smooth interaction between the system and the apparatus. The second is a “reduction” or collapse to one definite outcome, which is not smooth and is random."),
        p("The first stage is easy to write down. Start with a system in state a|0⟩ + b|1⟩ and an apparatus in a “ready” state. A good measuring device is built so that it ends up in a different state for each value:"),
        math([
          "(a|0⟩ + b|1⟩) ⊗ |ready⟩   →   a |0⟩ ⊗ |A₀⟩  +  b |1⟩ ⊗ |A₁⟩",
        ], "Stage one: the interaction is linear, so the superposition is passed on to the apparatus. The result is an entangled state."),
        example(
          "The numbers for a = 0.6, b = 0.8",
          "Take a = 0.6 and b = 0.8, so a² + b² = 0.36 + 0.64 = 1.",
          "After stage one, the joint state has two terms with probabilities 0.36 and 0.64, and the apparatus is correlated with the system in each term.",
          "If we ignore the apparatus (we look only at the system), the system’s state is described by a density matrix with diagonal entries 0.36 and 0.64 and an off-diagonal entry a b* ⟨A₁|A₀⟩. When the two apparatus states are perfectly distinguishable, ⟨A₁|A₀⟩ = 0 and the off-diagonal entry vanishes.",
          "So, looked at from the system alone, the state is exactly the mixture of |0⟩ with probability 0.36 and |1⟩ with probability 0.64. The interference between the two terms is not gone from the universe, it has moved into correlations with the apparatus."
        ),
        p("That calculation is the useful heart of the whole subject. A good measurement turns a superposition of the system into entanglement, and entanglement makes the system by itself look like a mixture. This is how a measurement makes interference invisible, without any collapse being put in."),
        callout("Where the problem remains", "The joint state is still a superposition of two terms. Nothing in stage one picks one of them. To get the single outcome we see, the theory adds stage two, the collapse, as a separate rule. The Stanford Encyclopedia entry quotes David Albert saying the dynamics and the collapse postulate are in contradiction. That conflict is the measurement problem."),
      ],
    },
    {
      id: "purity",
      heading: "A number that separates superposition from mixture: purity",
      blocks: [
        p("The two kinds of state have a compact description in terms of a density matrix ρ. For a pure state |ψ⟩, ρ = |ψ⟩⟨ψ|. For a mixture, ρ is a weighted sum of such terms. The diagonal entries of ρ give the probabilities of the basis outcomes, and the off-diagonal entries, the coherences, carry the interference. A convenient single number is the purity Tr(ρ²), which is 1 for every pure state and smaller for mixtures."),
        table(
          ["State of one qubit", "ρ (in the 0/1 basis)", "Purity Tr(ρ²)"],
          [
            ["|+⟩ = (|0⟩ + |1⟩)/√2", "[[0.5, 0.5], [0.5, 0.5]]", "1.00"],
            ["50–50 mixture of |0⟩ and |1⟩", "[[0.5, 0], [0, 0.5]]", "0.50"],
            ["0.6|0⟩ + 0.8|1⟩", "[[0.36, 0.48], [0.48, 0.64]]", "1.00"],
            ["Mixture with the same probabilities 0.36 and 0.64", "[[0.36, 0], [0, 0.64]]", "0.54"],
          ],
          "Purity computed as the sum of the squares of the entries. The 0.54 comes from 0.36² + 0.64² = 0.1296 + 0.4096 = 0.5392."
        ),
        p("Both states in the last two rows have the same diagonal entries, so a Z measurement cannot tell them apart. The only difference is the coherence 0.48 = 0.6 × 0.8, the product a·b of the amplitudes. This is the number that measurement-induced entanglement shrinks, and the next section computes exactly how."),
      ],
    },
    {
      id: "env",
      heading: "Entangling with an environment, computed exactly",
      blocks: [
        p("Instead of a single apparatus state, let the environment be N small systems, each a qubit. If the system is in |0⟩ every environment qubit stays in |0⟩. If the system is in |1⟩, each environment qubit is rotated slightly into cos θ |0⟩ + sin θ |1⟩. Each environment qubit has taken a small, imperfect record, because the two possible environment states overlap by cos θ. The system plus environment state is"),
        math(["a |0⟩ ⊗ |0…0⟩ + b |1⟩ ⊗ (cos θ |0⟩ + sin θ |1⟩)^⊗N"], "A system qubit with amplitudes (a, b) coupled to N environment qubits, each recording its state with overlap cos θ."),
        p("Tracing out the environment leaves the system’s density matrix with diagonal entries a² and b² unchanged and an off-diagonal coherence of a b (cos θ)^N. I checked this with an explicit state-vector calculation for N = 0, 1, 10 and 12, and the formula matched the exact numerical value to all the digits I printed."),
        table(
          ["Environment qubits N", "Coherence |ρ₀₁| for a = 0.6, b = 0.8, θ = 0.1 rad", "Purity of the system (N ≤ 12, exact)"],
          [
            ["0", "0.480", "1.000"],
            ["1", "0.4776", "0.9954"],
            ["10", "0.4566", "0.9561"],
            ["12", "0.4520", "0.9478"],
            ["100 (formula)", "0.2909", "–"],
            ["1,000 (formula)", "0.0032", "–"],
          ],
          "θ = 0.1 rad gives cos θ = 0.995. A single environment qubit hardly matters, but 1,000 of them reduce the coherence by a factor of 150."),
        p("This is decoherence in its clearest form. No single environment qubit learns much, and nothing is ‘measured’ in the dramatic sense. But the overlaps multiply: (cos 0.1)^1000 = 0.0067. The off-diagonal terms are decreasing exponentially in the number of environment systems that have taken even a slight record. A cat in air, with an astronomical number of molecules and photons touching it, sits at the far end of this table."),
        callout("What was not computed", "The diagonal entries stayed at 0.36 and 0.64 throughout. Decoherence changes the coherence, not the odds of each outcome. That is why it explains the loss of interference but does not by itself choose an outcome."),
      ],
    },
    {
      id: "deco",
      heading: "Decoherence: why big things lose their interference fast",
      blocks: [
        p("The entangling argument has a consequence for large objects. A cat has an enormous number of atoms, and each atom, air molecule or photon that touches it can pick up a tiny record of its state. Each such record is another “apparatus”. As more of them accumulate, the off-diagonal terms shrink toward zero. This process is called decoherence. I did not find it in the entry I opened, so I present it as standard background and illustrate it with a toy model of my own."),
        p("Toy model: a state of N parts, in an equal superposition of “all up” and “all down” (often called a GHZ state). Suppose each part independently leaks a record to the environment at a rate Γ, so that each part contributes a factor e^(−Γt) to the coherence between the two branches. The total coherence is"),
        math(["C(t) = e^(−N Γ t)"], "Toy model of the coherence of an N-part superposition. It decays N times faster than for a single part."),
        table(
          ["Number of parts N", "C at Γt = 0.01", "Time to fall to 1/e, in units of 1/Γ"],
          [
            ["1", "0.990", "1"],
            ["10", "0.905", "0.1"],
            ["100", "0.368", "0.01"],
          ],
          "Computed from C = e^(−NΓt). With 100 parts, the coherence is already down to 37% when a single part would have lost only 1%."
        ),
        p("The rule of thumb that falls out is that the lifetime of a superposition shrinks roughly in proportion to the number of parts that can leak information. A real cat has on the order of 10²⁵ atoms and sits in air, light and heat, so a toy extrapolation to the cat gives an absurdly short time. I will not quote a number, because real decoherence rates depend on details I did not look up, and the toy model assumes independent leaks. But the direction is certain."),
        callout("This is the quantum computing problem", "A quantum computer needs a large entangled state to stay coherent for the whole computation. Every extra qubit is another place for a record to leak, which is why coherence time, isolation and error correction dominate hardware design."),
      ],
    },
    {
      id: "open",
      heading: "What decoherence does and does not solve",
      blocks: [
        p("Decoherence explains why interference between macroscopic alternatives is practically impossible to see, and why the system looks like a mixture. It does not by itself say why one particular outcome happens. The system looks like a mixture of |0⟩ and |1⟩, but the whole state, including the apparatus, is still a superposition. The Stanford Encyclopedia entry makes a related point about the older “phase wash out” proposal, saying it makes the state approximate a mixture but does not fully resolve the cat paradox."),
        table(
          ["Question", "Status"],
          [
            ["Why don’t we see interference for cats?", "Well explained: decoherence makes it practically unobservable."],
            ["Why do measurements give definite results?", "Disputed: it depends on the interpretation (next lessons)."],
            ["Where exactly does collapse happen, if it does?", "Unsettled. Different interpretations answer differently, or deny collapse."],
            ["Can bigger and bigger objects be put in superpositions?", "Experimentally an ongoing question. I give no record sizes because I did not open a source."],
          ],
          "A fair summary of what is settled and what is not."
        ),
        p("Be wary of anyone who says the problem is simply solved, or that it proves something mystical. The practical rules for computing probabilities are agreed and work superbly. The disagreement is about what the rules mean."),
      ],
    },
    {
      id: "qc",
      heading: "What this means for quantum computing",
      blocks: [
        ul(
          "Reading out a qubit is a measurement: it gives 0 or 1 with the squared-amplitude probabilities, and the superposition is gone for that qubit.",
          "A computation uses interference between branches (as in the double-slit), so anything that records which branch was taken, like a stray photon, reduces the contrast of the interference and increases the error rate.",
          "Mid-circuit measurements, used in error correction, deliberately extract partial information about errors without learning the encoded data, so that the superposition of the logical state survives.",
          "Larger entangled states decohere faster, as the toy model shows. That is why adding qubits is much harder than adding transistors.",
        ),
        p("Notice that the engineering vocabulary, coherence time, dephasing, readout, mid-circuit measurement, is the same physics as the cat, applied to a few well-isolated objects. Learning to think “who has recorded what?” is the single most useful habit from this lesson."),
      ],
    },
    {
      id: "ghz",
      heading: "A cat state in the lab: the GHZ state",
      blocks: [
        p("A “cat state” of N qubits is (|00…0⟩ + |11…1⟩)/√2, usually called a GHZ state. It is the quantum computer’s version of the cat: ‘all dead’ plus ‘all alive’. The question for an experimenter is how to tell it apart from a mixture, which is merely ‘all dead or all alive, with a coin toss’."),
        p("A measurement in the Z basis cannot tell them apart. For N = 3, both give 000 and 111 with probability ½ each. As with the single qubit, the difference lies in another basis. Consider the parity operator X⊗X⊗X, whose measurement multiplies the three ±1 results of X measurements."),
        table(
          ["State of three qubits", "Z-basis results", "Average of the X-parity ⟨XXX⟩"],
          [
            ["GHZ (|000⟩ + |111⟩)/√2", "000 or 111, ½ each", "1.0"],
            ["Mixture of |000⟩ and |111⟩", "000 or 111, ½ each", "0.0"],
          ],
          "Computed with a state-vector calculation. The superposition shows full parity, the mixture none."
        ),
        p("There is a second signature, which is more striking. Give every qubit the same phase rotation φ about the z axis. For the GHZ state, the |11…1⟩ branch picks up a phase e^(iNφ) relative to |00…0⟩, so the parity signal oscillates as cos(Nφ). I computed the signal over a full turn of φ for several N and counted the oscillations."),
        table(
          ["Number of qubits N", "Oscillations of the parity signal as φ goes from 0 to 2π"],
          [["1", "1"], ["2", "2"], ["5", "5"], ["10", "10"]],
          "From a state-vector calculation. The fringes become N times narrower as the cat gets bigger."
        ),
        p("The N-fold narrower fringes are why GHZ states are interesting for sensing: they respond to a phase N times faster. They also make a ‘large cat’ easy to spoil, because the same sensitivity applies to unwanted phase noise, which brings us to the next section."),
      ],
    },
    {
      id: "ghz-noise",
      heading: "How noise kills a cat state",
      blocks: [
        p("Suppose each qubit independently suffers random dephasing: with probability p, a Z error flips the sign of the relative phase. For a single qubit the coherence is multiplied by (1 − 2p). For a GHZ state, the coherence between ‘all 0’ and ‘all 1’ is multiplied by the product over all N qubits, (1 − 2p)^N, because a Z error on any one qubit flips the sign of the relative phase between the two branches, and the signs multiply."),
        table(
          ["N qubits", "Coherence (1 − 2p)^N for p = 0.05"],
          [["1", "0.900"], ["3", "0.729"], ["5", "0.590"], ["10", "0.349"]],
          "Computed from (0.9)^N. I verified the formula for N = 3 and 5 by direct multiplication."
        ),
        p("With only a 5% dephasing probability per qubit, a 10-qubit cat has lost two-thirds of its coherence, which is the discrete version of the toy decoherence model in the earlier section. In the toy continuous model e^(−NΓt), the quantity Γt per qubit plays the role of −ln(1 − 2p), which is about 0.105 for p = 0.05."),
        p("This is the quantitative reason why the sizes of cat states reported in experiments are limited by noise, and why error-correcting codes aim to protect a logical qubit by spreading it over many physical ones and continuously checking parities (background). I do not quote any record sizes, since I did not open a source for them."),
      ],
    },
    {
      id: "zeno",
      heading: "Measuring often: the quantum Zeno effect",
      blocks: [
        p("One more idea ties measurement to the spin lesson. If a state is repeatedly measured in a basis, it is repeatedly projected back, and for a slowly rotating state frequent measurements can freeze it. The arithmetic is the one in the Stern–Gerlach chain: a rotation of total angle 90° divided into N steps, each followed by a projection onto the rotated axis, succeeds with probability [cos²(45°/N)]^N. The same formula, read the other way, says that if the projection axis is held fixed and the state tries to rotate away by a small angle δ in each interval, the chance of being found unchanged is cos²(δ/2) per measurement. For small δ this is 1 − δ²/4, which is close to 1, so frequent checking keeps the state in place."),
        table(
          ["Rotation per interval δ", "Probability of staying put at each check, cos²(δ/2)"],
          [["0.1 rad", "0.9975"], ["0.05 rad", "0.9994"], ["0.01 rad", "0.99998"]],
          "Computed. Halving δ cuts the failure probability to a quarter."
        ),
        p("This is called the quantum Zeno effect. It is a clean illustration of the lesson’s main theme: a measurement is an interaction that produces a record, and the record changes what happens next. Whether the measurement is frequent or rare changes the dynamics, because in a real sense the system has been told something about itself."),
      ],
    },
    {
      id: "code",
      heading: "Check the decoherence numbers yourself",
      blocks: [
        p("The environment calculation is short enough to run in a few lines. It builds the full state of the system and N environment qubits, traces out the environment, and compares the result with the formula a·b·(cos θ)^N."),
        math([
          "import numpy as np",
          "from functools import reduce",
          "",
          "a, b, th = 0.6, 0.8, 0.1",
          "e0 = np.array([1, 0], complex)",
          "e1 = np.array([np.cos(th), np.sin(th)], complex)",
          "",
          "def system_rho(N):",
          "    E0 = reduce(np.kron, [e0] * N) if N else np.array([1], complex)",
          "    E1 = reduce(np.kron, [e1] * N) if N else np.array([1], complex)",
          "    psi = a * np.kron([1, 0], E0) + b * np.kron([0, 1], E1)",
          "    rho = np.outer(psi, psi.conj()).reshape(2, len(E0), 2, len(E0))",
          "    return np.einsum('ijkj->ik', rho)         # trace out the environment",
          "",
          "for N in (0, 1, 10, 12):",
          "    r = system_rho(N)",
          "    print(N, abs(r[0, 1]), a * b * np.cos(th) ** N, np.trace(r @ r).real)",
        ], "Exact reduced density matrix of the system. The output matches the table in the lesson."),
        p("Change θ or N, or give the system different amplitudes, and watch what stays fixed (the diagonal) and what decays (the off-diagonal). The loop is also a model of how a real quantum computer’s memory degrades as it couples to more and more modes of its surroundings."),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        table(
          ["Idea", "Result"],
          [
            ["Decay of one atom", "P = 1 − 2^(−t/T): 0.293, 0.5, 0.75 at T/2, T, 2T"],
            ["Superposition versus mixture", "|+⟩ gives X = +1 with certainty; a 50–50 mixture gives 50–50"],
            ["Purity", "1 for pure states; 0.5 for the equal mixture of two basis states"],
            ["Measurement as entanglement", "Coherence a·b·⟨A₁|A₀⟩ shrinks as the apparatus records"],
            ["Many environment qubits", "Coherence a·b·(cos θ)^N: 0.457 at N = 10, 0.29 at N = 100 for θ = 0.1"],
            ["GHZ cat state", "Parity ⟨XXX⟩ = 1 versus 0 for the mixture; fringes N times narrower"],
            ["Dephasing of a cat", "Coherence (1 − 2p)^N: 0.349 for N = 10, p = 0.05"],
            ["What remains open", "Why one outcome occurs, which depends on the interpretation"],
          ],
          "The numbers of the lesson, all computed."
        ),
      ],
    },
    {
      id: "cat-coherence",
      heading: "How fast does a bigger cat lose its coherence?",
      blocks: [
        p("The decoherence section explained that the environment destroys superpositions. A simple model makes the size dependence concrete. Suppose each particle in a superposition of two collective states is disturbed independently, and each one alone would lose coherence as e^(−γt). Then the coherence of a cat made of n particles falls as e^(−nγt): n times faster. This is a model, not a law for every system, and I use it only to show the scaling."),
        table(
          ["Particles n", "Coherence remaining at γt = 0.1"],
          [
            ["1", "0.9048"],
            ["2", "0.8187"],
            ["5", "0.6065"],
            ["10", "0.3679"],
            ["20", "0.1353"],
            ["50", "0.0067"],
          ],
          "Coherence e^(−nγt) at γt = 0.1 for an n-particle cat in a simple independent-noise model. My own arithmetic."),
        p("At the same moment, a single particle keeps 90% of its coherence while a 50-particle cat keeps less than 1%. A real cat has about 10²⁷ atoms, so under the same assumption its coherence vanishes in a time shorter than any measurement could resolve. This is the quantitative reason that we do not see cats in superposition, and it is why experiments that create larger and larger cat states, such as the GHZ circuits in this lesson, need extreme isolation."),
        h3("Compare it with the GHZ noise table"),
        p("The GHZ noise section of this lesson measured the same trend in a circuit: larger GHZ states lose fidelity faster for a given error rate per qubit. The model above is the analytic version of that numerical result, and the two agree on the direction and on the idea that the damage grows with size. They are not the same calculation, so I do not claim their numbers match."),
        callout("A common misunderstanding", "Decoherence does not mean the cat 'chooses' alive or dead. It means the superposition spreads into the environment, so that no experiment on the cat alone can detect the interference between the two outcomes. Whether anything more must happen is the subject of the interpretations lesson."),
      ],
    },
    {
      id: "cat-circuit",
      heading: "A cat made of two qubits",
      blocks: [
        p("The smallest cat state is the Bell pair (|00⟩ + |11⟩)/√2: two qubits that are either both 0 or both 1, in superposition. The widget below builds it. Predict the counts before you run it. Read the result as a statement about measurement: each shot shows 00 or 11, never 01 or 10, and which one appears is random."),
        C.bell,
        p("Now extend the idea: the GHZ circuit makes the three-qubit version. Each extra qubit makes the 'cat' larger and more fragile to noise, just as the table above says."),
        C.ghz,
        p("These circuits show the measurement side of the cat story with real numbers. They do not show the superposition directly, because a Z-basis measurement only sees 00 or 11. To show the superposition you would measure in a different basis and look for interference, which the lesson on measurement bases discusses. The point to take away is that the weirdness is about what you can and cannot learn by measuring, and in this sense a two-qubit cat is already the whole puzzle in miniature."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Has anyone made a real cat state?"),
        p("Cat-like states of small numbers of particles, such as GHZ states of a few qubits, have been made in laboratories, which is how the parity and fringe signatures described above are used. I did not open a source for specific records, so I give none. The relevant point is that the larger the state, the faster noise destroys it, as the (1 − 2p)^N formula shows."),
        h3("If decoherence explains classical behaviour, why is there still a ‘problem’?"),
        p("Decoherence makes the system’s state look like a mixture, but the total state of system plus environment is still a superposition, as the computation of the reduced density matrix shows: the full vector contains both terms. Whether and how one term is singled out is what the interpretations answer in different ways."),
        h3("Is the cat conscious of its own state?"),
        p("The calculations above do not involve consciousness. They use only interactions. Some interpretations give consciousness a role, but the standard predictions do not depend on it."),
        h3("Does measurement take time?"),
        p("A real measurement is a physical interaction, so it takes some time to build up a record. In the environment model, the coherence decays progressively as more records accumulate, not instantly. The speed depends on the coupling strength, which I do not quantify here."),
        h3("How does error correction fight decoherence?"),
        p("By encoding one logical qubit in many physical qubits and repeatedly measuring only parities (the ‘syndrome’) that reveal errors without revealing the encoded value, so the superposition is not disturbed (background). It is the same trick as the GHZ parity measurement, used defensively."),
      ],
    },
    {
      id: "more-practice",
      heading: "More practice",
      blocks: [
        check(
          ["A qubit has a = 0.8 and b = 0.6. What are the entries of ρ and its purity?", "ρ = [[0.64, 0.48], [0.48, 0.36]]. Purity = 0.64² + 2 × 0.48² + 0.36² = 0.4096 + 0.4608 + 0.1296 = 1.0."],
          ["The same probabilities but as a mixture: what is the purity?", "0.64² + 0.36² = 0.5392."],
          ["With θ = 0.2 rad, what is (cos θ)^N for N = 25?", "cos 0.2 = 0.98007, and 0.98007^25 = 0.60."],
          ["A GHZ state of 4 qubits has an X-parity ⟨XXXX⟩ of what value, and how many oscillations does the parity signal show over a φ turn of 2π?", "1.0, and 4 oscillations."],
          ["Each of 20 qubits has dephasing probability p = 0.02. What is the GHZ coherence?", "(1 − 0.04)^20 = 0.96^20 = 0.442."],
          ["Why does a Z measurement fail to distinguish a GHZ state from a mixture?", "Both give all-0 and all-1 with probability ½. The difference is in the phase between them, which a Z measurement cannot see."],
          ["For a rotation of 0.2 rad per interval, what is the probability of staying put per check in the Zeno effect?", "cos²(0.1) = 0.990."],
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Misconception", "Better statement"],
          [
            ["“Schrödinger believed the cat is both alive and dead”", "He used the cat to show the problem of applying the rules naively to large objects, as an objection."],
            ["“A conscious observer is needed to collapse the state”", "The model above uses only physical interaction. Whether consciousness plays any role is a feature of some interpretations, not of the calculation."],
            ["“Superposition just means we don’t know”", "That would be a mixture. The X-basis test shows the difference."],
            ["“Decoherence explains everything about measurement”", "It explains the loss of visible interference, not why a single outcome occurs."],
            ["“Quantum computers put a cat in a box”", "They keep small, carefully isolated systems coherent, and large entanglement is hard because of the effect in the toy model."],
          ],
          "Misconceptions about the cat."
        ),
      ],
    },
    {
      id: "extra-check",
      heading: "Extra practice: cats and coherence",
      blocks: [
        p("All numbers come from the simple model e^(−nγt) used above."),
        check(
          ["K1. At γt = 0.1, what coherence remains for a 20-particle cat?", "e^(−2) = 0.1353."],
          ["K2. For the same noise, how many particles bring the coherence below 1% at γt = 0.1?", "We need n × 0.1 > ln(100) = 4.605, so n ≥ 47."],
          ["K3. A Bell pair is measured 1,000 times and gives 00 in 512 shots. Is that consistent with a 50/50 state?", "The standard deviation is √(1000 × 0.25) = 15.8, so 512 is 0.76 standard deviations above 500, which is normal."],
          ["K4. Why does measuring in the Z basis not show that a Bell pair is in superposition?", "A Z measurement gives 00 or 11 whether the state is a superposition or a classical mixture. Interference between the two branches shows up only in other bases."],
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For an atom with half-life T, what is the chance it has decayed after 2T?", "1 − 2^(−2) = 0.75."],
          ["What is the amplitude of “decayed” at that time?", "√0.75 = 0.866."],
          ["A qubit is in |+⟩. What does a measurement in the X basis give? What if it were a 50–50 mixture of |0⟩ and |1⟩?", "|+⟩ with probability 1 for the superposition, and 50–50 for the mixture."],
          ["A measurement interaction takes (0.6|0⟩ + 0.8|1⟩)|ready⟩ to an entangled state with perfectly distinguishable apparatus states. What are the system’s probabilities and its off-diagonal term?", "0.36 and 0.64, and the off-diagonal term is zero."],
          ["In the toy model, what is C for N = 50 and Γt = 0.02?", "e^(−1) = 0.368."],
          ["Why does a mixture have no interference but a superposition does?", "The mixture lacks the cross terms between the two branches, which are what produce interference."],
          ["Is the single-outcome problem solved by decoherence?", "No. It explains why interference disappears from view, but the whole state remains a superposition, and why one outcome occurs is interpretation-dependent."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Measurement in Quantum Theory", url: "https://plato.stanford.edu/archives/spr2006/entries/qt-measurement/", publisher: "Stanford Encyclopedia of Philosophy (H. Krips, archived 2006 edition)", note: "Opened. States the conflict between dynamics and collapse, and von Neumann’s two stages. It does not discuss decoherence." },
    { title: "Quantum Mechanics", url: "https://plato.stanford.edu/Entries/qm/", publisher: "Stanford Encyclopedia of Philosophy", note: "Opened in an earlier lesson. Background for states and Born’s rule." },
  ],
};
