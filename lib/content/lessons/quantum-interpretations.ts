import type { Lesson } from "../lessonTypes";
import { p, ul, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const interpLesson: Lesson = {
  slug: "quantum-interpretations",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Interpretations of Quantum Mechanics",
  seoTitle: "Interpretations of Quantum Mechanics Explained: Copenhagen, Many-Worlds, Bohmian, Collapse Models and What Physicists Actually Think",
  description:
    "A fair guide to the interpretations of quantum mechanics: Copenhagen, many-worlds, pilot-wave, objective collapse, QBism and relational views. What each says about the state and measurement, worked numbers for branch weights, Bohmian velocities and GRW collapse rates, a Wigner’s friend circuit, and what three surveys of physicists found.",
  intro: [
    "Quantum mechanics gives rules that predict experimental results very precisely. What those rules say about reality, about what a quantum state is, and about what happens during a measurement, is disputed. The competing answers are called interpretations, although some of them are really rival theories that change the equations. Choosing between them is mostly not a calculation, so this lesson describes each one from a scholarly source and then puts numbers on the parts that can be computed.",
    "I will not tell you which view is right. You will compute branch weights in many-worlds, particle velocities in pilot-wave theory and collapse times in the GRW model, run a two-qubit version of Wigner’s friend, and read three surveys of physicists, from 33 people at one meeting to more than 1,100 in a 2025 poll run by Nature, each with its own caveats.",
    "For computing, one point matters most: the views that keep the standard equations all assign the same probabilities to every circuit, so you can design and run quantum algorithms without choosing one. The views that change the equations are tested by experiments, and this lesson reports the bounds a review gives.",
  ],
  youWillLearn: [
    "The questions every interpretation tries to answer, and which proposals are rival theories rather than readings.",
    "What Copenhagen, many-worlds, pilot-wave, collapse, QBism and relational views say, each checked against a Stanford Encyclopedia of Philosophy entry.",
    "Why many-worlds uses squared amplitudes as branch weights, shown by counting the branches of 3 and 20 measured qubits.",
    "How the pilot-wave guidance equation turns a wavefunction into a velocity, with a worked example where the flux stays constant.",
    "How the GRW model’s rate of 10⁻¹⁶ per second per particle becomes 10⁻⁷ s for a macroscopic object, and where experiments currently bound it.",
    "What the Wigner’s friend scenario asks, and what a 2020 photonic experiment by Bong and colleagues tested.",
    "What surveys of physicists found, how much the audience changes the answer, and why sampling error is not the main problem.",
  ],
  prerequisites: [
    { slug: "schrodingers-cat-and-measurement", title: "Schrödinger’s Cat and the Measurement Problem" },
    { slug: "the-wavefunction-and-the-born-rule", title: "The Wavefunction and the Born Rule" },
  ],
  next: [
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "decoherence-and-the-quantum-to-classical-transition", title: "Decoherence and the Quantum-to-Classical Transition" },
    { slug: "quantum-physics-in-daily-life", title: "Quantum Physics in Daily Life" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "Explanations, worked examples and numbers on this page were written and computed for this site (NumPy 2.5.3; circuit widgets are QuantumAtlas simulations). Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Survey percentages are the authors’ or the publisher’s reported values; experimental bounds are as reported in the cited review at its revision date.",
  sections: [
    {
      id: "question",
      heading: "The questions an interpretation answers",
      blocks: [
        p("The rules of quantum mechanics have two parts. Between measurements, a state evolves smoothly and deterministically by the Schrödinger equation. At a measurement, you get one outcome, with probability equal to a squared amplitude (the Born rule). The lesson on Schrödinger’s cat showed that these two parts do not obviously fit together, and the lesson on the wavefunction and the Born rule set out the probability rule itself. An interpretation answers some or all of these questions:"),
        ul(
          "What is the quantum state: a description of the world, a tool for prediction, or an agent’s beliefs?",
          "What happens in a measurement: a real physical collapse, an update of information, or only the appearance of one?",
          "Do measurements reveal values that were already there, or do outcomes come into being when they are recorded?",
          "Is there one world with one outcome per measurement, or many?"
        ),
        p("The word “interpretation” can mislead. Two of the proposals below change the formalism: pilot-wave theory adds particle positions and a law for their motion, and collapse models add a random term to the dynamics. Others keep the formalism and change the story told about it."),
      ],
    },
    {
      id: "views",
      heading: "The main positions at a glance",
      blocks: [
        table(
          ["View", "What the state is", "What a measurement does", "Outcomes per measurement"],
          [
            ["Copenhagen (a family of views)", "A tool for predicting results; Bohr treated the wavefunction as symbolic", "Results must be described in classical terms; Heisenberg treated collapse as real, Bohr never spoke of it", "One"],
            ["Many-worlds (Everett, 1957)", "A real, universal state that never collapses", "Entangles observer and system; every outcome occurs in its own world", "All, in different worlds"],
            ["Pilot-wave (de Broglie 1927, Bohm 1952)", "A real wave that guides particles with definite positions", "Reveals where the particles are; the wave only appears to collapse", "One, fixed by initial positions"],
            ["Objective collapse (GRW, 1986)", "A real wave with modified, random dynamics", "Amplifies spontaneous localisations of many particles", "One"],
            ["QBism (from about 2002)", "An agent’s personal degrees of belief", "An action whose outcome is the agent’s experience", "One per agent"],
            ["Relational (Rovelli, 1996)", "A bookkeeping device relative to two systems", "Any interaction; values exist relative to the other system", "Relative to each system"],
          ],
          "Compressed from the Stanford Encyclopedia of Philosophy entries cited below (Faye; Vaidman; Goldstein; Bassi; Healey; Laudisa and Rovelli). Each view has many versions."
        ),
        p("Two rows are different theories in a sharp sense. Goldstein’s entry on Bohmian mechanics explains that if particle configurations start distributed according to |ψ|², a condition called quantum equilibrium, they stay distributed that way and the usual predictions follow. Bassi’s entry on collapse theories says that collapse-model parameters, if the theory is taken seriously, acquire the status of new constants of nature, and that experiments now constrain them. The remaining rows keep the standard equations and predictions."),
      ],
    },
    {
      id: "copenhagen",
      heading: "Copenhagen: a label, not a single doctrine",
      blocks: [
        p("Jan Faye’s Stanford Encyclopedia entry on the Copenhagen interpretation (revised May 2024) is blunt about the name. Bohr and Heisenberg never adopted it together; the label came from critics, and, citing the historian Don Howard, the entry says the term was a mid-1950s invention that apparently first appears in Heisenberg’s writing of 1955. Howard’s conclusion, as the entry reports it, is that Heisenberg’s more observer-centred view became identified with the label while Bohr’s view differed."),
        p("What Bohr did hold, according to the entry, is that experiments must be described with classical concepts such as position, momentum and energy, because those are needed to communicate results unambiguously, but that these concepts apply only within limits set by the quantum of action. He presented complementarity at Como in 1927, first for wave and particle pictures. After the 1935 EPR paper he stopped talking about measurement disturbing the system and stressed instead that object and apparatus form one whole defined by the experimental arrangement."),
        p("The surprising part for most readers is collapse. Faye’s entry states that Bohr never discussed a collapse of the wave packet, and argues that collapse only makes sense if the wavefunction is something physical, which Bohr denied. Heisenberg, by contrast, treated the reduction as a real physical process. Von Neumann’s and Wigner’s observer-based views are associated with the label, but the entry says they were not Bohr’s. The features usually bundled under “Copenhagen” are indeterminism, the correspondence principle, Born’s statistical reading of the wavefunction and complementarity, with collapse often added."),
        table(
          ["Question", "Bohr, as Faye reads him", "Heisenberg, as Faye reads him"],
          [
            ["What is the wavefunction?", "Symbolic, not a physical wave", "A causal description of probabilities"],
            ["Is there a physical collapse?", "Never discussed it", "Yes, a real process"],
            ["Where does complementarity sit?", "Between mutually exclusive experimental arrangements", "Between the classical description and the wavefunction"],
            ["Do observers affect outcomes directly?", "No", "His view became the observer-centred face of the label"],
          ],
          "Two founders who are often merged into one ‘Copenhagen interpretation’. Summarised from the Faye entry."
        ),
        p("The textbook recipe (prepare, evolve, measure, apply the Born rule, update the state) is closest to this family. It asks for nothing beyond the recipe; critics reply that it never says where the classical description must begin."),
      ],
    },
    {
      id: "everett",
      heading: "Many-worlds: one law, every outcome",
      blocks: [
        p("Lev Vaidman’s entry on the many-worlds interpretation (revised June 2026) traces it to Everett’s 1957 relative-state paper. The Schrödinger equation is taken to hold always, for observers too. A measurement with several possible outcomes produces all of them, each in a world of its own, while each observer experiences only one. The entry defines a world as the totality of macroscopic objects in a definite, classically describable state, where “definite” is relative to our ability to tell alternatives apart."),
        p("Decoherence does the structural work. According to the entry, superpositions of macroscopic states split into branches almost instantly, so only well-localised states of large objects last long enough to be perceived, and decoherence largely settles which basis the worlds are defined in. The decoherence lesson computes how fast this happens for real objects."),
        p("The hard problem is probability. If every outcome happens, what can it mean to say one outcome had probability 0.8? The entry assigns each world a measure of existence μᵢ = |αᵢ|², the squared amplitude of its branch, and states a probability postulate: an observer’s subjective probability for an outcome should be proportional to the total measure of the worlds with that outcome. Deutsch in 1999 argued that these weights follow from rational betting plus symmetry, and Wallace axiomatised the argument; the entry reports critics who call it circular or reject its decision-theoretic premises. It also records that naive branch counting, which treats every world as equally likely, was criticised by Belinfante and Putnam because it gives wrong predictions. The next section shows exactly how wrong."),
      ],
    },
    {
      id: "branches",
      heading: "Branch counting against branch weights",
      blocks: [
        example(
          "Three qubits, each measured with p(1) = 0.2",
          "Prepare three qubits, each as √0.8 |0⟩ + √0.2 |1⟩, and measure each. In a many-worlds description there are 2³ = 8 branches.",
          "Counting branches: the number with k ones is 1, 3, 3, 1 for k = 0, 1, 2, 3, so equal-weight counting gives 0.125, 0.375, 0.375, 0.125.",
          "Weighting by squared amplitude: k = 0 gets 0.8³ = 0.512; k = 1 gets 3 × 0.8² × 0.2 = 0.384; k = 2 gets 3 × 0.8 × 0.2² = 0.096; k = 3 gets 0.2³ = 0.008. The weights add to 1 and equal the Born-rule probabilities.",
          "Counting says a typical observer most often sees one or two 1s (75% of branches); weights say no 1s at all is most likely (51.2%). Experiments agree with the weights."
        ),
        p("The gap grows quickly with more measurements. The listing below measures 20 such qubits, giving 2²⁰ = 1,048,576 branches, and asks what share of branches, and what share of weight, show a frequency of 1s within 0.1 of the Born value 0.2, that is between 2 and 6 ones."),
        math([
          "import numpy as np",
          "from math import comb",
          "n, p1 = 20, 0.2                      # 20 qubits, each sqrt(0.8)|0> + sqrt(0.2)|1>",
          "k = np.arange(n + 1)                 # number of 1s in a branch",
          "count = np.array([comb(n, j) for j in k])",
          "weight = count * p1**k * (1 - p1)**(n - k)",
          "near = np.abs(k / n - p1) <= 0.1     # frequency of 1s within 0.1 of 0.2",
          "print('branches:', count.sum())",
          "print('share of branches near 0.2:', round(count[near].sum() / count.sum(), 4))",
          "print('weight of branches near 0.2:', round(weight[near].sum(), 4))",
          "print('most common k by count:', k[count.argmax()], ' by weight:', k[weight.argmax()])",
        ], "Run on 23 December 2026 with NumPy 2.5.3."),
        math([
          "branches: 1048576",
          "share of branches near 0.2: 0.0576",
          "weight of branches near 0.2: 0.8441",
          "most common k by count: 10  by weight: 4",
        ], "Output of the listing above, quoted exactly."),
        p("Only 5.8% of the branches record a frequency near 0.2, yet they carry 84.4% of the weight. The single most common branch type by count has 10 ones (184,756 branches, 17.6% of them), a 50:50 record that has weight of only 0.002. So any version of many-worlds that wants to match the laboratory must attach probability to weight, not to branch number. Whether it is entitled to do so is what the Deutsch–Wallace argument and its critics dispute; the arithmetic shows what is at stake."),
      ],
    },
    {
      id: "bohm",
      heading: "Pilot-wave theory: particles with paths",
      blocks: [
        p("Sheldon Goldstein’s entry on Bohmian mechanics (revised September 2025) credits Louis de Broglie with the particle-motion equation in 1927 and David Bohm with rediscovering the theory in 1952; John Bell was its main advocate from the 1960s to the 1980s. The wavefunction evolves by the ordinary Schrödinger equation, and in addition each particle has a definite position at all times. The guiding equation sets each particle’s velocity from the wavefunction at the actual configuration. The entry notes that this velocity is the probability current divided by the probability density."),
        math([
          "v = (ħ/m) · Im( ψ* ∂ψ/∂x ) / (ψ* ψ) = (ħ/m) · Im( ψ′/ψ )",
          "plane wave ψ = e^(ikx):  ψ′/ψ = ik,  so  v = ħk/m = p/m",
          "ψ = a e^(ikx) + b e^(−ikx):  v(x) = (ħk/m) · (a² − b²) / (a² + b² + 2ab cos 2kx)",
        ], "The one-dimensional guiding equation, its plane-wave check, and the result for two counter-propagating waves with real amplitudes a and b (derived below)."),
        p("For two counter-propagating waves the derivation takes three lines. With ψ = a e^(ikx) + b e^(−ikx), the derivative is ψ′ = ik(a e^(ikx) − b e^(−ikx)). Multiplying top and bottom of ψ′/ψ by the conjugate of ψ gives a numerator ik[(a² − b²) + 2iab sin 2kx] and a denominator |ψ|² = a² + b² + 2ab cos 2kx. The imaginary part of ψ′/ψ is therefore k(a² − b²)/|ψ|², which is the third line above."),
        example(
          "A particle that speeds up where |ψ|² is small",
          "Take a = 1, b = 0.5 and measure velocities in units of ħk/m. Then a² − b² = 0.75.",
          "At x = 0: |ψ|² = 1 + 0.25 + 1 = 2.25, so v = 0.75/2.25 = 0.333.",
          "At kx = π/4: cos(π/2) = 0, so |ψ|² = 1.25 and v = 0.75/1.25 = 0.6.",
          "At kx = π/2: cos π = −1, so |ψ|² = 1.25 − 1 = 0.25 and v = 0.75/0.25 = 3.",
          "The product |ψ|²·v is 0.75 at every point: the probability current is uniform, so the particles hurry through the low-density regions and linger in the dense ones. With a = b (a pure standing wave) the numerator vanishes and the particle stands still."
        ),
        math([
          "import numpy as np",
          "a, b = 1.0, 0.5                       # psi = a e^{ix} + b e^{-ix}, k = 1",
          "x = np.array([0.0, np.pi / 4, np.pi / 2])",
          "h = 1e-6",
          "psi = lambda x: a * np.exp(1j * x) + b * np.exp(-1j * x)",
          "dpsi = (psi(x + h) - psi(x - h)) / (2 * h)       # finite-difference derivative",
          "v = np.imag(dpsi / psi(x))                       # velocity in units of hbar k / m",
          "rho = np.abs(psi(x))**2",
          "print('v   =', np.round(v, 6))",
          "print('rho =', np.round(rho, 6))",
          "print('rho*v =', np.round(rho * v, 6))",
        ], "Run on 23 December 2026 with NumPy 2.5.3. The derivative is taken numerically, so the check does not reuse the formula."),
        math([
          "v   = [0.333333 0.6      3.      ]",
          "rho = [2.25 1.25 0.25]",
          "rho*v = [0.75 0.75 0.75]",
        ], "Output of the listing above, quoted exactly."),
        p("The theory is deterministic: the initial configuration and the wavefunction fix every later position, and randomness reflects our ignorance of initial positions, distributed as |ψ|². In the double-slit experiment, Goldstein’s entry says, each particle passes through one slit while its guiding wave passes through both, and the wave’s interference steers the trajectories. Measurement poses no special problem because records are made of particle positions; the entry’s phrase is that in Bohmian mechanics pointers always point. The price is non-locality: with an entangled wavefunction a particle’s velocity can depend on where distant particles are. The entry attributes this to quantum theory itself, citing Bell’s analysis that any single-world version is non-local, and notes that quantum equilibrium prevents it from being used to send signals."),
      ],
    },
    {
      id: "collapse",
      heading: "Collapse models: change the equation, then test it",
      blocks: [
        p("Angelo Bassi’s entry on collapse theories (revised September 2025) describes the 1986 model of Ghirardi, Rimini and Weber as a phenomenological attempt to solve a foundational problem. Each particle occasionally undergoes a spontaneous localisation, at random times, that confines its wavefunction to a small region. The model has two parameters, and the entry gives the GRW choice as a frequency f = 10⁻¹⁶ s⁻¹ and a width d = 10⁻⁵ cm, which is 10⁻⁷ m."),
        p("The key mechanism is amplification. In a pointer made of N constituents in a superposition of two positions, a localisation of any one constituent suppresses the whole superposition, so the rate adds up to N f. The entry states the consequence: a microscopic system localises on average every hundred million years, a macroscopic one every 10⁻⁷ seconds. The listing below tabulates 1/(N f)."),
        math([
          "import numpy as np",
          "f = 1e-16                             # GRW localization rate per particle, 1/s",
          "year = 365.25 * 24 * 3600",
          "for N in [1, 1e4, 1e10, 1e16, 1e23]:",
          "    t = 1 / (N * f)                   # mean time to the first localization",
          "    print(f'N = {N:.0e}: {t:.1e} s = {t / year:.1e} years')",
        ], "Run on 23 December 2026 with NumPy 2.5.3. The particle numbers are illustrations chosen for this page."),
        math([
          "N = 1e+00: 1.0e+16 s = 3.2e+08 years",
          "N = 1e+04: 1.0e+12 s = 3.2e+04 years",
          "N = 1e+10: 1.0e+06 s = 3.2e-02 years",
          "N = 1e+16: 1.0e+00 s = 3.2e-08 years",
          "N = 1e+23: 1.0e-07 s = 3.2e-15 years",
        ], "Output of the listing above, quoted exactly."),
        p("One particle waits about 3.2 × 10⁸ years, which the entry rounds to a hundred million years. With 10⁴ particles (an illustration) the wait is about 32,000 years, with 10¹⁰ about 11.6 days. The entry’s 10⁻⁷ s for a macroscopic object corresponds to N = 10²³; the entry does not state N, so that value is this page’s calculation from 1/(N f)."),
        p("Because the dynamics differ from standard quantum mechanics, the model can be tested, and Bassi’s entry reviews the tests. Interference with large molecules such as C₆₀ and C₇₀ cannot yet reach the GRW rate. Bounds come from optomechanical systems, including cantilevers, gravitational-wave detectors and LISA Pathfinder, from cold atoms, and, the entry says, most strongly from searches for spontaneous X-ray emission in germanium detectors. Overall, the entry says, experiments now constrain f to just below 10⁻¹³ s⁻¹ at d = 10⁻⁷ m."),
        example(
          "How much room is left?",
          "The experimental ceiling is about 10⁻¹³ s⁻¹ and the GRW value is 10⁻¹⁶ s⁻¹, so the original choice sits a factor 10⁻¹³/10⁻¹⁶ = 1,000 below the excluded region.",
          "Adler proposed raising f by a factor of about 10⁹. That gives 10⁻¹⁶ × 10⁹ = 10⁻⁷ s⁻¹, a million times above the ceiling. Bassi’s entry describes Adler’s value as incompatible with the data unless the collapse noise is not white.",
          "The entry also reports that the gravity-related Diósi–Penrose model has been falsified experimentally, at least in its simplest form (Donadi and colleagues, 2021), and estimates that Penrose-style reduction would need about 10¹⁸ displaced nucleons, roughly a Planck mass, to act on the timescales of human perception."
        ),
        p("Collapse models have their own philosophical problems. One, raised by Shimony in 1990, is the tails problem: a localised wavefunction keeps non-zero tails over all of space, so a pointer is never perfectly in one place. Bassi’s entry argues that this comes from reading the wavefunction as a probability amplitude, and proposes treating the mass density as the physical reality instead."),
      ],
    },
    {
      id: "info",
      heading: "Information-based views: QBism and relational quantum mechanics",
      blocks: [
        p("Richard Healey’s entry on quantum-Bayesian and pragmatist views (revised September 2026) says QBism grew out of work by Carlton Caves, Christopher Fuchs and Rüdiger Schack around 2002; Caves no longer counts himself a QBist, and N. David Mermin later joined. For a QBist a quantum state is one agent’s degrees of belief about her own future experiences, not a description of the system. The Born rule is a norm of rational coherence that supplements ordinary probability theory, not a law of nature. A measurement is an action on the world, and its outcome is that agent’s experience. A probability of 1 is subjective certainty, which lets QBists reject the EPR step from certain prediction to an element of reality."),
        p("Relational quantum mechanics, in the entry by Federico Laudisa and Carlo Rovelli, was introduced by Rovelli in 1996. Variables take values only in interactions, and those values are relative to the other system involved, much as velocity is relative in classical mechanics. Any interaction counts as a measurement, so observers and classical apparatus play no special role. The quantum state is a bookkeeping device that codes what one system has actualised about another, and there is no universal quantum state. The entry argues that perspectives still agree: comparing two records is itself an interaction, and a third system finds the records consistent."),
        table(
          ["Feature", "QBism", "Relational QM"],
          [
            ["What a state is about", "One agent’s beliefs", "Relations between two systems"],
            ["Who counts as an observer", "An agent who uses the theory", "Any physical system"],
            ["Is the theory subjective?", "Probabilities are personal", "No; values are relative, not subjective"],
            ["Introduced", "Caves, Fuchs and Schack, around 2002", "Rovelli, 1996"],
          ],
          "Compiled from the Healey and Laudisa–Rovelli entries."
        ),
      ],
    },
    {
      id: "wigner",
      heading: "Wigner’s friend as a two-qubit circuit",
      blocks: [
        p("Wigner’s friend sharpens the cat. A friend measures a qubit inside a sealed laboratory and sees a definite result. An outside observer who treats the whole laboratory as a quantum system describes it as entangled with the qubit, and in principle could reverse the friend’s measurement. The smallest model uses two qubits: q0 is the measured qubit and q1 is the friend’s memory. The friend’s measurement is a CNOT that copies the outcome into the memory, the same entangling model of measurement used in the cat lesson."),
        circuit({
          title: "Friend records, outsider tests for interference",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "Without the friend, H followed by H returns q0 to |0⟩ every time. Here the friend’s memory q1 copies q0 between the two Hadamards. Does q0 still come back to 0?",
          explain: "All four strings 00, 01, 10 and 11 appear with probability 0.25 each (sampled counts scatter around 256). The rightmost bit is q0, and it is 0 or 1 at random: the record in q1 removed the interference, as a which-path record does. The simulator applies only unitary gates; the CNOT stands for the friend’s measurement. QuantumAtlas simulation.",
        }),
        circuit({
          title: "The outsider reverses the friend’s measurement first",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "Now the outsider applies a second CNOT, which erases the friend’s record by running the measurement backwards, before the final Hadamard. What comes out?",
          explain: "Only 00, with probability 1. Undoing the record restores the interference completely, which is possible only because the friend was treated as a quantum system whose evolution can be reversed. Nothing like this has been done with a macroscopic observer; the experiment described below used a photon’s path as the friend. QuantumAtlas simulation.",
        }),
        p("In 2020 Kok-Wei Bong and seven co-authors turned an extended version of this story into an experiment. In their scenario two friends, Charlie and Debbie, measure entangled spin-½ particles, and two space-like separated superobservers, Alice and Bob, each pick one of three settings. Setting 1 simply asks the friend for the result, which in the circuits above means reading q1. Settings 2 and 3 reverse the friend’s measurement, as the second circuit does, and then measure the particle directly."),
        p("Their theorem says that if a superobserver can perform arbitrary quantum operations on an observer, no theory can satisfy all three of these assumptions, which together they call Local Friendliness: absoluteness of observed events (an observed event is a single real event, not relative to anyone), no-superdeterminism (the friends’ outcomes are uncorrelated with later free choices of setting) and locality (a probability is unchanged by conditioning on a distant free choice). They derive inequalities from these assumptions and argue that the result constrains reality more strongly than Bell’s theorem."),
        example(
          "What the photonic test showed, and what it did not",
          "The friends were the path of a photon inside an interferometer; the photon pairs came from spontaneous parametric down-conversion. The authors state plainly that a two-path qubit is not the macroscopic, sentient observer Wigner had in mind, and call the experiment a proof of principle.",
          "For their ‘genuine’ Local Friendliness inequality the bound allowed by the three assumptions is 6 and quantum theory allows up to 7.345, a ratio of 7.345/6 = 1.224. The measured violations appear only in a figure; the text reports that the data at the two highest values of the state parameter μ violate this inequality and that the first Local Friendliness violation appeared at a state parameter of 0.87.",
          "The authors say the separation, efficiency and freedom-of-choice loopholes were not closed. They suggest that simulated AI agents on a large quantum computer could one day serve as friends, and note that objective collapse theories offer a way for Local Friendliness to survive with real observers."
        ),
        table(
          ["View", "How it reads the friend’s result"],
          [
            ["Many-worlds", "Both outcomes occur, each in its own world (Vaidman); in this unitary picture the outsider’s reversal, as in the second circuit, recombines them"],
            ["Pilot-wave", "The outcome was fixed by particle positions; pointers always point (Goldstein)"],
            ["Collapse models", "A macroscopic friend localises within about 10⁻⁷ s (Bassi), so the reversal would fail; Bong and colleagues name collapse theories as a way for Local Friendliness to hold with real observers"],
            ["QBism", "Outcomes belong to agents, which is how QBists answer the paradox (Healey, citing DeBrota, Fuchs and Schack, 2020)"],
            ["Relational QM", "The friend’s result is a fact relative to the friend; Laudisa and Rovelli use the cat to argue that an inside measurement does not collapse the outside description"],
            ["Copenhagen family", "No single answer; Faye’s entry says Bohr denied that observers directly affect outcomes, and that Wigner’s own observer-based view was not Bohr’s"],
          ],
          "How each family handles the friend, compiled from the entries cited. Which assumption of Local Friendliness each view gives up is a further question the Bong paper raises."
        ),
      ],
    },
    {
      id: "bell",
      heading: "What Bell’s theorem settles and what it leaves open",
      blocks: [
        p("The Bell’s theorem lesson derives the inequalities and reviews the experiments. The part needed here takes one paragraph. If each of Alice’s results A, A′ and Bob’s results B, B′ were a definite ±1 fixed in advance, then S = AB − AB′ + A′B + A′B′ = A(B − B′) + A′(B + B′). One bracket is 0 and the other ±2, so |S| = 2 for every one of the 2⁴ = 16 assignments; I checked all 16 by brute force, and any average over them is at most 2. Quantum mechanics predicts up to 2√2 = 2.828 for an entangled pair."),
        table(
          ["View", "How it accommodates |S| above 2"],
          [
            ["Pilot-wave", "Accepts non-locality; Goldstein cites Bell’s analysis that any single-world version of quantum theory is non-local, with no signalling in quantum equilibrium"],
            ["QBism", "Denies non-local physical influences; Bell correlations are patterns in each agent’s experience (Healey)"],
            ["Many-worlds", "Every outcome occurs, so the counting step’s premise that each run has one definite value per quantity does not hold in the same form; see the Bell’s theorem lesson"],
            ["Collapse models", "Single-world, so by the analysis Goldstein cites they too must be non-local"],
          ],
          "The violation narrows the field to views that drop at least one premise of the counting argument. It does not pick among them."
        ),
      ],
    },
    {
      id: "survey",
      heading: "What physicists answered: the 2011 Traunkirchen poll",
      blocks: [
        p("Maximilian Schlosshauer, Johannes Kofler and Anton Zeilinger gave a poll to the participants of a conference titled “Quantum Physics and the Nature of Reality”, held at the International Academy Traunkirchen, Austria, on 3–7 July 2011. Thirty-three participants completed it. Multiple answers were allowed because options often overlapped, so columns do not add to 100%. The authors call it a snapshot of views in quantum foundations and say it cannot claim to be representative."),
        table(
          ["Favourite interpretation (Question 12)", "Share of 33"],
          [
            ["Copenhagen", "42%"],
            ["Information-based / information-theoretical", "24%"],
            ["Everett (many worlds and/or many minds)", "18%"],
            ["Other", "12%"],
            ["No preferred interpretation", "12%"],
            ["Objective collapse (e.g. GRW, Penrose)", "9%"],
            ["Quantum Bayesianism", "6%"],
            ["Relational quantum mechanics", "6%"],
            ["Consistent histories, de Broglie–Bohm, modal, statistical, transactional", "0% each"],
          ],
          "From Schlosshauer, Kofler and Zeilinger (2013). The column sums to 129%, which is the multiple-answer effect."
        ),
        table(
          ["Question", "Answers (Traunkirchen, 33 respondents)"],
          [
            ["Measurement problem (Q5)", "Solved or will be solved another way 39%; pseudoproblem 27%; none of the above 27%; severe difficulty threatening quantum mechanics 24%; solved by decoherence 15%"],
            ["Quantum state (Q9)", "Mix of epistemic and ontic 33%; epistemic/informational 27%; ontic 24%; other 12%; purely statistical 3%"],
            ["Properties well defined before measurement (Q2)", "Yes in some cases 52%; no 48%; undecided 9%; yes in all cases 3%"],
            ["Einstein’s view of quantum mechanics (Q3)", "Is wrong 64%; will turn out wrong 12%; wait and see 12%; will turn out correct 6%; is correct 0%"],
            ["A working, useful quantum computer (Q8)", "In 10 to 25 years 42%; in 25 to 50 years 30%; never 15%; within 10 years 9%; in 50 to 100 years 0%"],
          ],
          "Same paper and the same multiple-answer caveat."
        ),
        p("In headcounts, 42% of 33 is about 14 people, so a single changed answer moves a row by 3 points. The quantum-computer row is now a historical record: in July 2011, 42% of this group expected a useful machine within 10 to 25 years and 15% expected none ever. It records opinion at that date, not evidence about today."),
      ],
    },
    {
      id: "audience",
      heading: "Three polls, three answers: the audience decides",
      blocks: [
        p("Travis Norsen and Sarah Nelson put the same questionnaire to attendees of “Quantum Theory Without Observers III” in Bielefeld, Germany, in late April 2013, and got 76 responses from roughly 100 attendees. In July 2025 Nature published a far larger survey: Elizabeth Gibney reported that more than 15,000 researchers with recent quantum-mechanics papers were emailed, attendees of the Heligoland centenary meeting were invited, and more than 1,100 responded, mostly physicists."),
        table(
          ["Poll", "Respondents", "Who", "Copenhagen", "Everett", "de Broglie–Bohm", "Collapse"],
          [
            ["Traunkirchen, July 2011", "33", "Foundations conference", "42%", "18%", "0%", "9%"],
            ["Bielefeld, April 2013", "76", "Meeting on observer-free formulations", "4%", "0%", "63%", "16%"],
            ["Nature, 2025", "more than 1,100", "Authors of recent quantum papers plus meeting attendees, self-selected", "36%", "15%", "7%", "about 4%"],
          ],
          "From Schlosshauer et al. (2013), Norsen and Nelson (2013) and Nature’s survey report as reproduced by Scientific American (30 July 2025). Categories differ slightly between polls."
        ),
        p("The Bielefeld result is almost the mirror image of Traunkirchen: 63% for de Broglie–Bohm against 0%, and 4% for Copenhagen against 42%. Norsen and Nelson draw the lesson themselves, writing that it is “rather difficult to conclude anything of scientific significance from the poll” and that none of these polls should be read as capturing more than “the views of a small and biased minority.”"),
        p("The Nature survey is larger but not random. Its other reported results: epistemic-type views 17% (up from about 7% in a 2016 survey of 149 physicists, with different categories and methods), relational quantum mechanics 4%; 36% said the wavefunction represents something real, 47% that it is simply a useful tool and 8% that it describes subjective beliefs; only 24% thought their favoured interpretation was correct; and 45% said there is a boundary between quantum and classical, 45% that there is not, with 10% unsure. The report notes the sample was self-selected, only 8% of respondents were women, and over 100 people wrote in their own interpretation."),
        example(
          "How big is pure sampling error?",
          "Suppose, unrealistically, that each poll were a random sample. The standard error of a proportion is √(p(1 − p)/n), and a 95% interval is about ±1.96 standard errors.",
          "Traunkirchen, Copenhagen: √(0.42 × 0.58 / 33) = 0.086, so ±16.8 points, about 25% to 59%.",
          "Bielefeld, de Broglie–Bohm: √(0.63 × 0.37 / 76) = 0.055, so ±10.9 points, about 52% to 74%.",
          "Nature, Copenhagen with n = 1,100: √(0.36 × 0.64 / 1100) = 0.0145, so ±2.8 points, about 33% to 39%.",
          "The Traunkirchen and Nature intervals for Copenhagen overlap, while Bielefeld’s 4% is far outside both. Sampling error alone cannot explain a gap from 4% to 42%; who was asked can. For the Nature poll the ±2.8 points is small next to the unknown self-selection bias, which no formula here measures."
        ),
        callout("Reading any poll on interpretations", "Ask who was asked, how they were recruited, and whether several answers were allowed. None of the three polls here is a random sample of physicists, and each source says so."),
        table(
          ["Measurement problem (Q5)", "Traunkirchen (33)", "Bielefeld (76)"],
          [
            ["Solved or will be solved another way", "39%", "51%"],
            ["A severe difficulty threatening quantum mechanics", "24%", "37%"],
            ["A pseudoproblem", "27%", "12%"],
            ["Solved by decoherence", "15%", "3%"],
            ["None of the above", "27%", "9%"],
          ],
          "The same question at two meetings. Columns sum to 132% and 112% because multiple answers were allowed."
        ),
        p("Bielefeld also differed on the state (ontic 45% against 24%; epistemic 9% against 27%) and on Einstein (28% said his view is correct, against 0%). The pattern follows the audience, and that pattern is the finding."),
      ],
    },
    {
      id: "choose-interpretation",
      heading: "How people choose without a decisive experiment",
      blocks: [
        p("Because the views that keep the standard equations agree on every number, choosing among them is not currently an experimental matter, and people weigh other criteria. The table names the criteria and where each view stands, using only what the cited entries state."),
        table(
          ["Criterion", "Question it asks", "Where the views differ"],
          [
            ["Economy of laws", "How many dynamical laws?", "Many-worlds keeps one (Schrödinger) at the cost of many worlds; pilot-wave adds a guiding equation and positions"],
            ["Determinism", "Does the present fix the future?", "Pilot-wave and many-worlds are deterministic; GRW collapses are random"],
            ["Locality", "Are there influences at a distance?", "Pilot-wave accepts them without signalling; QBism denies them"],
            ["Role of observers", "Is measurement special?", "Relational QM and pilot-wave treat it as ordinary physics; QBism ties outcomes to agents"],
            ["Testability", "Does it predict anything new?", "Collapse models do, and are bounded at f below about 10⁻¹³ s⁻¹"],
            ["Probability", "Where do Born weights come from?", "Born’s statistical reading, a standard Copenhagen feature (Faye); quantum equilibrium in pilot-wave; a contested derivation in many-worlds; a coherence norm in QBism"],
          ],
          "A map of the trade-offs, not a ranking."
        ),
        p("The Nature survey suggests most physicists hold their choice loosely: only 24% called their favourite interpretation correct, and the rest described it as adequate or useful in some circumstances. That is a reasonable stance for a reader too. Work through the numbers on this page, notice which criterion in the table you weigh most, and treat your choice as provisional."),
      ],
    },
    {
      id: "qc",
      heading: "What this means for building and programming quantum computers",
      blocks: [
        ul(
          "Circuit statistics are the same under every view that keeps the standard equations, and under pilot-wave theory in quantum equilibrium.",
          "Vaidman’s entry notes that Deutsch and Jozsa’s work makes the parallel-worlds picture of quantum algorithms intuitively appealing, since interference among parallel computations produces the answer. It also reports critics, including Steane, Duwell and Cuffaro, who argue that this conflates computational branches with decoherent worlds, because quantum computers are engineered to avoid decoherence.",
          "Collapse models are the one family that would limit how large a coherent computation can grow. At the GRW rate, a register of 10¹⁰ particles in one superposition would wait about 11.6 days for a collapse, because the effect grows only with the number of particles sharing one superposition.",
          "Bong and colleagues propose that a large quantum computer could one day host simulated agents as Wigner’s friends, which would make interpretation-sensitive experiments a possible use of the hardware itself."
        ),
        p("Treat claims that a quantum computer proves many worlds, or that a Bell test proves one interpretation, with caution. A working quantum computer tests the standard predictions, which the leading views share."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misconceptions",
      blocks: [
        table(
          ["Misconception", "Better statement"],
          [
            ["“Bohr believed in wavefunction collapse”", "Faye’s entry says Bohr never discussed collapse and treated the wavefunction as symbolic."],
            ["“In many-worlds every branch is equally likely”", "Branch counting gives wrong predictions; the 20-qubit run shows 5.8% of branches carrying 84.4% of the weight."],
            ["“Pilot-wave theory was refuted by Bell”", "Bell ruled out local hidden variables; pilot-wave theory is non-local, and Bell was its main advocate."],
            ["“Most physicists are Copenhagenists”", "The largest share in the 2025 Nature survey was 36%, in a self-selected sample, and only 24% thought their choice correct."],
          ],
          "Misconceptions, each corrected from a source or computation on this page."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice with worked answers",
      blocks: [
        check(
          ["P1. In the three-qubit example with p(1) = 0.2, what is the weight of the branch with all three outcomes equal to 1, and what fraction of the 8 branches is it?", "Weight 0.2³ = 0.008, while it is 1 branch of 8, a fraction of 0.125. Counting overstates it by a factor 0.125/0.008 = 15.6."],
          ["P2. For the same three qubits, find the total weight of branches with at least two 1s, and compare with the branch share.", "Weight 0.096 + 0.008 = 0.104. Branches: 3 + 1 = 4 of 8 = 0.5. Counting predicts at least two 1s half the time; the Born rule says 10.4%."],
          ["P3. In the 20-qubit run, the branches with 2 to 6 ones carry weight 0.8441. What weight lies outside that window, and what share of branches?", "Weight 1 − 0.8441 = 0.1559, and branch share 1 − 0.0576 = 0.9424. Almost 94% of branches are atypical, yet together they carry under 16% of the weight."],
          ["P4. Using v = (ħk/m)(a² − b²)/(a² + b² + 2ab cos 2kx) with a = 1, b = 0.5, find v at kx = π/4 and check the current |ψ|²v.", "cos(π/2) = 0, so |ψ|² = 1.25 and v = 0.75/1.25 = 0.6 ħk/m. The current is 1.25 × 0.6 = 0.75, the same as at x = 0 (2.25 × 0.333) and at kx = π/2 (0.25 × 3)."],
          ["P5. What does the guiding equation give for a = b, a pure standing wave?", "a² − b² = 0, so v = 0 everywhere away from the nodes: a Bohmian particle in a real standing wave is at rest, although standard quantum mechanics gives momentum results +ħk and −ħk with equal probability for this state."],
          ["P6. In the GRW model with f = 10⁻¹⁶ s⁻¹, how long until a superposition shared by 10²⁰ particles collapses, on average?", "1/(N f) = 1/(10²⁰ × 10⁻¹⁶) = 10⁻⁴ s, a tenth of a millisecond."],
          ["P7. How many particles must share a superposition for the mean GRW collapse time to be 1 ms?", "N = 1/(f t) = 1/(10⁻¹⁶ × 10⁻³) = 10¹⁹ particles."],
          ["P8. Experiments bound f to just below 10⁻¹³ s⁻¹. If f were at that bound, what would the single-particle collapse time be?", "1/10⁻¹³ = 10¹³ s, which is 10¹³/(3.156 × 10⁷ s per year) ≈ 3.2 × 10⁵ years, a thousand times shorter than the GRW value of about 3.2 × 10⁸ years but still invisible for one particle."],
          ["P9. In the first Wigner’s friend circuit (H, CNOT, H on q0), what is the probability that q0 reads 1? Why is it not 0?", "0.5 (strings 01 and 11 each 0.25). The CNOT copied q0 into the friend’s memory q1, and that record makes the two paths distinguishable, so the second Hadamard cannot interfere them back to |0⟩."],
          ["P10. A poll of n = 50 finds 30% for one option. What is the approximate 95% margin of sampling error, and why might it still mislead?", "√(0.3 × 0.7/50) = 0.065, so ±1.96 × 0.065 = ±12.7 points. It assumes a random sample; a poll at a specialist meeting is self-selected, and the Traunkirchen and Bielefeld results show that bias can dwarf this figure."],
          ["P11. Does a measured CHSH value above 2 rule out pilot-wave theory? Does it rule out QBism?", "Neither. Pilot-wave theory is explicitly non-local, as Goldstein’s entry explains, and QBism reinterprets the correlations without physical influences, as Healey’s entry describes. A value above 2 rules out local theories with pre-assigned single outcomes."],
        ),
      ],
    },
  ],
  refs: [
    { title: "A Snapshot of Foundational Attitudes Toward Quantum Mechanics", url: "https://arxiv.org/pdf/1301.1069", publisher: "M. Schlosshauer, J. Kofler, A. Zeilinger, arXiv:1301.1069 (published 2013)", note: "Opened 23 December 2026 (full text). Checked: 33 completed questionnaires (35 participants) at “Quantum Physics and the Nature of Reality”, International Academy Traunkirchen, Austria, 3–7 July 2011; multiple answers allowed; the authors’ description of a snapshot that cannot claim to be representative; every percentage quoted for Questions 2, 3, 5, 8, 9 and 12." },
    { title: "Yet Another Snapshot of Foundational Attitudes Toward Quantum Mechanics", url: "https://arxiv.org/pdf/1306.4646v2", publisher: "T. Norsen and S. Nelson, arXiv:1306.4646", note: "Opened 23 December 2026 (full text). Checked: 76 respondents of roughly 100 attendees at “Quantum Theory Without Observers III”, Bielefeld, late April 2013; Question 12 results (de Broglie–Bohm 63%, objective collapse 16%, Copenhagen 4%, Everett 0%); Questions 3, 5 and 9; the two quoted caveats on scientific significance and a small and biased minority." },
    { title: "Physicists Can’t Agree on What Quantum Mechanics Says about Reality (reproduced from Nature)", url: "https://scientificamerican.com/article/physicists-divided-on-what-quantum-mechanics-says-about-reality", publisher: "Elizabeth Gibney, Nature, reproduced by Scientific American, 30 July 2025", note: "Opened 23 December 2026. Checked: more than 15,000 researchers emailed plus Heligoland meeting attendees invited; more than 1,100 responses; Copenhagen 36% (almost half of experimentalists, 33% of theorists, 20% in foundations), epistemic views 17% (about 7% in a 2016 survey of 149), many worlds 15%, Bohmian 7%, spontaneous collapse about 4%, relational 4%; wavefunction real 36%, tool 47%, subjective 8%; 24% think their interpretation correct; quantum–classical boundary 45/45/10; self-selection, 8% women, over 100 write-in interpretations." },
    { title: "Copenhagen Interpretation of Quantum Mechanics", url: "https://plato.stanford.edu/entries/qm-copenhagen/", publisher: "Stanford Encyclopedia of Philosophy (Jan Faye, revised 31 May 2024)", note: "Opened 23 December 2026. Checked: no single Copenhagen interpretation; the label introduced by critics and, citing Howard (2004), apparently first used by Heisenberg in 1955; Bohr on classical concepts within limits set by the quantum of action; complementarity presented at Como in 1927; Bohr never discussing collapse and treating the wavefunction as symbolic; Heisenberg treating collapse as a real process; the commonly attributed features." },
    { title: "Many-Worlds Interpretation of Quantum Mechanics", url: "https://plato.stanford.edu/entries/qm-manyworlds/", publisher: "Stanford Encyclopedia of Philosophy (Lev Vaidman, revised 17 June 2026)", note: "Opened 23 December 2026. Checked: origin in Everett’s 1957 relative-state paper; the definition of a world; the role of decoherence in stable branching and the preferred basis; the measure of existence μᵢ = |αᵢ|² and the probability postulate; the Deutsch (1999) and Wallace decision-theoretic argument and its critics; Belinfante and Putnam’s criticism of branch counting; the discussion of quantum computation, Deutsch and Jozsa, and critics Steane, Duwell and Cuffaro." },
    { title: "Bohmian Mechanics", url: "https://plato.stanford.edu/ENTRIES/qm-bohm/", publisher: "Stanford Encyclopedia of Philosophy (Sheldon Goldstein, revised 20 September 2025)", note: "Opened 23 December 2026. Checked: the guiding equation with velocity (ħ/m) Im(ψ*∂ψ/ψ*ψ) as current over density; quantum equilibrium |ψ|² preserved and reproducing quantum predictions; determinism; de Broglie 1927, Bohm 1952, Bell as main proponent; the double-slit description; ‘pointers always point’; non-locality attributed to quantum theory via Bell’s analysis, with no signalling in equilibrium." },
    { title: "Collapse Theories", url: "https://plato.stanford.edu/ENTRIES/qm-collapse/", publisher: "Stanford Encyclopedia of Philosophy (Angelo Bassi, revised 30 September 2025)", note: "Opened 23 December 2026. Checked: GRW (1986) with f = 10⁻¹⁶ s⁻¹ and d = 10⁻⁵ cm; the sentences giving localisation every hundred million years for a microscopic system and every 10⁻⁷ s for a macroscopic one (no value of N given); CSL (Pearle 1989; Ghirardi, Pearle, Rimini 1990); the experimental review and the statement that constraints lie just below f = 10⁻¹³ s⁻¹ at d = 10⁻⁷ m; Adler’s factor of about 10⁹ judged incompatible unless the noise is non-white; Diósi–Penrose simplest form falsified (Donadi et al. 2021); about 10¹⁸ nucleons for gravity-related reduction; Shimony’s tails problem and the mass-density reply." },
    { title: "Quantum-Bayesian and Pragmatist Views of Quantum Theory", url: "https://plato.stanford.edu/entries/quantum-bayesian/", publisher: "Stanford Encyclopedia of Philosophy (Richard Healey, revised 8 September 2026)", note: "Opened 23 December 2026. Checked: QBism’s origin with Caves, Fuchs and Schack around 2002, Caves no longer a QBist, Mermin joining; states as an agent’s degrees of belief; the Born rule as a coherence norm; measurement outcomes as experiences; probability 1 as subjective certainty; the Wigner’s friend response citing DeBrota, Fuchs and Schack (2020); denial of non-local influences; Healey’s pragmatist view of objective but relational states." },
    { title: "Relational Quantum Mechanics (Winter 2024 archived edition)", url: "https://plato.stanford.edu/archives/win2024/entries/qm-relational/", publisher: "Stanford Encyclopedia of Philosophy (Federico Laudisa and Carlo Rovelli, substantive revision 8 October 2019)", note: "Opened 23 December 2026. Checked: introduced by Rovelli in 1996; values only at interactions and relative to the other system; any interaction a measurement with no special role for observers; the state as relative to two systems and no universal state; the claim that this is relational, not subjective; the argument that perspectives agree because comparison is itself an interaction; the cat example. The entry does not discuss Wigner’s friend directly, so the table on this page cites only its cat argument." },
    { title: "A strong no-go theorem on the Wigner’s friend paradox", url: "https://arxiv.org/pdf/1907.05607v3", publisher: "K.-W. Bong, A. Utreras-Alarcón, F. Ghafari, Y.-C. Liang, N. Tischler, E. G. Cavalcanti, G. J. Pryde, H. M. Wiseman, arXiv:1907.05607 (Nature Physics, DOI 10.1038/s41567-020-0990-x)", note: "Opened 23 December 2026 (abstract page and full text v3). Checked: eight authors, DOI and July 2019 submission; the three Local Friendliness assumptions; the two-friend, two-superobserver scenario with three settings, setting 1 asking and settings 2 and 3 reversing; friends modelled by a photon’s path, pairs from down-conversion; the authors’ caveat that this is not a macroscopic sentient observer; genuine LF bound 6 against a quantum maximum of 7.345; first LF violation at μ = 0.87 and genuine-LF violations at the two highest μ; Bell-but-not-LF violations at μ = 0.80 and 0.81; loopholes not closed; the AI-agent outlook and the collapse-theory escape." },
  ],
};
