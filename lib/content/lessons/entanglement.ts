import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const entanglementLesson: Lesson = {
  slug: "entanglement",
  level: 2,
  levelTitle: "Core Principles",
  title: "Entanglement",
  seoTitle: "Quantum Entanglement Explained: Bell States, the CHSH Inequality and Experiments",
  description:
    "What entanglement is and is not: product versus entangled states, the four Bell states, how to make one, correlations in every basis, why it cannot send signals, the CHSH inequality with its classical and quantum bounds, the Nobel-recognised experiments, and entanglement as a computing resource.",
  intro: [
    "Entanglement is the second pillar of quantum computing. It is the property that lets a group of qubits have a joint state that cannot be broken into separate states of the individual qubits. It is also the property that most often gets exaggerated, so this lesson is careful about what it says and does not say.",
    "We start with a test you can apply to any two-qubit state. We build the standard entangled states and the circuit that makes them. We show that entanglement gives correlations that no local classical model can reproduce, and prove the classical limit in a few lines. We then look at the experiments that confirmed the prediction, the 2022 Nobel Prize recognition for them, and how entanglement is used in quantum protocols and algorithms.",
    "You should know tensor products from the Level 0 lesson, and the idea of superposition from the previous lesson.",
  ],
  youWillLearn: [
    "How to tell whether a two-qubit pure state is a product state or entangled.",
    "The four Bell states and the H plus CNOT circuit that creates them.",
    "Why measuring one half of an entangled pair gives correlated results in every basis, yet cannot send a message.",
    "What the Einstein–Podolsky–Rosen argument claimed, and what Bell’s theorem changed.",
    "The CHSH inequality: why local models obey S ≤ 2 and quantum mechanics reaches 2√2.",
    "What the experiments by Clauser, Aspect, Zeilinger and the 2015 loophole-free test by Hensen, Hanson and colleagues established, with numbers.",
    "How entanglement is quantified and how it is used as a resource.",
  ],
  prerequisites: [
    { slug: "multi-qubit-systems-tensor-products", title: "Multi-Qubit Systems & Tensor Products" },
    { slug: "superposition", title: "Superposition" },
  ],
  next: [
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-teleportation-lesson", title: "Quantum Teleportation" },
    { slug: "density-matrices-mixed-states", title: "Density Matrices & Mixed States" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "The explanations and calculations are written for this site, and the CHSH values, entropies and gate identities were checked by direct computation. Each reference below was opened on 13 December 2026, and the note on each says what was checked there. Bell's 1964 paper and the CHSH paper are not listed because they were not opened; the statements about them on this page are the standard textbook forms and are not quoted from them. Foundations of quantum mechanics is a field with open interpretive questions, and this page stays with experimentally settled facts.",
  sections: [
    {
      id: "definition",
      heading: "Product states and entangled states",
      blocks: [
        p("Two qubits A and B have a four-dimensional joint state space. Some joint states are product states: they can be written as a state of A times a state of B, |ψ⟩ = |a⟩ ⊗ |b⟩. Each qubit then has its own definite state, and what you do to one does not change the statistics of the other. A state that cannot be written this way is entangled."),
        p("This is a statement about the structure of the joint state, not about distance or interaction. Entangled qubits may be centimetres or kilometres apart. What defines them as entangled is that the whole state contains more information than the two parts do, and some of that information is stored in the correlations between them."),
        h3("A test you can compute"),
        p("Write a general two-qubit pure state as a_{00}|00⟩ + a_{01}|01⟩ + a_{10}|10⟩ + a_{11}|11⟩. It is a product state exactly when the determinant a_{00}·a_{11} − a_{01}·a_{10} is zero. The reason is that a product state has amplitudes a_{jk} = x_j·y_k, and then a_{00}a_{11} = x_0y_0x_1y_1 = a_{01}a_{10}."),
        example(
          "Applying the determinant test",
          "State 1: |++⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩). All four amplitudes are ½, so a₀₀a₁₁ − a₀₁a₁₀ = ¼ − ¼ = 0. It is a product state, namely |+⟩ ⊗ |+⟩.",
          "State 2: (|00⟩ + |11⟩)/√2. Here a₀₀ = a₁₁ = 1/√2 and a₀₁ = a₁₀ = 0, so the determinant is ½ − 0 = ½. Not zero, so the state is entangled.",
          "State 3: (|00⟩ + |01⟩ + |10⟩)/√3. The determinant is 0 − 1/3 = −1/3, so it is entangled even though it ‘looks’ like a sum of three terms.",
          "State 4: |00⟩ + |01⟩ is not normalised, but its determinant is 0·0 − 1·0 = 0. It equals |0⟩ ⊗ (|0⟩ + |1⟩), a product state.",
          "The bigger the size of the determinant (its maximum for a normalised state is ½), the more entangled the state."
        ),
        callout("A common trap", "A state with many terms is not automatically entangled, and a state with two terms is not automatically a superposition of separate things. Always check the determinant, or the Schmidt rank explained later in this lesson."),
      ],
    },
    {
      id: "bell-states",
      heading: "The four Bell states and how to make one",
      blocks: [
        p("The most important entangled states are the four Bell states, which are maximally entangled and form an orthonormal basis of the two-qubit space."),
        table(
          ["Name", "State", "Z-basis outcomes", "Correlation"],
          [
            ["Φ⁺", "(|00⟩ + |11⟩)/√2", "00 or 11, each ½", "Equal"],
            ["Φ⁻", "(|00⟩ − |11⟩)/√2", "00 or 11, each ½", "Equal in Z, opposite in X"],
            ["Ψ⁺", "(|01⟩ + |10⟩)/√2", "01 or 10, each ½", "Opposite in Z, equal in X"],
            ["Ψ⁻", "(|01⟩ − |10⟩)/√2", "01 or 10, each ½", "Opposite in every basis (the singlet)"],
          ],
          "The Bell states. Each qubit alone looks completely random, but the pair is perfectly correlated."
        ),
        p("The standard way to make Φ⁺ uses two gates. Start with |00⟩. Apply a Hadamard to the first qubit, producing (|0⟩ + |1⟩)/√2 ⊗ |0⟩. Then apply a CNOT with the first qubit as control and the second as target. The CNOT flips the target only when the control is 1, so the term |10⟩ becomes |11⟩."),
        diagram("bell-circuit", "The Bell-state circuit. H creates a superposition on the control qubit, and CNOT copies its basis value onto the target, tying the two together."),
        example(
          "Tracking the amplitudes",
          "Start: |00⟩.",
          "After H on qubit 1: (|00⟩ + |10⟩)/√2. This is still a product state: (|0⟩ + |1⟩)/√2 ⊗ |0⟩.",
          "After CNOT: (|00⟩ + |11⟩)/√2. The determinant is ½, so the state is now entangled.",
          "The other three Bell states come from applying X, Z or both to one qubit of Φ⁺: X gives Ψ⁺, Z gives Φ⁻, and ZX gives Ψ⁻ (up to a global phase).",
          "This is exactly the encoding step of superdense coding."
        ),
        p("Notice that the entangling step is the CNOT, a two-qubit gate. Single-qubit gates alone can never turn a product state into an entangled one, because they act on each qubit separately. Every entangled state in a circuit is created by at least one two-qubit gate, which is why two-qubit gate quality is the central figure of merit for hardware."),
        C.bell,
        C.ghz,
      ],
    },
    {
      id: "correlations",
      heading: "Correlations in every basis",
      blocks: [
        p("Measure both qubits of Φ⁺ in the Z basis. The outcomes are 00 or 11, each with probability ½. Looking at the first qubit alone, you see a perfectly random bit. The second qubit alone is also random. Yet they always agree."),
        p("That would not be surprising if it were the only correlation, since two coins glued together would do the same. The surprising part is that the agreement persists in other bases."),
        example(
          "Measuring Φ⁺ in the X basis",
          "Rewrite |00⟩ + |11⟩ in the X basis. Use |0⟩ = (|+⟩ + |−⟩)/√2 and |1⟩ = (|+⟩ − |−⟩)/√2.",
          "|00⟩ = ½(|++⟩ + |+−⟩ + |−+⟩ + |−−⟩) and |11⟩ = ½(|++⟩ − |+−⟩ − |−+⟩ + |−−⟩).",
          "Adding them, the cross terms cancel: |00⟩ + |11⟩ = |++⟩ + |−−⟩. So Φ⁺ = (|++⟩ + |−−⟩)/√2.",
          "If both qubits are measured in the X basis, the outcomes are ++ or −−, each with probability ½. Again they agree.",
          "A classical pair of glued coins that are ‘both heads’ or ‘both tails’ has no way to also agree when asked a different question."
        ),
        p("More generally, for Φ⁺ and measurements along directions in the x–z plane, the correlation depends only on the angle δ between the two measurement directions: the product of the two ±1 outcomes has average E = cos δ. At δ = 0 they always agree, at δ = 90° they are uncorrelated, and at δ = 180° they always disagree. The function cos δ is the quantum prediction that Bell’s theorem compares with local classical models, as we see below."),
      ],
    },
    {
      id: "no-signalling",
      heading: "What entanglement cannot do: send messages",
      blocks: [
        p("Because the two outcomes of a Bell pair always agree, it is tempting to use the pair to send information instantly. It does not work, and the reason is instructive."),
        p("Look at Bob’s qubit alone. For Φ⁺ it gives 0 or 1 with probability ½ each, whatever Alice does. If Alice measures in the Z basis, Bob’s qubit is |0⟩ or |1⟩ at random. If she measures in the X basis, it is |+⟩ or |−⟩ at random. In both cases Bob’s reduced state is the same maximally mixed state I/2, so no measurement Bob makes can reveal what Alice chose. Only when Alice sends her results to Bob over an ordinary channel can he see the correlations."),
        example(
          "Bob’s reduced state",
          "For Φ⁺ the density matrix of the pair is ρ = ½(|00⟩ + |11⟩)(⟨00| + ⟨11|).",
          "Tracing out Alice leaves ρ_B = ½(|0⟩⟨0| + |1⟩⟨1|) = I/2. The off-diagonal terms vanish because Alice’s two states |0⟩ and |1⟩ are orthogonal.",
          "If Alice measures first in Z and gets 0, Bob’s qubit is |0⟩. If she gets 1, it is |1⟩. Averaged over Alice’s random result, his state is ½|0⟩⟨0| + ½|1⟩⟨1| = I/2 again.",
          "The same average appears if Alice measures in X, because ½|+⟩⟨+| + ½|−⟩⟨−| = I/2. Bob’s statistics are identical whether Alice measured, in which basis, or not at all."
        ),
        callout("No-signalling", "Entanglement creates correlations between outcomes, not a channel. Teleportation and superdense coding both need a classical message, which travels no faster than light, to complete. Quantum mechanics and special relativity are consistent on this point."),
        p("The Level 0 lesson on tensor products noted that an entangled qubit has no pure state of its own. The calculation above is the concrete case: Bob’s half of a Bell pair sits at the centre of the Bloch ball."),
      ],
    },
    {
      id: "epr-bell",
      heading: "From EPR to Bell: can hidden variables explain it?",
      blocks: [
        p("In 1935 Albert Einstein, Boris Podolsky and Nathan Rosen published a paper in Physical Review titled ‘Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?’. They considered a pair of systems prepared in a joint state like the ones above. If you can predict with certainty the outcome of a measurement on one system without disturbing it, they argued, then there must be an ‘element of reality’ corresponding to that quantity. And if a measurement on one system cannot instantly change a distant one, the outcomes must have been settled in advance. Since quantum mechanics does not describe such pre-settled values, they concluded, it must be incomplete."),
        p("For nearly three decades the question looked like philosophy. In 1964 John Bell showed it was not. He proved that any theory in which outcomes are fixed by pre-existing local values (a local hidden-variable theory) must obey certain inequalities on the correlations between measurements, and that quantum mechanics predicts violations of those inequalities. The question became experimentally testable. A later, more practical version of Bell’s inequality, by Clauser, Horne, Shimony and Holt (CHSH), is the one used in most experiments."),
        h3("The CHSH game"),
        p("Alice and Bob share a pair of systems. Each chooses one of two measurements and gets a result of +1 or −1. Alice’s measurements are a and a′, Bob’s are b and b′. Define the correlation E(x, y) as the average of the product of their two results when they use settings x and y. The CHSH quantity is"),
        math(["S = E(a, b) + E(a, b′) + E(a′, b) − E(a′, b′)"], "The CHSH combination of four correlations."),
        diagram("chsh-setup", "The CHSH experiment. A source sends one particle each to Alice and Bob. Each picks one of two settings at random and records ±1."),
        h3("The classical bound, proved in three lines"),
        p("Suppose each pair carries pre-existing values A, A′, B, B′, each equal to +1 or −1, that determine the results of the four possible measurements. (Randomness in the source can only mix such cases.) Then"),
        math(["S = A·(B + B′) + A′·(B − B′)"]),
        p("Since B and B′ are each ±1, either B + B′ = 0 and B − B′ = ±2, or B + B′ = ±2 and B − B′ = 0. In both cases exactly one bracket is ±2 and the other is 0, so S = ±2 for every pair. Averaging over many pairs cannot push the average beyond 2. This is the CHSH inequality, |S| ≤ 2, for any local hidden-variable model."),
        h3("The quantum value"),
        p("Now take the Bell state Φ⁺ and let each person measure a direction in the x–z plane, with E = cos(difference of angles). Choose a = 0°, a′ = 90°, b = 45° and b′ = −45°. Then E(a, b) = cos 45°, E(a, b′) = cos 45°, E(a′, b) = cos 45° and E(a′, b′) = cos 135° = −cos 45°."),
        math(["S = 4 · (√2/2) = 2√2 ≈ 2.828"], "The quantum maximum, known as Tsirelson’s bound."),
        diagram("chsh-bound", "Three limits on S. Local hidden variables cannot exceed 2. Quantum mechanics reaches 2√2. A hypothetical no-limit theory would reach 4."),
        example(
          "Checking the numbers",
          "With the four angles above, each of the first three correlations is cos 45° ≈ 0.7071 and the last is cos 135° ≈ −0.7071. In S the last one is subtracted, so it contributes +0.7071.",
          "S = 0.7071 + 0.7071 + 0.7071 + 0.7071 = 2.8284. I confirmed this by computing the expectation values with matrices.",
          "The classical bound is 2, so the quantum value exceeds it by about 41%. In terms of winning a related game, the best classical strategy wins 75% of rounds and the best quantum strategy wins cos²(π/8) ≈ 85.4%.",
          "Quantum mechanics cannot go further than 2√2. A hypothetical theory permitting S = 4 would still forbid signalling, and has been studied for that reason, but nature does not appear to be that theory."
        ),
        diagram("correlation-curve", "Correlation against the angle between measurement directions. Quantum mechanics gives a smooth cosine, while the best local model is a straight-line sawtooth. The gap is largest near 45°."),
        p("The curve shows where the extra correlation lives. At 45° the cosine gives 0.707 but the sawtooth only 0.5. The local model can match quantum mechanics at the angles 0°, 90° and 180°, but it cannot bend like a cosine in between."),
      ],
    },
    {
      id: "experiments",
      heading: "What experiments have shown",
      blocks: [
        p("Bell-type inequalities have now been tested many times. The 2022 Nobel Prize in Physics, announced on 4 October 2022, was awarded to Alain Aspect, John F. Clauser and Anton Zeilinger ‘for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science’, as the prize announcement puts it. The Nobel press release summarises their roles."),
        ul(
          "Clauser turned Bell’s ideas into a practical experiment, and his measurements clearly violated a Bell inequality, in agreement with quantum mechanics.",
          "Aspect refined the set-up to close an important loophole by switching the measurement settings after each pair had left the source, so the settings at emission could not influence the results.",
          "Zeilinger’s group used entangled states in a long series of experiments, including demonstrations of quantum teleportation."
        ),
        p("Early experiments had loopholes: ways a local theory could, in principle, still explain the data. The detection loophole arises when too many particles go undetected, so that the detected ones could be an unrepresentative sample. The locality loophole arises when the two measurement choices are not separated far enough, or fast enough, to rule out any influence between them."),
        p("In 2015 a team including B. Hensen and R. Hanson closed both at once. They entangled two electron spins located 1.3 km apart, using an event-ready scheme so that every counted trial had a confirmed entangled pair, with efficient spin readout and fast random choice of the measurement setting. Their abstract reports S = 2.42 ± 0.20 from 245 trials, against the local-realist bound of 2, with p = 0.039."),
        example(
          "Reading the 2015 numbers",
          "The measured S is 2.42 with a statistical uncertainty of 0.20. The local bound is 2, so the excess is 0.42, about 2.1 standard deviations.",
          "That is a modest statistical significance, which the paper reports as a p-value of 0.039: if a local model were true, such a result would occur about 3.9% of the time.",
          "The value is below the ideal 2.83 because real entanglement is imperfect (the fidelity of the shared state is below 1) and only 245 trials were collected.",
          "The experiment’s importance is not the size of the violation but that it needed no extra assumptions: no undetected-particle loophole and no communication loophole. Later experiments have achieved much stronger statistical significance."
        ),
        callout("What the experiments mean", "Whatever replaces or reinterprets quantum mechanics, it cannot be a local theory with pre-existing values for these measurements. Bell’s theorem plus these experiments is the reason entanglement is regarded as a genuinely non-classical resource, not a trick of bookkeeping."),
        p("It is also worth noting what Bell’s theorem does not say. It does not show that information travels faster than light (see the no-signalling argument), and it does not decide between interpretations of quantum mechanics. The Stanford Encyclopedia entry on the EPR argument cautions that other assumptions besides locality enter the derivation, so it is not right to say simply that ‘locality is false’."),
      ],
    },
    {
      id: "singlet",
      heading: "The singlet: opposite in every direction",
      blocks: [
        p("The Bell state Ψ⁻ = (|01⟩ − |10⟩)/√2, called the singlet, has an extra property that makes it a favourite in experiments. It looks the same in every basis. If Alice and Bob measure along the same direction, their results are always opposite. More generally, for any two measurement directions given by unit vectors a and b, the average of the product of their ±1 results is"),
        math(["E(a, b) = − a · b = − cos(angle between a and b)"], "Singlet correlation for spin measurements along arbitrary directions in three dimensions."),
        p("That the answer depends only on the angle between the directions, and not on the directions themselves, reflects a rotational symmetry. The singlet has total spin zero, so there is no preferred direction in space. This is why the original Bohm version of the EPR argument, and many Bell experiments with photon polarisation, use it or a close relative."),
        example(
          "Checking the formula with random directions",
          "Take Alice’s direction a at polar angle 0.7 rad and azimuth 0.3 rad, and Bob’s direction b at polar angle 1.9 rad and azimuth 2.2 rad.",
          "As unit vectors these have a · b ≈ −0.444 (computed from the components).",
          "Computing the expectation value of (σ·a) ⊗ (σ·b) in the singlet state with 4 × 4 matrices gives +0.444, which equals −a · b, as the formula says. I checked this numerically.",
          "So the two outcomes are anti-correlated by 0.444 on average, and for b = −a they would be perfectly aligned (+1), the sign flip that distinguishes the singlet from Φ⁺."
        ),
        p("The singlet is also invariant when the same rotation is applied to both qubits. This is useful in practice: two parties who share a singlet do not need to align their reference frames to see perfect anti-correlation along a common axis, though they do need a shared axis to see it."),
      ],
    },
    {
      id: "chsh-game",
      heading: "The CHSH game: a cleaner way to see the gap",
      blocks: [
        p("The CHSH inequality can be restated as a cooperative game, which makes the quantum advantage easy to state without correlation functions. A referee sends a random bit x to Alice and a random bit y to Bob. Without communicating, Alice returns a bit a and Bob returns a bit b. They win if the exclusive-or of their answers equals the AND of the referee’s bits: a ⊕ b = x · y."),
        ul(
          "If x = y = 1 they win when their answers differ.",
          "In the other three cases (x, y) = (0,0), (0,1), (1,0) they win when their answers agree."
        ),
        p("Classically the best strategy wins 75% of the time. Any deterministic strategy has to fail on at least one of the four equally likely question pairs, because the four winning conditions cannot all hold at once, and shared randomness only mixes such strategies. For instance both always answering 0 wins whenever x·y = 0, which is three of the four cases."),
        example(
          "The quantum strategy and its win probability",
          "Alice and Bob share the Bell pair Φ⁺. Alice measures along angle 0° if x = 0 and 90° if x = 1. Bob measures along 45° if y = 0 and −45° if y = 1. (These are the CHSH angles.)",
          "For each question pair the correlation is E = cos 45° = 0.7071, except for (x, y) = (1, 1) where it is −0.7071. The chance that their answers agree is (1 + E)/2.",
          "In the three agree-cases, the win probability is (1 + 0.7071)/2 = 0.8536. In the (1, 1) case they must differ, and the chance they differ is (1 − (−0.7071))/2 = 0.8536.",
          "So the quantum strategy wins with probability 0.8536 = cos²(π/8) in every case, and averaging gives 85.4%. This matches the numerical computation I ran.",
          "The gap 85.4% versus 75% is the CHSH violation in game form. Importantly, no communication occurs and no signalling is possible, since each player’s own answer is a fair coin."
        ),
        p("The game gives a useful test for real devices. Run the strategy many times on two qubits that were entangled by a device, and compute the winning fraction. A value statistically above 75% certifies that the correlations cannot be reproduced by any local classical strategy, subject to the usual assumptions about independent random settings and no leakage of information between the two sides."),
      ],
    },
    {
      id: "e91",
      heading: "From Bell tests to cryptography",
      blocks: [
        p("A Bell-inequality violation does more than settle a foundational question. It is a certificate. If two parties measure a large violation of the CHSH inequality on their shared particles, then the outcomes cannot have been fixed in advance by a local rule, and a third party cannot know the results beforehand. This idea underlies entanglement-based quantum key distribution, first proposed by Artur Ekert in 1991, in which the parties test a Bell inequality on a random sample of their pairs and use the rest to make a shared secret key."),
        p("The quantity S also works as a quality dial. The closer to 2√2 the measured value, the stronger the security guarantee in the ideal analysis, and a value at or below 2 means that the link provides no certified correlation. Practical systems have to account for imperfect detectors and finite data, which complicates the analysis and lowers the key rate. The Level 7 lesson on quantum cryptography treats key distribution in detail."),
        callout("Two uses of the same number", "For physicists, S above 2 is evidence that nature is not locally realistic. For cryptographers, S above 2 is evidence that a channel is not being copied or controlled by an eavesdropper. The experiments in the previous section, recognised by the 2022 Nobel Prize, are the source of both."),
      ],
    },
    {
      id: "terms",
      heading: "A note on terminology",
      blocks: [
        p("Several names for the same ideas appear in papers and software. A Bell pair, an EPR pair (after Einstein, Podolsky and Rosen) and a maximally entangled two-qubit state usually mean the same thing. An ebit is the unit of entanglement carried by one such pair, and the entropy of entanglement of a Bell pair is exactly 1 ebit. ‘Spooky action at a distance’ is Einstein’s phrase from a letter, and is best treated as a historical remark rather than a description of the physics."),
        p("The word ‘nonlocal’ also appears in two senses. A state is entangled when its description cannot be split into separate parts. A set of correlations is Bell-nonlocal when it violates a Bell inequality. All Bell-nonlocal correlations come from entangled states, but the reverse is not always true: some entangled states, in the mixed case, do not violate any known Bell inequality. When reading a paper, check which of the two meanings is intended."),
      ],
    },
    {
      id: "measuring",
      heading: "How entangled is a state? Schmidt decomposition and entropy",
      blocks: [
        p("Entanglement comes in degrees. The state (|00⟩ + |11⟩)/√2 is maximally entangled, a product state has none, and many states lie in between. For a pure state of two qubits, any state can be written in the Schmidt form"),
        math(["|ψ⟩ = cos θ |u₀⟩|v₀⟩ + sin θ |u₁⟩|v₁⟩"], "Schmidt form. The |u⟩ are orthonormal states of qubit A, the |v⟩ of qubit B."),
        p("for some orthonormal bases of A and B and a single angle θ. The number of non-zero terms is the Schmidt rank. Rank 1 means a product state, rank 2 means entangled. The weights p = cos²θ and 1 − p are the eigenvalues of either qubit’s reduced density matrix, and a standard measure of entanglement is the entropy of entanglement"),
        math(["E = −p log₂ p − (1 − p) log₂(1 − p)"], "In bits; between 0 for a product state and 1 for a maximally entangled pair."),
        example(
          "Three states, three entropies",
          "θ = 0: p = 1, E = 0. A product state.",
          "θ = π/8: p = cos²(π/8) ≈ 0.854, so E = −0.854 log₂ 0.854 − 0.146 log₂ 0.146 ≈ 0.60 bits. Partly entangled.",
          "θ = π/4: p = ½, E = 1 bit. A Bell state, the maximum for two qubits.",
          "The entropy of entanglement equals the number of Bell pairs that could be distilled from many copies of the state in the long-run limit (a standard result for pure states). So a state with E = 0.6 is, asymptotically, worth 0.6 Bell pairs each."
        ),
        p("For more than two parties the picture is richer. With three qubits there are inequivalent kinds of entanglement. The GHZ state (|000⟩ + |111⟩)/√2 loses all entanglement if any one qubit is measured in the Z basis, whereas the W state (|001⟩ + |010⟩ + |100⟩)/√3 keeps a pair entangled with some probability after one qubit is measured. The multi-qubit lesson at Level 0 showed their amplitude patterns."),
        h3("Monogamy"),
        p("A qubit that is maximally entangled with one partner cannot be entangled with anyone else. This is called the monogamy of entanglement, and it is a quantitative trade-off, not just a slogan: entanglement shared between A and B limits the entanglement A can share with C. It is one reason eavesdropping on an entangled link is detectable, and so underlies some forms of quantum cryptography."),
      ],
    },
    {
      id: "resource",
      heading: "Entanglement as a resource",
      blocks: [
        p("Because entanglement cannot be created by local operations and classical communication alone, it is treated like a physical resource, with units (Bell pairs, sometimes called ebits) that are spent and consumed. Several protocols show the exchange rates."),
        table(
          ["Use", "How entanglement helps", "Notes"],
          [
            ["Teleportation", "One Bell pair plus two classical bits move an unknown qubit state", "Demonstrated by Zeilinger’s group among others; the original proposal is by Bennett and colleagues, 1993"],
            ["Superdense coding", "One Bell pair plus one qubit sent carry two classical bits", "Bennett and Wiesner, 1992"],
            ["Quantum key distribution (entanglement-based)", "Bell-test violation certifies that nobody has copied the key", "Uses monogamy and the CHSH quantity"],
            ["Quantum algorithms", "Entangling gates make amplitudes depend on each other, allowing interference over joint outcomes", "Without entanglement a circuit can be simulated cheaply"],
            ["Error correction", "Logical qubits are highly entangled states of many physical qubits", "Syndrome measurements detect errors without destroying the logical information"],
            ["Sensing and metrology", "Entangled probes can reduce measurement noise below the usual limit in principle", "Gains are limited by decoherence in practice"],
          ]
        ),
        p("Is entanglement what makes quantum computers fast? It is necessary, in a precise sense, but not sufficient. A circuit that never entangles qubits is a product state at every moment and costs only 2n numbers to simulate. On the other side, the Gottesman–Knill theorem shows that circuits made from Hadamard, S and CNOT gates, which create large amounts of entanglement (Bell and GHZ states), can still be simulated efficiently on a classical computer. So power needs entanglement plus something else, such as non-Clifford gates and interference of the right kind."),
        callout("A balanced statement", "Entanglement is a necessary ingredient of any exponential quantum speed-up in the circuit model, but entanglement alone does not guarantee one."),
      ],
    },
    {
      id: "practice",
      heading: "Entanglement in real devices",
      blocks: [
        p("In hardware, an entangling gate is the hardest operation. A superconducting chip or a trapped-ion device produces a Bell pair by running a Hadamard and a two-qubit gate, then measures the pair in many bases to find how close the result is to the ideal. The standard figure is the fidelity F, the overlap between the prepared state and Φ⁺. A fidelity above 0.5 certifies that entanglement is present, and values in the high 0.9s are reported on leading devices, though the exact number depends on platform and date."),
        example(
          "A simple entanglement check from counts",
          "A device prepares Φ⁺ and measures both qubits in Z over 1,000 shots, getting 00: 478, 11: 486, 01: 19, 10: 17.",
          "The parity (agreement) rate is (478 + 486)/1,000 = 96.4%. Ideally it would be 100%.",
          "That is not yet proof of entanglement, since two glued coins would also give high agreement. You also need agreement in the X basis, by applying H to both qubits first. Suppose that gives 94.8%.",
          "A lower bound on the fidelity is F ≥ (P_Z + P_X − 1) where P_Z and P_X are the agreement rates in the two bases, here F ≥ 0.964 + 0.948 − 1 = 0.912. Since this exceeds 0.5, entanglement is certified.",
          "This kind of two-basis test is the simplest practical entanglement witness. The bound is a standard result for Bell states, so use it as a quick check, not as a precise fidelity."
        ),
        p("Entanglement is also hard to keep. Interaction with the environment turns a Bell pair into a mixture, and the coherence times described in earlier lessons set how long an entangled pair survives. Distributing entanglement over distance is the goal of quantum networks. Optical fibre loses photons, and quantum states cannot be amplified like classical signals because of no-cloning, so the field is developing quantum repeaters. The Level 5 lesson on quantum networking covers this."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Entangled particles communicate instantly", "They show correlated outcomes, but no message can be sent without a classical channel (no-signalling)."],
            ["Entanglement means the particles are ‘connected by a signal’", "The joint state simply has no description as two separate states. No signal is needed in the formalism."],
            ["Entanglement just means the outcomes were pre-agreed, like two matching gloves", "Bell’s theorem and the experiments show that no pre-agreed local assignment reproduces the correlations."],
            ["Entanglement is only for particles far apart", "It is a property of the joint state, whether the particles are metres or nanometres apart."],
            ["More entanglement always means more computing power", "Necessary, not sufficient. Some highly entangled circuits are classically easy."],
            ["Violating a Bell inequality proves faster-than-light influence", "It rules out local hidden variables with pre-existing values, but does not allow signalling, and does not settle interpretations."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["Is (|00⟩ + |01⟩ + |10⟩ − |11⟩)/2 entangled?", "Determinant a₀₀a₁₁ − a₀₁a₁₀ = (½)(−½) − (½)(½) = −½, which is non-zero, so it is entangled (it is a maximally entangled state)."],
          ["Which gate sequence turns |00⟩ into Ψ⁻?", "H on qubit 1, CNOT (1 → 2) to get Φ⁺, then X and Z on one qubit, giving (|01⟩ − |10⟩)/√2 up to a global phase."],
          ["Show that the CHSH value is 0 for local pre-assigned values A = 1, A′ = 1, B = 1, B′ = −1.", "S = A(B + B′) + A′(B − B′) = 1·0 + 1·2 = 2. Hence |S| = 2, never more."],
          ["Compute S with a = 0°, a′ = 90°, b = 45°, b′ = −45° for Φ⁺ using E = cos(difference).", "E(a,b) = cos 45° , E(a,b′) = cos 45° , E(a′,b) = cos 45° , E(a′,b′) = cos 135° = −cos 45°. S = 4 cos 45° = 2√2 ≈ 2.83."],
          ["A loophole-free experiment reports S = 2.42 ± 0.20. By how many standard deviations does it exceed 2?", "(2.42 − 2)/0.20 = 2.1 standard deviations."],
          ["What is the entropy of entanglement of cos θ|00⟩ + sin θ|11⟩ for θ = π/4 and θ = 0?", "1 bit for θ = π/4 (a Bell state) and 0 for θ = 0 (a product state)."],
          ["Why can Alice not use a Bell pair to send Bob a message by choosing her measurement basis?", "Bob’s reduced state is I/2 in every case, so his statistics do not depend on her choice."],
          ["Why can single-qubit gates never create entanglement?", "They act on one qubit at a time, so a product state stays a product state. An entangling operation needs a two-qubit gate."],
          ["A Bell-pair test gives 95% agreement in Z and 93% in X. What does the quick bound say?", "F ≥ 0.95 + 0.93 − 1 = 0.88 > 0.5, so entanglement is certified."]
        ),
      ],
    },
  ],
  refs: [
    { title: "The Nobel Prize in Physics 2022: Press release", url: "https://nobelprize.org/prizes/physics/2022/press-release/", publisher: "The Royal Swedish Academy of Sciences, 4 October 2022", note: "Opened 13 December 2026. Checked the date, the laureates (Aspect, Clauser, Zeilinger), the citation 'for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science', Clauser turning Bell's ideas into a practical experiment, Aspect closing an important loophole by switching settings after the pair left the source, and Zeilinger's group demonstrating teleportation." },
    { title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km", url: "https://arxiv.org/abs/1508.05949", publisher: "B. Hensen, H. Bernien, A. E. Dréau, … R. Hanson, arXiv:1508.05949; Nature (DOI 10.1038/nature15759)", note: "Opened 13 December 2026 (abstract page). Checked: event-ready scheme entangling distant electron spins; 1.3 km separation; efficient spin readout avoiding the fair-sampling assumption; fast random basis selection; S = 2.42 ± 0.20 against the local-realist bound of 2; 245 trials; p = 0.039." },
    { title: "The Einstein-Podolsky-Rosen Argument in Quantum Theory", url: "https://plato.stanford.edu/archives/sum2015/entries/qt-epr/", publisher: "Arthur Fine, Stanford Encyclopedia of Philosophy (Summer 2015 archive)", note: "Opened 13 December 2026. Checked the EPR argument and its completeness criterion, Bell's 1964 use of the spin version to derive inequalities violated by quantum theory, and the caution that several assumptions besides locality enter any derivation of Bell inequalities." },
    { title: "Can Quantum-Mechanical Description of Physical Reality Be Considered Complete?", url: "https://doi.org/10.1103/PhysRev.47.777", publisher: "A. Einstein, B. Podolsky, N. Rosen, Physical Review 47, 777 (1935)", note: "Opened 13 December 2026 (publisher's abstract page). Checked the received date of March 1935, the criterion that a quantity is real if it can be predicted with certainty without disturbing the system, and the conclusion that the wave-function description is not complete. Title and authors confirmed via the Stanford entry." },
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881", publisher: "C. H. Bennett and S. J. Wiesner, Physical Review Letters 69, 2881 (1992)", note: "Opened 13 December 2026 (abstract page). Checked superdense coding: one-particle operations on one member of an EPR pair allow two bits to be encoded reliably in one spin-1/2 particle." },
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895", publisher: "C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters, Physical Review Letters 70, 1895 (1993)", note: "Opened 13 December 2026 (abstract page). Checked: a prearranged EPR pair plus the classical result of a joint measurement lets Bob make an exact replica of an unknown state, which Alice's measurement destroys." },
    { title: "Physics 219 Quantum Computation: lecture notes", url: "https://preskill.caltech.edu/ph219/", publisher: "John Preskill, Caltech", note: "Opened 13 December 2026 (course page). Checked that free typeset chapters are linked, including Chapter 4, Quantum Entanglement (marked incomplete), and Chapters 2 and 3 on states, measurement and evolution. Offered as further reading; no specific statement on this page is taken from it." },
  ],
};
