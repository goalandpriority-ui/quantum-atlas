import type { Person } from "../people";

export const person: Person = {
  slug: "wojciech-zurek",
  name: "Wojciech H. Zurek",
  born: "1951",
  nationality: "Educated in Poland (Kraków); career in the United States",
  field: "Theoretical physics: quantum foundations, decoherence, quantum information, phase transition dynamics",
  affiliations: [
    "Los Alamos National Laboratory (Theoretical Division)",
    "California Institute of Technology (Tolman Fellow)",
    "Santa Fe Institute (external faculty)",
    "University of California, Santa Barbara (visiting professor)",
    "University of Ulm (Albert Einstein Professorship)",
  ],
  era: "foundations",
  shortBio:
    "Los Alamos theorist who co-proved the no-cloning theorem, built the theory of decoherence and pointer states, proposed quantum Darwinism and gave his name to the Kibble–Zurek mechanism.",
  whyTheyMatter:
    "Zurek’s work explains two facts that every quantum engineer lives with. First, an unknown quantum state cannot be copied, which he and William Wootters showed in 1982 and which underlies quantum key distribution and the shape of quantum error correction. Second, quantum states leak into their surroundings: the environment keeps “measuring” a system and wipes out superpositions, usually in a tiny fraction of the time the system takes to lose energy. His decoherence programme explains why the everyday world looks classical, and it gives a precise language for why qubits fail. Separately, his 1985 proposal on defect formation, now the Kibble–Zurek mechanism, became a standard test for quantum simulators.",
  life: [
    { year: "1951", event: "Born, according to his Los Alamos home page." },
    { year: "1974", event: "Completes an MSc in Kraków, Poland." },
    { year: "1979", event: "Completes a PhD in Austin, Texas; then spends two years at Caltech as a Tolman Fellow." },
    { year: "1981", event: "Publishes “Pointer basis of quantum apparatus” in Physical Review D (15 September), listing the University of Texas at Austin and Caltech as affiliations." },
    { year: "1982", event: "With William Wootters, publishes “A single quantum cannot be cloned” in Nature (October)." },
    { year: "1984", event: "Joins Los Alamos National Laboratory as a J. Robert Oppenheimer Fellow." },
    { year: "1985", event: "Publishes “Cosmological experiments in superfluid helium?” in Nature, volume 317, the proposal behind the Kibble–Zurek mechanism." },
    { year: "1991", event: "Becomes leader of the Theoretical Astrophysics Group at Los Alamos (to 1996); publishes “Decoherence and the transition from quantum to classical” in Physics Today." },
    { year: "1996", event: "Named a Laboratory Fellow in the Los Alamos Theoretical Division." },
    { year: "2001", event: "Posts the review “Decoherence, einselection, and the quantum origins of the classical” on arXiv (24 May); it appears in Reviews of Modern Physics in 2003." },
    { year: "2002", event: "Posts the envariance paper on arXiv (7 November), later in Physical Review Letters, arguing for a derivation of Born’s rule." },
    { year: "2005", event: "Receives the Alexander von Humboldt Prize; with Uwe Dorner and Peter Zoller, extends defect-formation theory to a quantum phase transition (Physical Review Letters)." },
    { year: "2009", event: "Receives the Marian Smoluchowski Medal of the Polish Physical Society; publishes the review “Quantum Darwinism” in Nature Physics." },
    { year: "2010", event: "Physics Today reports his Albert Einstein Professorship Prize from the Foundation of the University of Ulm, a visiting professorship of about three months a year for five years." },
    { year: "2019", event: "Co-authors, with Fedor Jelezko’s team, a Physical Review Letters study of redundant information in nuclear spins around a nitrogen-vacancy centre." },
    { year: "2024", event: "Elected to the US National Academy of Sciences, as announced by Los Alamos on 20 May 2024." },
  ],
  story: [
    {
      heading: "From Kraków to Austin and Caltech",
      paras: [
        "Wojciech Hubert Zurek’s Los Alamos home page gives the outline of his early training in two lines: a master’s degree in Kraków, Poland, in 1974, and a doctorate in Austin, Texas, in 1979. The page does not name his supervisor or thesis topic, and this profile does not guess them. What his early papers show is a young theorist moving between thermodynamics, information and the measurement problem, the question of how a definite result appears when a quantum system interacts with an apparatus.",
        "After Austin he spent two years at the California Institute of Technology as a Tolman Fellow. His 1981 paper on the “pointer basis” lists both the University of Texas at Austin and Caltech as his addresses, and Physical Review D records it as received on 3 April 1981 and published on 15 September 1981. That paper, discussed below, is the seed of almost everything he later did on the boundary between quantum and classical physics.",
        "Poland remained part of his professional life. Later honours include the Marian Smoluchowski Medal of the Polish Physical Society, awarded in 2009 according to his Los Alamos page “in recognition of his work on the quantum-classical transition”, and honorary doctorates from two Kraków universities, AGH University of Science and Technology and the Jagiellonian University, listed in the 2024 Los Alamos announcement of his election to the National Academy of Sciences.",
        "Two features of the early work are worth noting because they recur for four decades. The first is a habit of treating information as a physical quantity: who holds a record of a fact, how many copies exist, and what it costs to make or erase one. The second is a willingness to cross fields. The same researcher who wrote about wave packets and measuring devices in 1981 wrote about vortex lines in liquid helium in 1985, and both lines of work became central to their communities. The Santa Fe Institute, where he served as external faculty, credits him with founding its Complexity, Entropy, and Physics of Information network, a group whose name sums up that mix.",
        "The sections that follow keep the biography short and spend most of their length on the physics, because the ideas are what a reader of a quantum computing encyclopedia needs. Each idea is explained from scratch, with numbers where numbers help.",
      ],
    },
    {
      heading: "The pointer basis: which states survive?",
      paras: [
        "Textbook quantum mechanics describes measurement in two steps. First the system and the apparatus become correlated: if a spin is up, the pointer swings left; if it is down, the pointer swings right. Second, for a superposition of up and down, the combined state is a superposition of “up and left” with “down and right”. Nothing in the equations picks one branch. Worse, the same entangled state can be rewritten in other bases, so the equations do not even say which quantity the apparatus has measured. This second puzzle is often called the preferred basis problem.",
        "Zurek’s 1981 paper, “Pointer basis of quantum apparatus: Into what mixture does the wave packet collapse?”, attacks the preferred basis problem by adding a third party. A real apparatus is never isolated; it touches air, light, its supports and its own internal degrees of freedom. The abstract argues that the interaction between apparatus and environment decides which observable the apparatus has actually recorded. The preferred states, which he named the pointer basis, are eigenstates of an operator that commutes with this interaction. In effect the environment carries out a continuous non-demolition measurement of the apparatus in that basis.",
        "The logic can be pictured with a needle on a dial. Air molecules bounce off the needle constantly. If the needle points left, the scattered molecules carry away a record of “left”; if it points right, they carry away “right”. Those two positions are not disturbed by being watched, because the interaction depends on position and leaves a definite position alone. A superposition of left and right, however, is quickly turned into an entangled state of needle plus air, and the needle on its own then looks like a mixture of left and right. The positions are pointer states. Their superpositions are not.",
        "This is a claim about stability, not about collapse. Zurek did not argue that the environment chooses one outcome; he argued that it decides which set of alternatives can persist and be read. Whether a single outcome then occurs, and why, is a separate question, and he returned to it much later through envariance and quantum Darwinism.",
        "The 1981 paper and its 1982 sequel in the same journal set the vocabulary that the rest of the field adopted: pointer states, the role of the interaction Hamiltonian, and the idea that the environment is a monitoring device rather than a mere source of noise. Two decades later his Reviews of Modern Physics article organised the whole subject around these terms.",
      ],
    },
    {
      heading: "A single quantum cannot be cloned (1982)",
      paras: [
        "In October 1982 Nature published a short letter by William Wootters and Zurek titled “A single quantum cannot be cloned”. The abstract frames the question with photons. Stimulated emission in a laser can produce a second photon with the same polarisation as the first. Could some cleverer process take any single photon, in any unknown polarisation, and produce several identical copies? If so, one could measure the copies one by one and learn the exact state of the original, something quantum mechanics says a single measurement cannot do. The answer in the letter is no, and the reason given is the linearity of quantum mechanics.",
        "In a Physics Today Quick Study first printed in February 2009 and republished online in April 2025, Wootters and Zurek restated the argument with suit symbols in place of states. Suppose a machine copies two particular states perfectly, turning |♢⟩ into |♢♢⟩ and |♡⟩ into |♡♡⟩. Feed it a superposition a|♢⟩ + b|♡⟩. Because quantum evolution is linear, the output must be a|♢♢⟩ + b|♡♡⟩. A true copy would be the product of the superposition with itself, which expands to four terms, including cross terms such as ab|♢♡⟩. The two answers differ unless a or b is zero. So no machine copies every state.",
        "They also gave a second route through inner products. A unitary process preserves the overlap between states. Copying |♢⟩ and |♡⟩ would map an overlap s = ⟨♡|♢⟩ to s², and s = s² holds only when s is 0 or 1. Distinct states can therefore be cloned together only when they are orthogonal. This is why classical bits copy freely: 0 and 1 are perfectly distinguishable. The same Quick Study notes that a copier built for vertical and horizontal polarisation fails for the two diagonals, and the other way round, so without knowing the basis one cannot even pick the right copier.",
        "Reversibility gives a mirror result. Because unitary evolution can be run backwards, deleting one of two copies of an unknown state is also impossible except for orthogonal sets, a point the Quick Study mentions briefly.",
        "The letter had a co-author whose own profile on this site is short: William Wootters, then and later a collaborator of Zurek’s. QuantumAtlas also has a profile of Dennis Dieks in preparation, and its lesson on the no-cloning theorem works through further examples.",
      ],
      worked: {
        title: "Worked example: try to clone |+⟩ with a CNOT and watch it fail",
        steps: [
          "Pick a candidate cloner that works perfectly on the computational basis: the CNOT gate, with the input in the control qubit and a blank target in |0⟩. It sends |0⟩|0⟩ to |0⟩|0⟩ and |1⟩|0⟩ to |1⟩|1⟩, so 0 and 1 are copied exactly.",
          "Now feed it |+⟩ = (|0⟩ + |1⟩)/√2. By linearity the output is (|0⟩|0⟩ + |1⟩|1⟩)/√2, the Bell state Φ⁺.",
          "What we wanted was |+⟩|+⟩ = (|00⟩ + |01⟩ + |10⟩ + |11⟩)/2, with all four amplitudes equal to 1/2.",
          "Overlap between what we got and what we wanted: (1/√2)(1/2) for the |00⟩ term plus (1/√2)(1/2) for the |11⟩ term, so 1/√2 ≈ 0.707. The fidelity is the square, 0.5.",
          "Look at one output qubit alone. Tracing out the other qubit of Φ⁺ leaves the maximally mixed state I/2. Measuring it in the X basis gives “+” only half the time, while a true copy of |+⟩ would give “+” every time.",
          "The inner-product test gives the same verdict in one line: ⟨0|+⟩ = 1/√2 ≈ 0.707, but its square is 0.5. A process that preserves overlaps cannot turn 0.707 into 0.5, so no unitary cloner can copy both |0⟩ and |+⟩.",
          "Lesson: a device can copy one orthonormal basis perfectly, but it then entangles, rather than copies, any superposition of that basis.",
        ],
      },
    },
    {
      heading: "Why no-cloning shapes quantum information",
      paras: [
        "No-cloning sounds like a limitation, and in one sense it is: a quantum computer cannot back up its memory the way a laptop can. But several of the most useful quantum technologies exist because of it.",
        "Quantum key distribution is the clearest case. In the 1984 scheme of Charles Bennett and Gilles Brassard, summarised in the 2009 Quick Study, Alice sends single photons polarised at random in one of four directions, two straight and two diagonal. An eavesdropper cannot make perfect copies to keep while forwarding the originals, because the four states are not all orthogonal. Any attempt to learn the polarisation disturbs some photons, and Alice and Bob can spot the disturbance by comparing a random sample. The best an eavesdropper can do is imperfect copying, and the Quick Study points to work on optimal approximate cloning, starting with Vladimír Bužek and Mark Hillery in 1996, that sets limits on how good such copies can be.",
        "Signalling is the second case. If cloning were possible, two parties sharing entangled photons could send messages faster than light: Bob would copy his photon many times and work out which basis Alice had measured in. The Quick Study explains that a copier only works for its own basis, so the scheme fails; no-cloning is part of why entanglement and relativity coexist peacefully.",
        "Error correction is the third. Classical error correction can simply repeat a bit three times and take a majority vote. Quantum error correction cannot copy an unknown qubit, so it spreads the information into entanglement across several qubits and measures only collective properties, called syndromes, that reveal the error without revealing the data. Zurek himself contributed here: he was a co-author, with Raymond Laflamme, Cesar Miquel and Juan Pablo Paz, of the 1996 five-qubit code, which is described fully in Laflamme’s profile.",
        "Finally, no-cloning reappears in Zurek’s later work in an unexpected place. The 2024 Los Alamos announcement describes quantum Darwinism as using the no-cloning theorem and quantum discord to explain how the classical world emerges. The idea, explained below, is that the environment can make many copies of a pointer state precisely because pointer states form an orthogonal set, the one situation in which copying is allowed.",
      ],
    },
    {
      heading: "Los Alamos and a career across fields",
      paras: [
        "Zurek joined Los Alamos National Laboratory in 1984 as a J. Robert Oppenheimer Fellow, a postdoctoral fellowship the laboratory awards to early-career scientists. Both his home page and a 2010 Physics Today news item give the next steps: he led the Theoretical Astrophysics Group from 1991 to 1996 and was named a Laboratory Fellow in the Theoretical Division in 1996. The 2024 announcement places him in the division’s T-4 group and also lists the Los Alamos Medal, which it describes as the laboratory’s highest honour, among his awards.",
        "Running an astrophysics group may look surprising for someone known for quantum foundations, but it fits his range. His 1985 Nature paper used liquid helium as a laboratory stand-in for the early universe, and topological defects such as cosmic strings belong to both cosmology and condensed matter. Los Alamos, with its mix of theory divisions, gave him room to work on both.",
        "Outside the laboratory he built networks. He served on the external faculty of the Santa Fe Institute and founded its Complexity, Entropy, and Physics of Information network. As a visiting professor at the University of California, Santa Barbara, he co-organised two programmes at its Institute for Theoretical Physics: Quantum Coherence and Decoherence, and Quantum Computing and Chaos. Programmes of that kind bring dozens of researchers together for weeks or months, and they helped turn decoherence from a niche topic in foundations into a working tool.",
        "Recognition followed in several countries. His home page lists a year as Phi Beta Kappa Visiting Lecturer in 2004–2005 and the Alexander von Humboldt Prize in 2005. Physics Today reported in August 2010 that the Foundation of the University of Ulm had awarded him the Albert Einstein Professorship Prize for work on the foundations of quantum theory and the relation between quantum and classical physics; it took the form of a visiting professorship of about three months a year for five years. The same item notes that he is a Fellow of the American Physical Society. In May 2024 Los Alamos announced his election to the National Academy of Sciences. Thom Mason, the laboratory’s director, said that Zurek’s career there “is notable for the many collaborations he has built”.",
        "Those collaborations are visible in the author lists. They include Wootters on cloning, Laflamme, Miquel and Paz on error correction, Juan Pablo Paz and others on decoherence, Uwe Dorner and Peter Zoller on quantum phase transitions, Adolfo del Campo on defect formation, and Michael Zwolak with Fedor Jelezko’s experimental group on quantum Darwinism.",
      ],
    },
    {
      heading: "Decoherence: the environment as a measuring device",
      paras: [
        "Decoherence is the process by which a quantum system loses its ability to show interference because it becomes entangled with its surroundings. It is the central topic of Zurek’s 2003 review in Reviews of Modern Physics, posted to arXiv on 24 May 2001, and of his 1991 Physics Today article, which he updated on arXiv in June 2003.",
        "A simple picture helps. Take a qubit in the superposition (|0⟩ + |1⟩)/√2. On its own it is a pure state, and a Hadamard gate followed by measurement reveals the interference between the two branches: the result is always 0. Now let a single stray particle bounce off the qubit, ending in state |e₀⟩ if the qubit was 0 and |e₁⟩ if it was 1. The joint state is (|0⟩|e₀⟩ + |1⟩|e₁⟩)/√2. If we can only look at the qubit, the off-diagonal terms of its density matrix are multiplied by the overlap ⟨e₁|e₀⟩. If the stray particle carries a perfect record, the overlap is zero, the off-diagonal terms vanish, and the qubit behaves like a coin that is either heads or tails with probability one half. The Hadamard test now gives 0 and 1 equally often.",
        "Nothing was lost from the universe; the coherence moved into correlations with the environment, where nobody can practically retrieve it. That is the sense in which Zurek describes the environment as monitoring certain observables of the system. The RMP abstract states the consequence plainly: interference between the states associated with the monitored observable is destroyed, and this loss of information selects a preferred set of stable states.",
        "Three features distinguish decoherence from ordinary energy loss. First, it does not require the system to give up energy. A heavy object can scatter light without its motion changing at all, yet the scattered light records its position. Second, it is selective: only superpositions of states that the environment can tell apart decay, which is why it picks out a basis. Third, it is usually fast, because a single scattering event can carry away a full record. The next section puts numbers on that speed.",
        "For quantum computing these ideas are now routine engineering language. The coherence time T₂ of a qubit is a measure of how quickly its environment learns which state it is in, and techniques such as dynamical decoupling try to undo the environment’s record before it becomes permanent. Zurek’s contribution was to treat decoherence as a general physical mechanism with its own laws and timescales, rather than as an annoyance specific to one device.",
      ],
    },
    {
      heading: "How fast is decoherence? A timescale from Zurek’s papers",
      paras: [
        "In his Physics Today article, revisited on arXiv in 2003, Zurek uses a standard model of a particle moving in one dimension while coupled to a large bath at temperature T, of the kind studied by Amir Caldeira and Anthony Leggett. The bath causes ordinary friction with a relaxation rate γ, so the relaxation time is τ_R = 1/γ, the time over which the particle’s motion slows down. The same bath also destroys superpositions of two positions separated by Δx. Zurek shows that this coherence disappears on a decoherence time τ_D = τ_R (λ_dB/Δx)², where λ_dB = ħ/√(2mk_BT) is the thermal de Broglie wavelength of the particle of mass m.",
        "The formula says that decoherence is faster than relaxation by the factor (Δx/λ_dB)². For anything heavier than a molecule, λ_dB is tiny: at room temperature, a 1 gram object has λ_dB of about 4 × 10⁻²³ m. Separate two copies of its position by a centimetre and the ratio τ_D/τ_R is about 10⁻⁴⁰, which is the example Zurek gives. He adds that even if relaxation took as long as the age of the universe, about 10¹⁷ seconds, the superposition would vanish in roughly 10⁻²³ seconds.",
        "Our own arithmetic with ħ gives 1.3 × 10⁻⁴¹ for that ratio, within a factor of ten of the round figure quoted; the formula is an order-of-magnitude guide, and the precise prefactor depends on the model. The table and worked example below apply the same formula to other objects. They are illustrations computed by QuantumAtlas from Zurek’s formula, not measurements.",
        "The formula has limits that matter. It assumes a high-temperature bath and separations larger than λ_dB. For an electron at room temperature λ_dB is about a nanometre, so a 1 nm superposition gives a ratio near one: the formula says decoherence is then no faster than relaxation, and in practice one needs a more detailed model. It also assumes that the only relevant coupling is the frictional one. Real qubits suffer from many channels at once, such as flux noise, two-level defects and photon loss, each with its own rate.",
      ],
      table: {
        caption: "Ratio τ_D/τ_R = (λ_dB/Δx)² at T = 300 K, from Zurek’s formula with λ_dB = ħ/√(2mk_BT) (QuantumAtlas calculation)",
        head: ["Object", "Mass (kg)", "λ_dB (m)", "Separation Δx", "τ_D/τ_R"],
        rows: [
          ["1 g weight (Zurek’s example)", "1 × 10⁻³", "3.7 × 10⁻²³", "1 cm", "1.3 × 10⁻⁴¹ (Zurek: about 10⁻⁴⁰)"],
          ["Dust grain, radius 1 μm, density 2,000 kg/m³", "8.4 × 10⁻¹⁵", "1.3 × 10⁻¹⁷", "1 μm", "1.6 × 10⁻²²"],
          ["Same dust grain", "8.4 × 10⁻¹⁵", "1.3 × 10⁻¹⁷", "1 nm", "1.6 × 10⁻¹⁶"],
          ["C₆₀ molecule (720 u)", "1.2 × 10⁻²⁴", "1.1 × 10⁻¹²", "1 nm", "1.1 × 10⁻⁶"],
          ["Electron", "9.1 × 10⁻³¹", "1.2 × 10⁻⁹", "1 nm", "about 1.5 (formula no longer applies)"],
        ],
      },
      worked: {
        title: "Worked example: decoherence time of a dust grain at room temperature",
        steps: [
          "Inputs: a dust grain of radius r = 1 μm and density 2,000 kg/m³, at T = 300 K, placed in a superposition of two positions Δx = 1 μm apart.",
          "Mass: m = (4/3)πr³ × density = (4/3) × 3.1416 × (10⁻⁶ m)³ × 2,000 kg/m³ ≈ 8.4 × 10⁻¹⁵ kg.",
          "Thermal energy: k_BT = 1.38 × 10⁻²³ J/K × 300 K ≈ 4.14 × 10⁻²¹ J. Then 2mk_BT ≈ 2 × 8.4 × 10⁻¹⁵ × 4.14 × 10⁻²¹ ≈ 6.9 × 10⁻³⁵ kg² m²/s², whose square root is about 8.3 × 10⁻¹⁸.",
          "Thermal de Broglie wavelength: λ_dB = ħ/√(2mk_BT) ≈ 1.055 × 10⁻³⁴ / 8.3 × 10⁻¹⁸ ≈ 1.3 × 10⁻¹⁷ m, about a hundred-millionth of the size of a proton’s neighbourhood in an atom, and far smaller than the grain.",
          "Ratio: (λ_dB/Δx)² = (1.3 × 10⁻¹⁷ / 10⁻⁶)² ≈ 1.6 × 10⁻²².",
          "If friction slowed the grain over τ_R = 1 second, the superposition would survive only about 1.6 × 10⁻²² s. Even with τ_R equal to one year (3.15 × 10⁷ s), τ_D ≈ 5 × 10⁻¹⁵ s, a few femtoseconds.",
          "Shrink Δx to 1 nm and the ratio grows by a factor of a million to 1.6 × 10⁻¹⁶: still hopelessly short. This is why nobody sees dust in two places at once, and why experiments on large-object superpositions need ultra-high vacuum and cryogenic temperatures.",
        ],
      },
    },
    {
      heading: "Einselection and the predictability sieve",
      paras: [
        "Zurek coined the word einselection, short for environment-induced superselection, for the process by which decoherence picks out preferred states. In the 2003 review he argues that einselection rules out most of the possible states in the quantum state space, in particular non-local superpositions of the Schrödinger cat type, and that this is where classicality comes from. The surviving pointer states are the ones that stay put while the environment watches them, so they can remain correlated with other systems and serve as records.",
        "When the interaction with the environment dominates over the system’s own dynamics, the pointer states are simply the eigenstates of the interaction, as in the 1981 paper. Often neither dominates, and the system evolves while being monitored. For that case Zurek proposed the predictability sieve. One imagines starting the system in every possible pure state, letting it evolve together with the environment, and measuring how fast each state loses purity, for example through the quantity Tr ρ², or how fast its entropy grows. The states that lose the least are the most predictable, and the review defines pointer states as those that maximise this predictability.",
        "Applied to a harmonic oscillator weakly coupled to its surroundings, the sieve picks out coherent states, the minimum-uncertainty wave packets that move along classical orbits. The revisited Physics Today article mentions this example. It is a satisfying result: the familiar picture of a particle with a position and a momentum that follow a trajectory is recovered as the most robust family of quantum states, not assumed from the outset. The RMP abstract puts it that einselection, combined with dynamics, gives rise to the idealised notions of a point and a classical trajectory.",
        "Einselection also changes the description of a measurement. In the RMP abstract Zurek writes that einselection turns the entanglement between apparatus and system into a classical correlation. After decoherence, the apparatus pointer and the system are correlated in the same way that two copies of a newspaper are: reading one tells you about the other, and nobody can see interference between different editions.",
        "What einselection does not do, on its own, is explain why a particular outcome is observed in a particular run. The reduced density matrix after decoherence looks like a list of probabilities, but quantum theory has not yet said why those numbers should be read as probabilities, or why they take the values given by Born’s rule. Zurek tackled that gap with envariance.",
      ],
    },
    {
      heading: "Envariance and the origin of Born’s rule",
      paras: [
        "Born’s rule says that the probability of an outcome equals the squared magnitude of its amplitude. Textbooks state it as a postulate. Many attempts have been made to derive it from the rest of quantum mechanics; Zurek’s attempt, posted on arXiv on 7 November 2002 and published in Physical Review Letters in 2003, rests on a symmetry he called environment-assisted invariance, or envariance.",
        "The idea starts from an entangled state of a system S and an environment E, for example (|0⟩|e₀⟩ + |1⟩|e₁⟩)/√2 with orthogonal environment states. Swap the system’s states, sending |0⟩ to |1⟩ and back. The joint state changes. But now apply a matching swap to the environment alone, sending |e₀⟩ to |e₁⟩ and back. The joint state is restored exactly. The RMP review describes such a property as envariant: a change made to the system can be undone by acting only on the environment, which may be far away.",
        "Zurek’s argument is that if a swap on S can be undone without touching S, then nothing about S itself can have changed, so an observer of S must assign the same probability to 0 and to 1. Equal amplitudes therefore mean equal probabilities. For unequal amplitudes, such as √(2/3) and √(1/3), the trick is to imagine the environment fine-grained so that the state becomes a sum of three equal-amplitude branches, two attached to 0 and one attached to 1. Counting equally likely branches gives probabilities 2/3 and 1/3, which are the squares of the original amplitudes. In this way the squared-amplitude rule follows from symmetry and counting rather than being assumed.",
        "The 2009 Nature Physics review presents envariance as one of three results, with the redundancy of records and the apparent collapse of the wave packet, that together make progress on the measurement problem. Readers should know that this is an argument with stated assumptions, for example that the environment is a separate system, that probabilities depend only on the state of S, and that the branches being counted are fine-grained pointer states. Whether those assumptions already contain the answer has been discussed in the literature since the paper appeared. The derivation is best read as a strong motivation for Born’s rule from the structure of entanglement, not as a theorem that settles the interpretation of quantum mechanics.",
      ],
    },
    {
      heading: "Quantum Darwinism: why everyone sees the same world",
      paras: [
        "Decoherence explains why superpositions of a cat do not last. It does not, by itself, explain why many people looking at the cat agree on what they see without disturbing it. Zurek’s answer, which he named quantum Darwinism, is set out in his 2009 review in Nature Physics, volume 5, pages 181 to 188.",
        "The starting observation is that we almost never look at objects directly. We intercept a small part of the light scattered by them. While a system decoheres, its environment does not just carry away one record of the pointer state; it carries away many copies, spread across many independent fragments, such as different groups of photons. The abstract describes the result as a proliferation of copies of information about the preferred states, which explains how fragile quantum states give rise to robust, objective-looking classical facts.",
        "The Darwinian part is selection by fitness. Only states that can be copied many times without being disturbed leave many descendants in the environment. These are exactly the pointer states, and by the no-cloning theorem copying without disturbance is possible only for an orthogonal set. Superpositions cannot spread their information in the same way. So the information that reaches observers in many copies is information about pointer states, and different observers who each grab a different fragment of the environment end up agreeing.",
        "The key quantity is redundancy: the number of disjoint fragments of the environment that each carry nearly all the classical information about the system. A related plot of mutual information against fragment size shows a quick rise followed by a long plateau, meaning that a small fraction of the environment already tells you almost everything, and more fragments add little.",
        "The 2019 experiment led by Thomas Unden and Fedor Jelezko, with Michael Zwolak and Zurek as co-authors, tested these ideas in a diamond. A nitrogen-vacancy centre served as the system and nearby carbon-13 nuclear spins as the environment. Using a dynamical decoupling scheme to control and read several nuclear spins, the team found that as the centre decohered, information about its state was copied redundantly into the spins, which came to agree on it. The authors call this a first laboratory verification of classical objectivity emerging from quantum dynamics; that is their claim, and the experiment used a handful of spins, so it illustrates the mechanism in a small environment rather than in the vast photon baths of everyday life.",
      ],
    },
    {
      heading: "Cosmological experiments in liquid helium (1985)",
      paras: [
        "In 1976 Tom Kibble had argued that when the early universe cooled through a symmetry-breaking phase transition, regions far apart could not coordinate their choice of broken-symmetry state, so mismatches would be frozen in as topological defects such as cosmic strings. Zurek’s Los Alamos page describes his own contribution as extending Kibble’s cosmological scenario into a general theory of the dynamics of phase transitions.",
        "His 1985 Nature paper, “Cosmological experiments in superfluid helium?”, pages 505 to 508 of volume 317, made the link concrete. Quantised vortex lines in superfluid helium-4 are close cousins of cosmic strings. The abstract proposes a cryogenic experiment: suddenly lower the pressure on liquid helium so that it becomes superfluid, and the phase of the condensate will settle independently in domains of some characteristic size. In a ring-shaped container, the phase mismatches add up like a random walk around the loop, so the net mismatch grows as the square root of the circumference divided by the domain size. The abstract estimates that the resulting random superflow should reach about a millimetre per second, which could be measured.",
        "The new ingredient, which turned the scenario into the Kibble–Zurek mechanism, was a way to calculate the domain size from the speed of the transition. Kibble’s original argument used the speed of light as the limit on coordination. Zurek instead used critical slowing down: near a continuous phase transition, the time a system needs to respond to changes grows without bound. If the transition is crossed at a finite rate, there is a moment when the system can no longer keep up. Its correlation length then freezes, and that frozen length sets the size of the domains and hence the density of defects.",
        "This argument makes the outcome depend only on the quench time and on the critical exponents of the transition, numbers that are measured or calculated independently. It turned a cosmological speculation into a family of laboratory predictions. The 2024 Los Alamos announcement summarises the mechanism as predicting the number of topological defects from the quench rate, with uses that range from cosmology to condensed matter physics.",
      ],
    },
    {
      heading: "The Kibble–Zurek scaling law in plain numbers",
      paras: [
        "The 2013 review by Adolfo del Campo and Zurek sets out the mechanism in a few equations. Let ε measure the distance from the critical point, for example a scaled difference between temperature and critical temperature, and suppose it is swept linearly in time, ε(t) = t/τ_Q, where τ_Q is the quench time. Near the critical point the correlation length grows as ξ = ξ₀/|ε|^ν and the relaxation time as τ = τ₀/|ε|^(zν), where ν and z are critical exponents and ξ₀, τ₀ are microscopic scales.",
        "The system stops following the change when its relaxation time equals the time left before reaching the critical point. Solving τ(ε(t̂)) = t̂ gives a freeze-out time t̂ ∼ (τ₀ τ_Q^(zν))^(1/(1+zν)). The correlation length at that moment is ξ̂ = ξ₀(τ_Q/τ₀)^(ν/(1+zν)). Domains of this size choose their broken-symmetry state independently, so defects form at a density of roughly one per domain. For defects of dimension d in a space of dimension D, for example vortex lines (d = 1) in three dimensions, the density scales as n ∼ ξ̂^(−(D−d)), so n ∝ τ_Q^(−(D−d)ν/(1+zν)).",
        "The power law is the testable part. Slower quenches give fewer defects, and the exponent depends only on the universality class and the geometry. The review notes that real numbers of defects tend to sit below the naive one-per-domain estimate, and that a factor of about 5 to 10 in the domain size improves agreement with simulations. The exponent is more robust than the prefactor.",
        "In the 2005 paper with Uwe Dorner and Peter Zoller, Zurek applied the same reasoning to a quantum phase transition at zero temperature: the transverse-field Ising chain, in which a magnetic field competes with spin-spin coupling. There ν = z = 1, and the paper’s Eq. (10) gives a kink density of about √(ħ/(2Wτ_Q)) per site, where W sets the energy scale. The authors checked this against a second, purely quantum estimate based on the Landau–Zener formula for avoided crossings and against numerical simulation. The table below collects exponents for several cases; the worked example after it uses the Ising result.",
      ],
      table: {
        caption: "Kibble–Zurek exponents, n ∝ τ_Q^(−(D−d)ν/(1+zν)). Exponents from del Campo and Zurek (2013) and Zurek, Dorner and Zoller (2005); last two columns computed by QuantumAtlas",
        head: ["Case", "ν, z", "ξ̂ exponent ν/(1+zν)", "Defect density exponent", "Defects left if τ_Q is 100× longer"],
        rows: [
          ["Quantum Ising chain, kinks (D = 1, d = 0)", "1, 1", "0.50", "0.50", "10%"],
          ["Mean-field, one dimension (D = 1, d = 0)", "0.5, 2", "0.25", "0.25", "32%"],
          ["Mean-field, vortex lines in 3D (D = 3, d = 1)", "0.5, 2", "0.25", "0.50", "10%"],
          ["3D XY class, vortex lines (ν = 0.6717, νz = 1.3132)", "0.6717, 1.955", "0.29", "0.58", "6.9%"],
        ],
      },
      worked: {
        title: "Worked example: kinks in a quenched quantum Ising chain",
        steps: [
          "Model: a chain of 1,000 spins driven through the Ising critical point at a uniform rate. Use the natural time unit τ₀ = ħ/(2W) from Zurek, Dorner and Zoller (2005).",
          "Kibble–Zurek estimate (their Eq. 10): kink density per site ≈ √(τ₀/τ_Q). For τ_Q = 100 τ₀ this is √(1/100) = 0.10 per site.",
          "Their simulations give about 0.16 of this estimate, so the expected density is 0.16 × 0.10 = 0.016 kinks per site, or about 16 kinks in 1,000 spins.",
          "Slow the quench by a factor of 100, to τ_Q = 10,000 τ₀. The estimate becomes √(1/10,000) = 0.010 per site; with the 0.16 factor, about 0.0016 per site, or 1.6 kinks in the chain.",
          "Ratio check: 100 times slower gave 10 times fewer kinks, as the exponent 1/2 predicts (100^(−1/2) = 0.1).",
          "Freeze-out time for the faster quench: t̂ = √(τ_Q τ₀) = √(100) τ₀ = 10 τ₀ before the critical point. Frozen correlation length: ξ̂ = a√(τ_Q/τ₀) = 10 lattice spacings, consistent with roughly one domain wall per 10 sites before the 0.16 correction.",
          "Practical meaning: on a quantum annealer or simulator that sweeps through such a transition, halving the leftover defects in this model needs a quench four times slower.",
        ],
      },
    },
    {
      heading: "Testing Kibble–Zurek: from superconducting rings to Rydberg atoms",
      paras: [
        "Zurek’s home page states that the mechanism has been verified experimentally in superconductors and superfluids, including Bose–Einstein condensates. The 2013 review by del Campo and Zurek surveys the evidence in more detail and is candid about the messy parts. It describes the original helium-4 experiments as a confounding exception, where early signals turned out to be complicated by other sources of vortices, and it records a series of later tests in other systems.",
        "Among them are trapped-flux measurements in superconducting loops and annular Josephson tunnel junctions, domain formation in the multiferroic crystal ErMnO₃, solitons in elongated Bose–Einstein condensates studied in Trento, vortices in condensates, and structural defects in chains of trapped ions in experiments at Mainz, the German metrology institute PTB and Simon Fraser University. For ErMnO₃ the review reports a measured exponent close to 0.25, compared with a predicted value of about 0.29 for the three-dimensional XY universality class. The review also notes that when the transition is crossed in a trap, where the critical point is reached at different times in different places, the exponents change, which is why the ion-chain experiments see steeper dependence on quench rate than the simple formula.",
        "The quantum version of the mechanism became important for quantum computing hardware. Analogue quantum simulators and annealers drive many qubits through phase transitions, and the number of defects left behind is a direct measure of how adiabatic the sweep was. In a 2019 Nature paper, Alexander Keesling and colleagues in the Harvard and MIT Rydberg-atom group used a programmable array of atoms to sweep across an Ising-type transition into an ordered phase. By tracking how spatial correlations grew, they verified the quantum Kibble–Zurek mechanism for that transition and also measured critical exponents for chiral clock models, reporting both universal scaling and deviations from the simple predictions.",
        "Experiments like this treat Kibble–Zurek scaling as a benchmark. If a simulator’s defect density follows the predicted power law, the device is behaving coherently across the critical region; if the scaling breaks down, the cause may be noise, finite size or heating. A theory written to test cosmic string formation in a bucket of helium is now one of the standard checks on quantum hardware.",
      ],
    },
    {
      heading: "What the work did not show, and where it stands",
      paras: [
        "It is easy to overstate what decoherence achieves, and Zurek’s own writing separates the parts. Decoherence explains why superpositions of macroscopic alternatives are unobservable in practice and which states count as classical. It does not, by itself, explain why one outcome occurs in a given run; that requires an interpretation or additional arguments such as envariance and quantum Darwinism, which remain debated. Physicists who favour collapse models, Bohmian mechanics or other interpretations accept the mathematics of decoherence while disagreeing about what it means.",
        "No-cloning is a theorem with precise conditions. It forbids perfect copying of unknown non-orthogonal states. It does not forbid copying known states, copying orthogonal sets, or making imperfect copies, all of which are possible and studied. Nor does it forbid teleportation, which moves a state without copying it because the original is destroyed in the process.",
        "The Kibble–Zurek mechanism is a scaling argument. It predicts exponents well and absolute numbers only roughly, it assumes a uniform system and a linear quench, and it needs modification for traps, finite systems and very slow quenches where other effects take over. The 2013 review spends much of its length on these corrections.",
        "Where things stand, as of late 2026: decoherence is the working model for qubit errors in every hardware platform, and the language of pointer states shapes how engineers think about protected qubits and error-biased designs. Quantum Darwinism has been illustrated in small experiments, the 2019 diamond study among them, but tests in large environments remain hard. Kibble–Zurek scaling is a routine benchmark for quantum simulators and annealers. Zurek remains a Laboratory Fellow at Los Alamos; the laboratory’s 2024 announcement of his National Academy of Sciences election described his research as ongoing.",
        "For readers of this site, the practical summary is that three facts used daily in quantum computing, that states cannot be copied, that environments erase coherence, and that crossing a phase transition at finite speed leaves defects, all carry his name or his signature.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Pointer basis and environment-induced selection",
      year: "1981",
      description:
        "Argued in Physical Review D that the interaction between a measuring apparatus and its environment decides which observable the apparatus records. The preferred states, the pointer basis, are eigenstates of an operator commuting with that interaction, so the environment performs a continuous non-demolition measurement. This answered the preferred basis problem and became the foundation of the modern theory of decoherence.",
    },
    {
      title: "No-cloning theorem (with William Wootters)",
      year: "1982",
      description:
        "Showed in Nature that linearity forbids any device from making perfect copies of an arbitrary unknown quantum state. Only orthogonal sets can be copied together. The result explains why eavesdroppers on quantum key distribution leave traces, why quantum error correction must spread information into entanglement instead of copying it, and why entanglement cannot be used to send faster-than-light signals.",
    },
    {
      title: "Kibble–Zurek mechanism",
      year: "1985",
      description:
        "Proposed in Nature that defect formation in a symmetry-breaking phase transition can be tested in superfluid helium, and that the frozen correlation length, and hence the defect density, follows from critical slowing down and the quench rate. The resulting power law has been tested in superconductors, condensates, ion chains, multiferroics and Rydberg-atom simulators, and extended to quantum phase transitions in 2005.",
    },
    {
      title: "Decoherence, einselection and the predictability sieve",
      year: "1991–2003",
      description:
        "Developed decoherence into a general account of the quantum-to-classical transition, set out in Physics Today in 1991 and in Reviews of Modern Physics in 2003. Introduced the predictability sieve for finding pointer states and gave the decoherence time τ_D = τ_R(λ_dB/Δx)², which shows why macroscopic superpositions vanish almost instantly.",
    },
    {
      title: "Envariance and Born’s rule",
      year: "2002–2003",
      description:
        "Introduced environment-assisted invariance, a symmetry of entangled states under which a change to a system can be undone by acting on its environment. Used it to argue that equal amplitudes imply equal probabilities and, by fine-graining, that probabilities equal squared amplitudes. The argument is influential and still debated as a derivation of Born’s rule.",
    },
    {
      title: "Quantum Darwinism",
      year: "2003–2019",
      description:
        "Proposed that the environment acquires many redundant copies of information about pointer states, which is why independent observers agree on classical facts. Reviewed the programme in Nature Physics in 2009 and co-authored a 2019 nitrogen-vacancy experiment showing information about a decohering electron spin spread redundantly across nearby nuclear spins.",
    },
  ],
  honors: [
    { year: "1996", name: "Laboratory Fellow, Los Alamos National Laboratory" },
    { year: "2004–2005", name: "Phi Beta Kappa Visiting Lecturer" },
    { year: "2005", name: "Alexander von Humboldt Prize" },
    { year: "2009", name: "Marian Smoluchowski Medal, Polish Physical Society" },
    { year: "2010", name: "Albert Einstein Professorship Prize, Foundation of the University of Ulm (reported by Physics Today)" },
    { year: "2024", name: "Elected member, US National Academy of Sciences" },
  ],
  publications: [
    {
      title: "Pointer basis of quantum apparatus: Into what mixture does the wave packet collapse?",
      year: "1981",
      venue: "Physical Review D 24, 1516",
      url: "https://journals.aps.org/prd/abstract/10.1103/PhysRevD.24.1516",
    },
    {
      title: "A single quantum cannot be cloned (with W. K. Wootters)",
      year: "1982",
      venue: "Nature 299, 802",
      url: "https://ui.adsabs.harvard.edu/abs/1982Natur.299..802W/abstract",
    },
    {
      title: "Cosmological experiments in superfluid helium?",
      year: "1985",
      venue: "Nature 317, 505–508",
      url: "https://www.nature.com/articles/317505a0",
    },
    {
      title: "Decoherence, einselection, and the quantum origins of the classical",
      year: "2003",
      venue: "Reviews of Modern Physics 75, 715 (arXiv 2001)",
      url: "https://arxiv.org/abs/quant-ph/0105127",
    },
    {
      title: "Environment-assisted invariance, causality, and probabilities in quantum physics",
      year: "2003",
      venue: "Physical Review Letters 90, 120404 (arXiv 2002)",
      url: "https://arxiv.org/abs/quant-ph/0211037",
    },
    {
      title: "Dynamics of a quantum phase transition (with U. Dorner and P. Zoller)",
      year: "2005",
      venue: "Physical Review Letters 95, 105701",
      url: "https://arxiv.org/abs/cond-mat/0503511",
    },
    {
      title: "Quantum Darwinism",
      year: "2009",
      venue: "Nature Physics 5, 181–188",
      url: "https://www.arxiv.org/abs/0903.5082",
    },
  ],
  legacy: [
    "The no-cloning theorem is one of the first results taught in any quantum information course, and it is the reason quantum key distribution can detect eavesdroppers. Its proof takes three lines, yet it fixes the shape of quantum error correction, which must protect information through entanglement and syndrome measurements rather than backup copies.",
    "Decoherence theory changed the status of the quantum-to-classical boundary from a philosophical puzzle into a quantitative question with timescales, preferred bases and testable predictions. Experiments that watch decoherence happen, such as the cavity experiments in Paris cited in Zurek’s revisited Physics Today article and fullerene interference, are read through the framework he did much to build. Qubit engineers use the same ideas whenever they talk about coherence times or noise channels.",
    "The Kibble–Zurek mechanism links cosmology, condensed matter and quantum technology. A prediction designed for cosmic strings is now used to judge whether quantum simulators and annealers cross phase transitions coherently, and the quantum version developed with Dorner and Zoller is a standard reference for that use.",
    "Envariance and quantum Darwinism are newer and more contested, but they have set an agenda: to explain objectivity and probability from the structure of entanglement between systems and environments. Small-scale experiments, including the 2019 diamond study he co-authored, have begun to probe that agenda in the laboratory.",
  ],
  misconceptions: [
    {
      myth: "Decoherence solves the measurement problem completely.",
      fact: "Decoherence explains why interference between macroscopic alternatives disappears and which states behave classically. It does not, on its own, say why one particular outcome is seen. Zurek added envariance and quantum Darwinism to address that, and those arguments are still debated.",
    },
    {
      myth: "The no-cloning theorem means quantum information can never be copied at all.",
      fact: "Known states and sets of orthogonal states can be copied perfectly; a CNOT copies 0 and 1. Imperfect copies of unknown states are also possible. What is forbidden is a single device that perfectly copies every unknown state, including non-orthogonal ones.",
    },
    {
      myth: "Decoherence is just energy leaking out of a system.",
      fact: "Energy loss and decoherence are different. A heavy object can decohere by scattering light that records its position without its energy changing noticeably. Zurek’s formula shows decoherence can be faster than relaxation by enormous factors, such as about 10⁻⁴⁰ for his gram-scale example.",
    },
    {
      myth: "The Kibble–Zurek mechanism is only about the early universe.",
      fact: "Kibble’s original scenario was cosmological, but Zurek’s 1985 paper proposed laboratory tests, and the mechanism has since been studied in superconductors, superfluids, condensates, ion chains, multiferroic crystals and Rydberg-atom quantum simulators.",
    },
  ],
  faq: [
    {
      q: "What is Wojciech Zurek best known for?",
      a: "Four connected bodies of work. With William Wootters he proved the no-cloning theorem in 1982. He developed the theory of decoherence and einselection, which explains how classical behaviour emerges from quantum mechanics, culminating in a 2003 Reviews of Modern Physics review. He proposed quantum Darwinism, the idea that the environment holds many copies of information about pointer states. And his 1985 proposal on defect formation in phase transitions gave rise to the Kibble–Zurek mechanism.",
    },
    {
      q: "Where does Zurek work?",
      a: "At Los Alamos National Laboratory in New Mexico, in the Theoretical Division. He joined in 1984 as an Oppenheimer Fellow, led the Theoretical Astrophysics Group from 1991 to 1996 and became a Laboratory Fellow in 1996. He has also been external faculty at the Santa Fe Institute, a visiting professor at the University of California, Santa Barbara, and held an Albert Einstein Professorship at the University of Ulm.",
    },
    {
      q: "What does the no-cloning theorem say in one sentence?",
      a: "No physical process can take an arbitrary unknown quantum state and produce two perfect copies of it. The reason is that quantum evolution is linear and preserves overlaps between states; a cloner that worked for two non-orthogonal states would have to change their overlap from s to s², which is only possible if s is 0 or 1. Orthogonal states, such as the bit values 0 and 1, can still be copied.",
    },
    {
      q: "Why does the no-cloning theorem matter for quantum computers?",
      a: "It means a quantum computer cannot back up its working memory or protect it by simple repetition. Quantum error correction therefore spreads each logical qubit across many physical qubits using entanglement, and detects errors by measuring collective properties that do not reveal the stored data. Zurek co-authored the 1996 five-qubit code, one early example of this approach. No-cloning also underpins the security of quantum key distribution.",
    },
    {
      q: "What is einselection?",
      a: "Einselection, short for environment-induced superselection, is Zurek’s term for the way an environment picks out preferred states of a system. The environment keeps interacting with the system and records certain properties, such as position. States with definite values of those properties survive the monitoring; superpositions of them decay into mixtures. The survivors, called pointer states, behave classically and can serve as stable records.",
    },
    {
      q: "How fast is decoherence for everyday objects?",
      a: "Extremely fast. Zurek’s formula τ_D = τ_R(λ_dB/Δx)² compares the decoherence time with the ordinary relaxation time. For a 1 gram object at room temperature in a superposition of two places 1 centimetre apart, he estimates the ratio as about 10⁻⁴⁰. Even for a micrometre-sized dust grain, the ratio for a 1 micrometre separation works out to around 10⁻²², so superpositions vanish long before any motion is affected.",
    },
    {
      q: "What is quantum Darwinism?",
      a: "Quantum Darwinism is Zurek’s explanation of why many observers agree about classical facts. While a system decoheres, its environment, for example scattered light, acquires many independent copies of information about the system’s pointer states. Observers each intercept a small fragment and read the same information. Only pointer states can be copied in this way without disturbance, so they are the states that become objective facts. A 2019 diamond experiment illustrated the redundancy with nuclear spins.",
    },
    {
      q: "What is the Kibble–Zurek mechanism?",
      a: "It is a theory of how defects form when a system is driven through a continuous phase transition at a finite rate. Near the critical point the system’s response slows down until it cannot follow the change; its correlation length then freezes, and regions of that size choose their ordered state independently. The mismatches become defects such as vortices or kinks, with a density that falls as a power of the quench time set by critical exponents.",
    },
    {
      q: "Has the Kibble–Zurek mechanism been tested?",
      a: "Yes, in many systems, with mixed early results and clearer later ones. Zurek’s Los Alamos page cites verification in superconductors and superfluids including Bose–Einstein condensates. His 2013 review with Adolfo del Campo surveys tests in superconducting loops, Josephson junctions, ErMnO₃ crystals, condensates and ion chains. In 2019 a Harvard and MIT team verified the quantum version on a programmable Rydberg-atom simulator.",
    },
    {
      q: "Did Zurek derive Born’s rule?",
      a: "He proposed a derivation based on envariance, a symmetry of entangled states, published in Physical Review Letters in 2003. It argues that equal amplitudes must give equal probabilities, and uses fine-graining of the environment to extend this to unequal amplitudes, recovering the squared-amplitude rule. Many physicists find it persuasive; others question whether its assumptions already contain the result. It is best regarded as a strong argument rather than a settled proof.",
    },
  ],
  famousQuote: undefined,
  related: [
    { label: "No-cloning theorem (lesson)", href: "/learn/no-cloning-theorem" },
    { label: "No-cloning theorem (dictionary)", href: "/dictionary/no-cloning-theorem" },
    { label: "Decoherence", href: "/dictionary/decoherence" },
    { label: "Born rule", href: "/dictionary/born-rule" },
    { label: "Quantum phase transition", href: "/dictionary/quantum-phase-transition" },
    { label: "Five-qubit code", href: "/dictionary/five-qubit-code" },
    { label: "Quantum interpretations", href: "/learn/quantum-interpretations" },
    { label: "Decoherence, T1 and T2 lab", href: "/decoherence-t1-t2-lab" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
  ],
  relatedPeople: ["william-wootters", "dennis-dieks", "raymond-laflamme", "peter-zoller", "serge-haroche", "charles-bennett"],
  reviewed: "December 2026",
  sources: [
    { title: "Wojciech H. Zurek, Los Alamos home page", url: "https://public.lanl.gov/whz/", note: "Birth year 1951, MSc Kraków 1974, PhD Austin 1979, Tolman Fellow at Caltech, Oppenheimer Fellow, group leader 1991, Laboratory Fellow 1996, Santa Fe and UCSB roles, Humboldt Prize 2005, Smoluchowski Medal 2009, Phi Beta Kappa lecturer 2004/2005, research summary including Kibble–Zurek verification." },
    { title: "Los Alamos National Laboratory: Laboratory scientist elected to the National Academy of Sciences (20 May 2024)", url: "https://discover.lanl.gov/news/0520-zurek", note: "NAS election, T-4 group, Oppenheimer Fellow 1984, group leader 1991, Laboratory Fellow 1996, Los Alamos Medal, honorary doctorates from AGH and Jagiellonian University, Thom Mason quotation, descriptions of quantum Darwinism and Kibble–Zurek." },
    { title: "Physics Today: Zurek awarded Albert Einstein Professorship Prize (2 August 2010)", url: "https://physicstoday.aip.org/news/zurek-awarded-albert-einstein-professorship-prize", note: "Prize from the Foundation of the University of Ulm, visiting professorship of about three months a year for five years, Theoretical Astrophysics Group 1991–1996, APS Fellow." },
    { title: "Physical Review D abstract: Pointer basis of quantum apparatus (1981)", url: "https://journals.aps.org/prd/abstract/10.1103/PhysRevD.24.1516", note: "Received 3 April 1981, published 15 September 1981, affiliations at UT Austin and Caltech, abstract on the pointer basis and environment as non-demolition measurement." },
    { title: "NASA ADS: A single quantum cannot be cloned (Nature 299, 802, 1982)", url: "https://ui.adsabs.harvard.edu/abs/1982Natur.299..802W/abstract", note: "Title, journal, October 1982 date, DOI and abstract on photon polarisation, stimulated emission and linearity forbidding replication." },
    { title: "Physics Today Quick Study: The no-cloning theorem (Wootters and Zurek)", url: "https://physicstoday.aip.org/quick-study/the-no-cloning-theorem", note: "First printed February 2009, republished April 2025; linearity and inner-product arguments, orthogonal copiers, BB84, signalling and approximate cloning references." },
    { title: "Nature: Cosmological experiments in superfluid helium? (1985)", url: "https://www.nature.com/articles/317505a0", note: "Volume 317, pages 505–508; abstract on cosmic strings, helium-4 pressure quench, phase domains, square-root growth of phase mismatch and millimetre-per-second superflow." },
    { title: "arXiv: Decoherence and the transition from quantum to classical, REVISITED (2003)", url: "https://arxiv.org/abs/quant-ph/0306072", note: "Abstract page and full text: update of the 1991 Physics Today article; decoherence timescale formula, λ_dB definition, 1 g / 1 cm / 300 K example giving about 10⁻⁴⁰, coherent states from the predictability sieve, cited decoherence experiments." },
    { title: "arXiv: Decoherence, einselection, and the quantum origins of the classical", url: "https://arxiv.org/abs/quant-ph/0105127", note: "Abstract page and full text: posted 24 May 2001, Reviews of Modern Physics 75, 715; einselection, pointer states, predictability sieve, envariance definition." },
    { title: "arXiv: Environment-assisted invariance, causality, and probabilities in quantum physics", url: "https://arxiv.org/abs/quant-ph/0211037", note: "Posted 7 November 2002; Physical Review Letters 90, 120404; abstract on envariance and the origin of quantum probabilities." },
    { title: "arXiv: Dynamics of a quantum phase transition (Zurek, Dorner, Zoller)", url: "https://arxiv.org/abs/cond-mat/0503511", note: "Abstract and full text: Physical Review Letters 95, 105701; Ising chain equations for freeze-out time, frozen length and kink density, numerical factor of about 0.16, Landau–Zener comparison." },
    { title: "arXiv: Universality of phase transition dynamics (del Campo and Zurek, 2013)", url: "https://arxiv.org/abs/1310.1600", note: "Abstract and full text: general Kibble–Zurek equations (1)–(10), mean-field exponents, list of experimental tests, ErMnO₃ exponent near 0.25 versus 0.29 predicted, prefactor remarks." },
    { title: "arXiv: Quantum Darwinism (Nature Physics 2009)", url: "https://www.arxiv.org/abs/0903.5082", note: "Posted 29 March 2009; Nature Physics 5, 181–188; abstract on proliferation of copies of pointer-state information, apparent collapse and Born’s rule." },
    { title: "arXiv: Revealing the emergence of classicality in nitrogen-vacancy centers (Unden et al.)", url: "https://arxiv.org/abs/1809.10456", note: "Authors including Zwolak, Zurek and Jelezko; Physical Review Letters 123, 140402; redundant information in nuclear spins and the authors’ claim of a first laboratory verification." },
    { title: "arXiv: Quantum Kibble–Zurek mechanism and critical dynamics on a programmable Rydberg simulator (Keesling et al.)", url: "https://arxiv.org/abs/1809.05540", note: "Posted 14 September 2018, DOI 10.1038/s41586-019-1070-1; verification of quantum Kibble–Zurek scaling for an Ising-type transition and chiral clock model exponents." },
  ],
};
