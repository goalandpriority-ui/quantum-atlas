import type { Person } from "../people";

export const person: Person = {
  slug: "charles-bennett",
  name: "Charles H. Bennett",
  born: "1943",
  birthplace: "New York, United States",
  nationality: "American (described as an American physicist in ACM’s 2026 Turing Award release)",
  field: "Physics of information: reversible computation, thermodynamics of computing, quantum cryptography and quantum information theory",
  affiliations: [
    "Brandeis University (bachelor’s degree)",
    "Harvard University (PhD in chemical physics, 1971)",
    "Argonne National Laboratory (research after the PhD)",
    "IBM Research, Thomas J. Watson Research Center, Yorktown Heights, New York (research staff from 1973; IBM Fellow)",
  ],
  era: "foundations",
  shortBio:
    "IBM Fellow who showed computation can be logically reversible, co-invented BB84 quantum key distribution, and co-discovered superdense coding and quantum teleportation.",
  whyTheyMatter:
    "Bennett spent his career on one question: what does physics allow information processing to do, and at what cost? In 1973 he proved that any computation can be arranged so that no step throws information away, which removed the supposed minimum energy cost of each logical step. In 1982 he explained why Maxwell’s demon fails: the bill is paid when the demon wipes its memory, not when it measures. With Gilles Brassard he designed BB84 in 1984, the first quantum key distribution protocol, and in October 1989 they and colleagues ran its first working exchange. With colleagues he then found superdense coding, teleportation and entanglement purification. These results earned him and Brassard the 2025 ACM Turing Award, announced in March 2026.",
  life: [
    { year: "1943", event: "Born in New York, according to his IBM Research profile." },
    { year: "Before 1971", event: "Earns a bachelor’s degree at Brandeis University, studying chemistry because biochemistry was not offered as an undergraduate major." },
    { year: "1971", event: "Completes a PhD in chemical physics at Harvard under David Turnbull and Berni Alder, then does research at Argonne Laboratory under Aneesur Rahman." },
    { year: "1973", event: "Joins IBM’s research staff. “Logical Reversibility of Computation” appears in the IBM Journal of Research and Development in November." },
    { year: "1979", event: "Meets Gilles Brassard while swimming in the sea during a conference in San Juan, Puerto Rico." },
    { year: "1981", event: "Attends the IBM and MIT Physics of Computation Conference at Endicott House, Dedham, Massachusetts." },
    { year: "1982", event: "Publishes his review of the thermodynamics of computation, with his account of Maxwell’s demon." },
    { year: "1984", event: "With Brassard, presents BB84 at a conference in Bangalore, India, in December." },
    { year: "1989", event: "In October, the first convincingly successful quantum key exchange runs over about 32 cm of open air." },
    { year: "1992", event: "The experiment appears in the Journal of Cryptology; superdense coding, with Stephen Wiesner, appears in Physical Review Letters in November." },
    { year: "1993", event: "Quantum teleportation, with Brassard, Crépeau, Jozsa, Peres and Wootters, is published on 29 March." },
    { year: "1995–1996", event: "Posts the entanglement purification paper in November 1995; it is published in Physical Review Letters in 1996." },
    { year: "2017–2018", event: "Shares the ICTP 2017 Dirac Medal with David Deutsch and Peter Shor, and the 2018 Wolf Prize in Physics with Brassard." },
    { year: "2023", event: "Receives the 2023 Breakthrough Prize in Fundamental Physics." },
    { year: "2026", event: "On 18 March, ACM names Bennett and Brassard recipients of the 2025 A.M. Turing Award." },
  ],
  story: [
    {
      heading: "From chemistry to the physics of computing",
      paras: [
        "Bennett did not start out as a physicist or a computer scientist. Speaking to IBM in 2026, he recalled that as an undergraduate he wanted to study biochemistry, but it was not offered as a major, so he studied chemistry instead. He took a bachelor’s degree at Brandeis University. His interests drifted towards the mathematics and physics underneath chemistry, and he went on to a PhD in chemical physics at Harvard, completed in 1971 under David Turnbull and Berni Alder. After the PhD he continued research at Argonne Laboratory with Aneesur Rahman. His IBM profile lists these supervisors by name.",
        "The bridge to computing came through teaching. As a graduate teaching assistant he helped students learn the genetic code, and at the same time he was reading about Turing machines. He told IBM that the comparison struck him at once: the enzymes that copy and edit DNA “moved around a long tape and made changes in it”, which is also a fair description of a Turing machine. That picture of a molecule as a computer, and of a computer as a physical object subject to thermodynamics, runs through almost everything he did afterwards.",
        "Bennett joined IBM’s research staff in 1973 and has stayed there ever since, becoming an IBM Fellow at the Thomas J. Watson Research Center in Yorktown Heights, New York. He later said that “IBM was an ideal place to do this kind of research”, with hardware physics and the mathematics of computing under one roof. Rolf Landauer had argued in a 1961 paper in the same IBM journal that erasing information has an unavoidable energy cost. Bennett’s first major paper answered a question that argument left open.",
      ],
    },
    {
      heading: "Logical reversibility: computing without throwing bits away",
      paras: [
        "Ordinary computers forget things all the time. An AND gate takes two input bits and returns one output bit; if the output is 0, you cannot tell whether the inputs were 00, 01 or 10. In Bennett’s language such a step is logically irreversible: the map from old state to new state has no single-valued inverse. Landauer had shown that every bit erased must leave as at least kT ln 2 of heat (k is Boltzmann’s constant, T the temperature). The open question was whether useful computation needs irreversible steps at all. If it does, every computer has a minimum energy bill per operation set by physics.",
        "Bennett’s 1973 paper, “Logical Reversibility of Computation”, showed that it does not. He built a reversible machine that does the job of any Turing machine in three stages. First it runs the computation step by step but, instead of overwriting anything, writes the index of every transition onto an extra history tape. Second, it copies the answer onto a blank tape, which is undoable. Third, it runs the first stage backwards, using the history tape as instructions, which un-computes the intermediate results and clears the history tape without erasing a bit in the thermodynamic sense. What remains is the input and the output.",
        "The price is time and temporary memory, not energy. The paper counts 4n + 4l + 5 steps for a computation of n steps with an output of length l, so the reversible version takes roughly twice as long as the original. The history tape also needs temporary memory that grows with the length of the computation. The conclusion in the abstract is about physics: thermodynamically reversible computers could, in principle, do useful work at useful speeds while dissipating much less than kT per step.",
        "This matters for quantum computing in a direct way. Quantum gates are unitary, which means every quantum circuit is reversible by construction. When a quantum algorithm needs to evaluate an ordinary function, such as the modular arithmetic inside Shor’s algorithm, it must do so reversibly, keep its scratch work, and then un-compute that scratch work so that leftover garbage does not spoil interference. That compute, copy, un-compute pattern is Bennett’s 1973 construction, now carried out on qubits.",
      ],
      worked: {
        title: "Worked example: the Landauer cost that reversibility avoids",
        steps: [
          "Landauer’s bound for erasing one bit is E = kT ln 2. Boltzmann’s constant is k = 1.380649 × 10⁻²³ J/K, and room temperature is about T = 300 K.",
          "kT = 1.380649 × 10⁻²³ × 300 = 4.14 × 10⁻²¹ J. Multiply by ln 2 = 0.693: E ≈ 2.87 × 10⁻²¹ J per bit, matching the “about 3 × 10⁻²¹ joule” quoted in Bennett’s 1973 paper.",
          "In electronvolts (1 eV = 1.602 × 10⁻¹⁹ J) this is about 0.018 eV per bit.",
          "Erasing one gigabyte, 8 × 10⁹ bits, therefore costs at least 8 × 10⁹ × 2.87 × 10⁻²¹ ≈ 2.3 × 10⁻¹¹ J at room temperature.",
          "That is tiny next to what real chips dissipate, so the bound is about principle. Bennett’s result says even this floor is not compulsory for a machine that un-computes instead of erasing.",
        ],
      },
    },
    {
      heading: "Molecules as computers: Brownian and ballistic machines",
      paras: [
        "Bennett’s 1973 paper did not stay with abstract Turing machines. It ended with a biological example: the synthesis of messenger RNA. RNA polymerase moves along a DNA strand and builds a complementary RNA copy one nucleotide at a time, which is a tape-copying machine in the literal sense. Bennett argued that the process is both logically and thermodynamically reversible in principle. Running the enzyme backwards would take the RNA apart while checking each nucleotide against the DNA, and the cell keeps the concentration of free pyrophosphate low so that the forward direction wins. An enzyme that degrades RNA without checking it against DNA, by contrast, wastes about kT ln 4 per nucleotide.",
        "His 1982 review, “The Thermodynamics of Computation”, developed these ideas into two model machines. A ballistic computer is like a set of perfectly elastic billiard balls whose collisions perform logic. In the ideal case it dissipates nothing, but it is unstable: the review notes that small errors roughly double with each collision, so the trajectory must be corrected from time to time, and correction is dissipative. A Brownian computer is closer to chemistry. Its parts jiggle randomly, and a small driving force biases the random walk so that the computation drifts forward. Here the drift speed is proportional to the driving force, so dissipation per step can approach zero, but only as the speed also approaches zero.",
        "Bennett did not claim that free computation is available: the minimum energy per step depends on how fast you insist on going. A 10% excess of nucleotides gives an 11:10 ratio of forward to backward steps and costs only kT ln 1.1, about 0.1kT, per net step, but such a machine crawls. Real RNA polymerase, the review says, runs at about 30 nucleotides per second, dissipates about 20kT per nucleotide and makes fewer than one error in 10,000.",
      ],
    },
    {
      heading: "Maxwell’s demon and the cost of forgetting",
      paras: [
        "James Clerk Maxwell imagined a tiny being that watches molecules near a trapdoor between two gas chambers and lets only fast ones through in one direction. Without doing work, the demon would make one side hot and the other cold, breaking the second law of thermodynamics. One natural reply is that the demon must pay for its information: seeing a molecule should cost at least as much entropy as the demon gains. Bennett’s 1982 review argued that this reply puts the cost in the wrong place.",
        "His point was that measurement can be done reversibly. A measurement, at its simplest, copies the state of a system into a memory that starts in a blank, standard state. Copying onto a blank is reversible, so the demon can, in principle, look for free. The trouble comes later. To run another cycle, the demon has to reset its memory to blank, and resetting is erasure. In the review’s words, “the essential irreversible act, which prevents the demon from violating the second law, is not the measurement itself” but the later erasure of the record. Erasing one bit of memory compresses the demon’s possible states by a factor of two, and that compression costs at least kT ln 2 of work, exactly what the demon earned.",
        "The review illustrates this with a one-molecule engine in the spirit of Leo Szilard’s 1929 analysis. A single molecule is trapped on one side of a partition, the demon records which side, and the molecule then pushes a piston isothermally, delivering kT ln 2 of work. The cycle balances only when the cost of wiping the demon’s one-bit record is counted.",
      ],
      table: {
        caption: "Energy per step in Bennett’s 1973 and 1982 papers, with values at 300 K computed here (kT = 4.14 × 10⁻²¹ J)",
        head: ["Process", "Dissipation per step", "Joules at 300 K"],
        rows: [
          ["Erasing one bit (Landauer limit)", "kT ln 2 ≈ 0.69kT", "2.9 × 10⁻²¹"],
          ["Brownian copier with 11:10 forward bias", "kT ln 1.1 ≈ 0.095kT", "3.9 × 10⁻²²"],
          ["RNA degradation without checking against DNA (extra cost)", "kT ln 4 ≈ 1.4kT", "5.7 × 10⁻²¹"],
          ["RNA polymerase (about 30 nucleotides per second)", "about 20kT", "8.3 × 10⁻²⁰"],
          ["Enzymatic machines in general", "about 20–100kT", "8.3 × 10⁻²⁰ to 4.1 × 10⁻¹⁹"],
        ],
      },
    },
    {
      heading: "A swim in San Juan and the meeting at Endicott House",
      paras: [
        "Bennett’s path into quantum cryptography began with an idea of Stephen Wiesner’s. ACM’s 2026 Turing Award release says that BB84 was inspired by the late Stephen Wiesner, who later co-authored superdense coding with Bennett.",
        "In 1979 Bennett was at a conference in San Juan, Puerto Rico. IBM’s account of the Turing Award says he met Gilles Brassard, now a professor at the Université de Montréal, while both were swimming in the ocean, and that their collaboration started there. The partnership would last for decades and produce BB84, the first experimental demonstration of quantum key distribution, teleportation and entanglement purification.",
        "Two years later, on what IBM’s account calls a cool spring day in 1981, nearly 50 physicists and computer scientists gathered at MIT’s Endicott House in Dedham, Massachusetts, for the Physics of Computation Conference, organised jointly by IBM and MIT. Bennett was there. IBM’s account says many see the gathering as the start of quantum computing. Bennett remembered Richard Feynman’s point there as being that computers ought to be quantum because “the world is quantum”.",
      ],
    },
    {
      heading: "How BB84 works",
      paras: [
        "BB84 lets two people, traditionally Alice and Bob, build a shared secret key using single photons and an ordinary public channel, without having shared any secret beforehand. Alice sends a stream of photons, each carrying one random bit. For each photon she also picks, at random, one of two bases: rectilinear, where horizontal polarisation means 0 and vertical means 1, or diagonal, where 45 degrees means 0 and 135 degrees means 1. Bob does not know Alice’s choices, so he measures each photon in a randomly chosen basis of his own.",
        "When Bob happens to pick the same basis as Alice, he gets her bit exactly. When he picks the other basis, quantum mechanics gives him a random result, 0 or 1 with equal probability, because a diagonal photon has no definite rectilinear polarisation. Afterwards Alice and Bob announce over the public channel which basis they used for each photon, but not the bit values. They keep only the positions where the bases matched, about half of them. This is called sifting.",
        "An eavesdropper, Eve, faces the same problem as Bob. She cannot copy an unknown photon, and if she measures in the wrong basis she changes it, so Bob’s result can disagree with Alice’s even when their bases match. Alice and Bob therefore sacrifice a random sample of their sifted bits and compare them in public. If the error rate is low, they correct the remaining errors through public discussion and then shrink the key with a hash function to squeeze out whatever partial information Eve might hold. If the error rate is too high, they throw the batch away.",
        "Bennett and Brassard presented the protocol, named from their initials and the year, at the International Conference on Computers, Systems and Signal Processing in Bangalore, India, in December 1984 (proceedings pages 175 to 179); it was reissued in Theoretical Computer Science in 2014 for its 30th anniversary. The abstract stresses that security does not depend on the eavesdropper’s computing power, so, as ACM notes, the key stays safe even against a quantum computer. The same paper offered a coin-tossing protocol, which the authors admitted could be defeated by a cheater using entanglement. ACM’s 2026 release says variants of BB84 now run over optical fibre and satellites.",
      ],
      worked: {
        title: "Worked example: why an intercept-resend attack shows up as a 25% error rate",
        steps: [
          "Suppose Eve measures every photon in a random basis and sends Bob a new photon in the state she found. Look only at the sifted positions, where Alice and Bob used the same basis.",
          "Half the time Eve guesses Alice’s basis correctly. She learns the bit and resends the right state, so Bob gets the right answer. Error contribution: 0.",
          "Half the time Eve guesses wrong. Her photon is then in the other basis, so Bob’s measurement in Alice’s basis gives a random result: right with probability 1/2, wrong with probability 1/2.",
          "Error rate = (1/2 × 0) + (1/2 × 1/2) = 1/4, or 25% of sifted bits.",
          "If Alice and Bob compare 100 sifted bits, the chance that a full intercept-resend attack causes no errors at all is (3/4)¹⁰⁰ ≈ 3 × 10⁻¹³. If Eve attacks only a fraction f of photons, the error rate is about f/4, which is why careful error estimation and privacy amplification are part of the protocol rather than an afterthought.",
        ],
      },
    },
    {
      heading: "October 1989: the first quantum key exchange",
      paras: [
        "The apparatus, described in “Experimental Quantum Cryptography” by Bennett, François Bessette, Brassard, Louis Salvail and John Smolin in the Journal of Cryptology in 1992, sent faint pulses of polarised light across about 32 cm of open air on a table. The paper states that the first convincingly successful quantum exchange took place in October 1989.",
        "The light source was a green light-emitting diode with a 550 nm interference filter and a polariser. Pockels cells, crystals whose effect on polarisation can be switched electrically, set Alice’s polarisation and Bob’s measurement basis. Instead of a single-photon source, the team used pulses dimmed until each carried on average only about 0.1 photons; the data runs used a mean of 0.12. Most pulses were therefore empty, and in each run about 715,000 pulses were sent to collect roughly 2,000 bits where Bob detected a photon in the correct basis. The first run took about ten minutes.",
        "Even with no eavesdropper the error rate was about 4%, which the authors put down mainly to imperfect alignment of the Pockels cells, with detector dark counts contributing around 2%. So Alice and Bob shuffled their bits, compared parities of blocks and narrowed each mismatched block by repeated halving, discarding one bit per parity revealed. Then privacy amplification, compression with secret hash functions from a universal family, removed 625 bits in the first run. A second run simulated eavesdropping and saw errors rise to 8%.",
      ],
      table: {
        caption: "The two data runs reported in “Experimental Quantum Cryptography” (Journal of Cryptology, 1992), with percentages computed here",
        head: ["Quantity", "Run 1 (no eavesdropping)", "Run 2 (simulated eavesdropping)"],
        rows: [
          ["Mean photons per pulse", "0.12", "0.12"],
          ["Sifted bits received", "about 2,000", "about 2,000"],
          ["Errors found", "79 (3.95%)", "160 (8.00%)"],
          ["Bits removed by privacy amplification", "625", "902"],
          ["Final secret bits, basic protocol", "754 (37.7% of 2,000)", "105 (5.3% of 2,000)"],
          ["Final secret bits, improved protocol", "828", "217"],
        ],
      },
      worked: {
        title: "Worked example: what a mean of 0.12 photons per pulse means",
        steps: [
          "The number of photons in a faint laser or LED pulse follows a Poisson distribution: P(n) = e^(−μ) μⁿ / n!, with μ = 0.12 in the 1989 runs.",
          "P(0) = e^(−0.12) = 0.887, so about 89% of pulses carry no photon at all.",
          "P(1) = 0.12 × 0.887 = 0.106, so about 10.6% carry exactly one photon.",
          "P(2 or more) = 1 − 0.887 − 0.106 = 0.0066, so 0.66% of all pulses, or about 5.9% of the non-empty ones, carry two or more photons.",
          "A multi-photon pulse is a risk: in principle Eve could split off one photon and leave the rest for Bob. Turning μ down reduces that risk but wastes more pulses, which is one reason only about 2,000 useful bits came from roughly 715,000 pulses (about 0.28%) once detector efficiency and sifting are included.",
        ],
      },
    },
    {
      heading: "Superdense coding: two bits in one qubit",
      paras: [
        "In 1992 Bennett and Stephen Wiesner published a short paper in Physical Review Letters with a dry title, “Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states”. The result is now called superdense coding. Acting on one particle of an entangled pair cannot change the statistics of the other, so entanglement alone sends no message. Bennett and Wiesner asked a different question: what set of joint states can you reach by acting on just one particle? The answer is all four of the maximally entangled Bell states.",
        "That leads to the protocol. Alice prepares an entangled pair and sends one particle to Bob ahead of time. Later, Bob wants to send Alice two classical bits. He applies one of four operations (identity, a bit flip X, a phase flip Z, or both) to his particle and sends it back. Alice now holds both particles, and because the four possible joint states are perfectly distinguishable, a joint measurement tells her which operation Bob applied. One spin-1/2 particle has travelled from Bob to Alice, yet it has delivered two bits.",
        "This does not beat any law. Without prior entanglement, a single qubit can carry at most one classical bit, a limit known as the Holevo bound. Superdense coding gets two bits by spending one shared entangled pair, which had to be distributed earlier. The protocol shows that entanglement is a resource that can be traded against communication, a theme his later work on entanglement took much further.",
      ],
    },
    {
      heading: "Teleporting an unknown quantum state",
      paras: [
        "The teleportation paper was received by Physical Review Letters on 2 December 1992. Published on 29 March 1993, it carried the authors Charles Bennett, Gilles Brassard, Claude Crépeau, Richard Jozsa, Asher Peres and William Wootters, and the title “Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels”. The problem: Alice holds a qubit in an unknown state that she can neither measure fully nor copy. How can Bob end up with that exact state?",
        "The answer uses two ingredients that the abstract calls purely classical information and purely nonclassical EPR correlations. Alice and Bob share an entangled pair in advance. Alice performs a joint Bell measurement on her unknown qubit and her half of the pair. The measurement has four outcomes, each equally likely whatever the unknown state is, so the result tells Alice nothing about that state. She sends the two-bit result to Bob over an ordinary channel. Depending on those two bits, Bob applies one of four simple corrections to his half of the pair, and his particle is then in the original unknown state. Alice’s original has been destroyed by her measurement, so no copy exists, consistent with the no-cloning rule.",
        "Three limits are built in. Nothing travels faster than light, because Bob’s particle is useless until the two classical bits arrive. No matter is moved, only a quantum state. And each teleportation uses up one entangled pair, so entanglement has to be produced and distributed in advance. ACM’s 2026 release notes that later experimental work on related phenomena was recognised by the 2022 Nobel Prize in Physics.",
        "Teleportation is now a basic move in quantum repeater and network designs. All such uses face a problem the 1993 paper set aside: real shared entanglement is noisy.",
      ],
      worked: {
        title: "Worked example: teleporting the state 0.6|0⟩ + 0.8|1⟩",
        steps: [
          "Let the unknown state be |ψ⟩ = α|0⟩ + β|1⟩ with α = 0.6 and β = 0.8. Check normalisation: 0.36 + 0.64 = 1.",
          "Alice and Bob share |Φ⁺⟩. Rewriting the three-qubit state in Alice’s Bell basis gives four terms, each with amplitude 1/2, so each Bell outcome has probability (1/2)² = 1/4, independent of α and β.",
          "Outcome Φ⁺ leaves Bob with 0.6|0⟩ + 0.8|1⟩ (no correction). Outcome Ψ⁺ leaves 0.6|1⟩ + 0.8|0⟩ (Bob applies X). Outcome Φ⁻ leaves 0.6|0⟩ − 0.8|1⟩ (Bob applies Z). Outcome Ψ⁻ leaves 0.6|1⟩ − 0.8|0⟩ (Bob applies X, then Z, up to a global sign).",
          "Four equally likely outcomes need exactly log₂4 = 2 classical bits to describe. Before they arrive, Bob’s qubit, averaged over the four cases, is completely mixed and carries no information about α or β.",
          "Resource count: 1 ebit + 2 classical bits → 1 qubit transferred. Compare superdense coding: 1 ebit + 1 qubit → 2 classical bits.",
        ],
      },
    },
    {
      heading: "Purifying noisy entanglement",
      paras: [
        "Entangled pairs sent through optical fibre or stored in imperfect memories arrive damaged. A teleportation done with a damaged pair produces a damaged copy of the state. In November 1995 Bennett, Brassard, Sandu Popescu, Benjamin Schumacher, John Smolin and Wootters posted a paper showing how to fix this without any quantum error-correcting hardware between the two ends. Its title states the whole programme: “Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels”. It was published in Physical Review Letters in 1996, and ACM’s release dates entanglement distillation to that year.",
        "The idea is to trade quantity for quality. Alice and Bob start with many partly entangled pairs. Using only local operations on their own particles plus classical communication, they sacrifice some pairs to test others, keep the survivors that passed and repeat. The outcome is a smaller number of pairs whose fidelity with a perfect singlet can be pushed as close to 1 as desired. Those near-perfect pairs can then teleport quantum states faithfully, so quantum information can cross a noisy channel reliably.",
        "The abstract gives a clean threshold. If the fidelity of each noisy pair with the perfect singlet state is greater than 1/2, the distillable yield D(M) is positive, meaning some perfect entanglement can be extracted per pair in the limit of many pairs. The paper also gives upper and lower bounds on that yield. The value 1/2 is not arbitrary: for the standard noisy (Werner) states, textbook analysis shows that at or below this fidelity the state can be prepared without any entanglement at all.",
      ],
      worked: {
        title: "Worked example: one round of a recurrence purification step",
        steps: [
          "Textbook treatments of this scheme for Werner states write one round as follows: take two pairs of fidelity F, apply local operations, measure one pair and keep the other if the results agree. With a = (1 − F)/3, the success probability is p = F² + 2Fa + 5a², and the kept pair has fidelity F′ = (F² + a²)/p.",
          "Start with F = 0.70. Then a = 0.10, p = 0.49 + 0.14 + 0.05 = 0.68, and F′ = (0.49 + 0.01)/0.68 = 0.735.",
          "Repeat: from 0.735 the next round gives about 0.773 (success probability about 0.709), and the round after gives about 0.812 (success probability about 0.743).",
          "Cost: each round uses two pairs per attempt, so three rounds need on average 8 / (0.68 × 0.709 × 0.743) ≈ 22 input pairs for each output pair at fidelity 0.81.",
          "Below F = 1/2 the map does not climb towards 1, matching the paper’s threshold. The steep cost is why later work sought more efficient distillation methods.",
        ],
      },
    },
    {
      heading: "Entanglement as a resource with its own accounting",
      paras: [
        "By the mid-1990s Bennett and his collaborators were treating entanglement the way Shannon treated bits: as a quantity to be measured, converted and spent. The 2018 Wolf Prize citation, as summarised by the International Centre for Theoretical Physics, credits him with proving that von Neumann entropy is the proper measure of entanglement for pure states: for many copies of a partly entangled pure state, the entropy of either side says how many perfect pairs, or ebits, those copies are worth.",
        "The same citation credits him with showing how universal quantum circuits can be built from a fixed set of one- and two-qubit gates. That result told experimentalists that they did not need exotic many-qubit interactions: a good set of single-qubit rotations and one two-qubit entangling gate is enough for any quantum computation. Gate-based quantum processors are built around such small gate sets.",
        "The same programme carried on into quantum Shannon theory, the quantum version of the mathematics of communication channels. His IBM publication list includes “The quantum reverse Shannon theorem and resource tradeoffs for simulating quantum channels”, written with Igor Devetak, which, as its title says, studies what resources are needed for one quantum channel to imitate another.",
      ],
      table: {
        caption: "Resource accounting for protocols Bennett co-authored (1 ebit = one maximally entangled pair)",
        head: ["Protocol (year)", "Resources consumed", "What is delivered"],
        rows: [
          ["BB84 key distribution (1984)", "Single photons, a public channel, roughly half the bits lost to sifting", "Shared secret key bits"],
          ["Superdense coding (1992)", "1 ebit + 1 qubit sent", "2 classical bits"],
          ["Teleportation (1993)", "1 ebit + 2 classical bits sent", "1 qubit state transferred"],
          ["Purification, recurrence round (1996)", "2 noisy pairs, classical messages, success probability below 1", "1 pair of higher fidelity"],
          ["Pure-state entanglement concentration", "n copies of a partly entangled pure state", "about n × (von Neumann entropy) ebits"],
        ],
      },
    },
    {
      heading: "What the work did not show",
      paras: [
        "It is easy to overstate what these results mean, so the limits are worth stating plainly. Reversible computing removes a lower bound; it does not deliver a working low-energy computer. Bennett’s own 1982 review is clear that ballistic machines are unstable and that Brownian machines approach zero dissipation only as their speed approaches zero. His 1973 paper itself noted that electronic computers dissipated about ten orders of magnitude more per step than the genetic machinery of a cell, which was itself well above the theoretical minimum, and reversible logic adds time and memory overheads that his 1973 paper counted explicitly.",
        "BB84 is secure under assumptions: single photons, honest devices and an authenticated public channel. The 1989 experiment already showed how real hardware departs from this, with an LED instead of a single-photon source, roughly 4% intrinsic errors, and occasional multi-photon pulses, as the Poisson arithmetic above shows. And QKD only distributes keys; authenticating the public channel still needs a short shared secret or another method.",
        "Teleportation does not move matter and does not beat light. It needs pre-shared entanglement and a classical message, and the 1993 paper was a theoretical proposal that reported no experiment. Purification works only above a fidelity threshold, and its yield can be low, as the worked example shows. Superdense coding doubles capacity only when entanglement is supplied separately, so its total cost is not lower than sending two bits directly.",
      ],
    },
    {
      heading: "Later research, recognition and where things stand",
      paras: [
        "Bennett kept working at IBM long after these results. His IBM profile lists later papers on the second law and quantum physics (2007), the thermodynamics of error correction (2008) and whether closed timelike curves would help solve hard problems (2009, with Debbie Leung). His current interests, as his IBM profile describes them, include how thermodynamic disequilibrium relates to the emergence of classical phenomena and complexity. His IBM publication list also includes a 2022 piece titled “Misinformation, Equity, and Science”.",
        "Recognition arrived in a cluster: the ICTP 2017 Dirac Medal, shared with David Deutsch and Peter Shor; the 2018 Wolf Prize in Physics with Brassard, “for founding and advancing the fields of quantum cryptography and quantum teleportation”; and the 2023 Breakthrough Prize in Fundamental Physics. He is a Foreign Member of the Royal Society of London and a member of the US National Academy of Sciences, and ACM also lists the Micius Quantum Prize and the BBVA Foundation Frontiers of Knowledge Award among his honours.",
        "On 18 March 2026 ACM announced that Bennett and Brassard had received the 2025 A.M. Turing Award, computing’s top honour, with a prize of $1 million supported by Google. ACM president Yannis Ioannidis said they had “fundamentally changed our understanding of information itself”. Bennett said the award “establishes the importance both in theory and in practice of studying the physics of information processing”.",
        "IBM put its first quantum computer, a 5-qubit device, on the cloud in 2016, and Bennett has argued that working with real hardware builds intuition: he told IBM that “everybody should have an understanding of quantum information”. BB84 variants now run over fibre and satellite links according to ACM, and teleportation and distillation are standard parts of quantum network research.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Logically reversible computation",
      year: "1973",
      description:
        "Showed that any Turing machine computation can be done without discarding information: compute while recording a history, copy the answer, then run backwards to erase the history. This removed the idea that each logical step must cost at least kT ln 2, and the compute, copy, un-compute pattern is now routine inside quantum algorithms.",
    },
    {
      title: "Exorcising Maxwell’s demon",
      year: "1982",
      description:
        "Argued that a demon can measure molecules reversibly and that the unavoidable entropy cost appears when it erases its memory to start a new cycle. This placed the second law’s protection in the cost of erasure rather than measurement, and treated information as a physical quantity with a definite thermodynamic price.",
    },
    {
      title: "BB84 quantum key distribution",
      year: "1984",
      description:
        "With Gilles Brassard, inspired by Stephen Wiesner, designed the first quantum key distribution protocol. Random bases, sifting, error estimation and privacy amplification let two parties grow a secret key whose security rests on the disturbance caused by measuring unknown quantum states, not on the hardness of a mathematical problem.",
    },
    {
      title: "First experimental quantum key distribution",
      year: "1989",
      description:
        "With Bessette, Brassard, Salvail and Smolin, built a tabletop system that exchanged keys over about 32 cm of air with faint light pulses averaging 0.12 photons. The first convincing exchange ran in October 1989, and the 1992 paper made error reconciliation and privacy amplification practical, turning about 2,000 sifted bits into 754 secret bits in one run.",
    },
    {
      title: "Superdense coding",
      year: "1992",
      description:
        "With Stephen Wiesner, showed that if two parties already share an entangled pair, sending one qubit can deliver two classical bits, because operations on one particle reach all four perfectly distinguishable Bell states. Entanglement became a resource that can be exchanged for communication capacity.",
    },
    {
      title: "Quantum teleportation",
      year: "1993",
      description:
        "With Brassard, Crépeau, Jozsa, Peres and Wootters, showed how an unknown quantum state can be transferred using one shared entangled pair and two classical bits, destroying the original so that no copy is made. Teleportation is now a basic operation in quantum network designs.",
    },
    {
      title: "Entanglement purification",
      year: "1996",
      description:
        "With Brassard, Popescu, Schumacher, Smolin and Wootters, showed that many noisy entangled pairs can be distilled by local operations and classical messages into fewer near-perfect pairs, with positive yield whenever singlet fidelity exceeds 1/2, making faithful teleportation through noisy channels possible.",
    },
  ],
  honors: [
    { year: "2017", name: "ICTP Dirac Medal (shared with David Deutsch and Peter Shor)" },
    { year: "2018", name: "Wolf Prize in Physics (shared with Gilles Brassard)" },
    { year: "2023", name: "Breakthrough Prize in Fundamental Physics" },
    { year: "2025", name: "ACM A.M. Turing Award (shared with Gilles Brassard; announced 18 March 2026)" },
  ],
  publications: [
    {
      title: "Logical Reversibility of Computation",
      year: "1973",
      venue: "IBM Journal of Research and Development 17, 525–532",
      url: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html",
    },
    {
      title: "The Thermodynamics of Computation: a Review",
      year: "1982",
      venue: "International Journal of Theoretical Physics 21, 905–940",
      url: "https://fab.cba.mit.edu/classes/863.18/notes/computation/Bennett-1982.pdf",
    },
    {
      title: "Quantum cryptography: Public key distribution and coin tossing (with G. Brassard)",
      year: "1984",
      venue: "Proceedings of the International Conference on Computers, Systems and Signal Processing, Bangalore, 175–179; reissued in Theoretical Computer Science 560 (2014) 7–11",
      url: "https://arxiv.org/abs/2003.06557",
    },
    {
      title: "Experimental Quantum Cryptography (with F. Bessette, G. Brassard, L. Salvail and J. Smolin)",
      year: "1992",
      venue: "Journal of Cryptology 5, 3–28",
      url: "https://eclass-b.uoa.gr/modules/document/file.php/PHYS253/Bennett1992_Article_ExperimentalQuantumCryptograph.pdf",
    },
    {
      title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states (with S. J. Wiesner)",
      year: "1992",
      venue: "Physical Review Letters 69, 2881",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881",
    },
    {
      title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels (with Brassard, Crépeau, Jozsa, Peres and Wootters)",
      year: "1993",
      venue: "Physical Review Letters 70, 1895",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895",
    },
    {
      title: "Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels (with Brassard, Popescu, Schumacher, Smolin and Wootters)",
      year: "1996",
      venue: "Physical Review Letters 76, 722",
      url: "https://arxiv.org/abs/quant-ph/9511027",
    },
  ],
  legacy: [
    "Bennett’s main legacy is a habit of mind: ask what physics permits an information-processing device to do, and what it must cost. His 1973 and 1982 papers settled the thermodynamic side for classical computers, showing that only erasure carries an unavoidable price. The same reasoning, applied to quantum carriers, produced protocols that define what quantum information can and cannot do.",
    "BB84 became the reference protocol for quantum key distribution, and the reconciliation and privacy amplification steps first made concrete in the 1989 experiment are needed by every practical system, whatever the hardware.",
    "Superdense coding, teleportation and entanglement purification turned entanglement from a puzzle into a resource with exchange rates, part of the foundations of quantum Shannon theory.",
    "The compute, copy, un-compute pattern from 1973 is used inside quantum algorithms whenever a classical function is evaluated on a superposition. Students meet it long before they learn where it came from.",
  ],
  misconceptions: [
    {
      myth: "Bennett showed that computers can run on zero energy.",
      fact: "He showed that logical steps need not erase information, so the Landauer cost is not compulsory. His 1982 review says Brownian computers approach zero dissipation only as their speed approaches zero, and ballistic computers need dissipative error correction.",
    },
    {
      myth: "Maxwell’s demon is defeated because measuring a molecule costs energy.",
      fact: "Bennett’s 1982 analysis says measurement can be done reversibly. The cost that saves the second law comes when the demon erases its memory for the next cycle, at least kT ln 2 per bit.",
    },
    {
      myth: "Quantum teleportation sends things instantly.",
      fact: "The 1993 protocol transfers a quantum state, not matter. Bob cannot use his particle until two classical bits arrive by an ordinary channel, and each run consumes a pre-shared entangled pair.",
    },
    {
      myth: "BB84 makes real communication systems unbreakable.",
      fact: "Its security argument assumes ideal single photons and honest devices. The first experiment used faint LED pulses, about 0.66% of which carried two or more photons, and had about 4% intrinsic errors. Imperfect hardware is a known line of attack.",
    },
    {
      myth: "BB84 was Bennett’s idea alone and first appeared in a physics journal.",
      fact: "It was co-authored with Gilles Brassard, inspired by Stephen Wiesner according to ACM, and first presented at a computing and signal-processing conference in Bangalore, India, in December 1984.",
    },
  ],
  faq: [
    {
      q: "What does BB84 stand for?",
      a: "BB84 comes from the initials of its authors, Bennett and Brassard, and the year 1984, when they presented it at the International Conference on Computers, Systems and Signal Processing in Bangalore, India. The paper, “Quantum cryptography: Public key distribution and coin tossing”, was reissued in Theoretical Computer Science in 2014 for its 30th anniversary, and a scan of the original was posted on arXiv in 2020.",
    },
    {
      q: "When was quantum key distribution first demonstrated?",
      a: "According to the 1992 Journal of Cryptology paper by Bennett, Bessette, Brassard, Salvail and Smolin, the first convincingly successful exchange took place in October 1989. Faint pulses of green polarised light, averaging 0.12 photons, crossed about 32 cm of open air. One run gave about 2,000 sifted bits with a 3.95% error rate, which error correction and privacy amplification turned into 754 secret bits.",
    },
    {
      q: "What is reversible computing and why did Bennett’s 1973 paper matter?",
      a: "A reversible computation can be undone step by step, so no information is thrown away. Landauer had shown that erasing a bit costs at least kT ln 2, about 2.9 × 10⁻²¹ J at room temperature. Bennett proved that any computation can be done reversibly by recording a history, copying the answer and running backwards, so computing has no fixed minimum energy per logical step, at the price of extra time and memory.",
    },
    {
      q: "How did Bennett explain Maxwell’s demon?",
      a: "In his 1982 review he argued that the demon can observe molecules at no thermodynamic cost, because measuring is like copying onto a blank memory, which can be done reversibly. The cost appears when the demon wipes its memory to run another cycle. Erasing each bit costs at least kT ln 2, cancelling the work the demon gained, so the second law survives.",
    },
    {
      q: "Does quantum teleportation allow faster-than-light communication?",
      a: "No. In the 1993 protocol Alice’s Bell measurement gives one of four outcomes, each with probability 1/4 whatever state is being sent. Bob’s particle tells him nothing until Alice’s two-bit result arrives by an ordinary channel and he applies the matching correction. Only a quantum state moves, not matter, and each run consumes one shared entangled pair.",
    },
    {
      q: "What is the difference between superdense coding and teleportation?",
      a: "They are mirror images. Superdense coding, published by Bennett and Wiesner in 1992, uses one pre-shared entangled pair plus one transmitted qubit to deliver two classical bits. Teleportation, published in 1993, uses one pre-shared entangled pair plus two classical bits to deliver one qubit state. Both spend entanglement as a resource, and neither beats the speed of light.",
    },
    {
      q: "What is entanglement purification?",
      a: "Entanglement purification, or distillation, takes many noisy entangled pairs shared by two distant parties and, using only local operations and classical messages, produces fewer pairs of much higher quality. The 1996 paper by Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters showed this works whenever each pair’s fidelity with a perfect singlet exceeds 1/2. Purified pairs can then teleport states faithfully through a noisy channel.",
    },
    {
      q: "Why did Bennett and Brassard win the Turing Award?",
      a: "ACM announced on 18 March 2026 that Bennett and Brassard had received the 2025 A.M. Turing Award for their essential role in establishing the foundations of quantum information science and transforming secure communication and computing. The release highlighted BB84, teleportation and entanglement distillation. The award carries a $1 million prize with financial support from Google.",
    },
  ],
  famousQuote: {
    text: "Quantum information is different because it can’t be copied.",
    source: "Charles Bennett, quoted in IBM Research’s article on the 2025 Turing Award, 18 March 2026",
  },
  related: [
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "BB84 quantum key lab", href: "/bb84-quantum-key-lab" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Reversible computing", href: "/dictionary/reversible-computing" },
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "Von Neumann entropy", href: "/dictionary/von-neumann-entropy" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
  ],
  relatedPeople: ["gilles-brassard", "stephen-wiesner", "rolf-landauer", "william-wootters", "richard-jozsa", "sandu-popescu"],
  reviewed: "December 2026",
  sources: [
    {
      title: "IBM Research: Charles Bennett profile",
      url: "https://research.ibm.com/people/charles-bennett",
      note: "Birth year and place (1943, New York), PhD in chemical physics at Harvard in 1971 under Turnbull and Alder, Argonne research under Rahman, joining IBM in 1973, IBM Fellow, research interests, selected later papers and personal details.",
    },
    {
      title: "IBM Research blog: the 2025 Turing Award",
      url: "https://research.ibm.com/blog/2025-turing-award",
      note: "Meeting Brassard while swimming at the 1979 San Juan conference, the 1981 Endicott House conference (IBM and MIT, nearly 50 attendees), his route from chemistry, the 2016 five-qubit cloud device, and Bennett’s quoted words.",
    },
    {
      title: "ACM release via EurekAlert: Bennett and Brassard named 2025 Turing Award recipients",
      url: "https://www.eurekalert.org/news-releases/1120415",
      note: "Announcement date (18 March 2026), $1 million prize supported by Google, description as an American physicist, Brandeis and Harvard degrees, IBM from 1973, Wiesner’s influence on BB84, 1996 distillation, list of honours and the ACM president’s quote.",
    },
    {
      title: "Breakthrough Prize: Charles H. Bennett laureate page",
      url: "https://breakthroughprize.org/Laureates/1/L3933",
      note: "2023 Breakthrough Prize in Fundamental Physics, citation “for foundational work in the field of quantum information”, affiliation IBM Thomas J. Watson Research Center.",
    },
    {
      title: "ICTP news: Wolf Prizes 2018",
      url: "https://www.ictp.it/news/2018/2/wolf-prizes-2018",
      note: "2018 Wolf Prize shared with Brassard, announced 12 February 2018, its citation and listed contributions (reversible computation, quantum cryptography, teleportation, universal gates, von Neumann entropy for pure-state entanglement), and the 2017 Dirac Medal with Deutsch and Shor.",
    },
    {
      title: "Bennett and Brassard, “Quantum cryptography: Public key distribution and coin tossing” (arXiv 2003.06557)",
      url: "https://arxiv.org/abs/2003.06557",
      note: "Abstract of BB84 including the coin-tossing protocol and its EPR vulnerability; comments giving the Bangalore December 1984 proceedings, pages 175–179, and the 2014 Theoretical Computer Science reissue.",
    },
    {
      title: "Bennett, Bessette, Brassard, Salvail and Smolin, “Experimental Quantum Cryptography”, Journal of Cryptology (1992)",
      url: "https://eclass-b.uoa.gr/modules/document/file.php/PHYS253/Bennett1992_Article_ExperimentalQuantumCryptograph.pdf",
      note: "Course-hosted copy of the paper: October 1989 first successful exchange, 32 cm air path, green LED source, mean 0.12 photons per pulse, run statistics (errors, privacy amplification, final key bits) and reconciliation method.",
    },
    {
      title: "Bennett, “Logical Reversibility of Computation”, IBM Journal of Research and Development (1973)",
      url: "https://www.cs.princeton.edu/courses/archive/fall06/cos576/papers/bennett73.html",
      note: "Princeton course copy of the paper: received 12 April 1973, published November 1973, the three-stage reversible machine, step count 4n + 4l + 5, kT ln 2 figure and the RNA polymerase discussion.",
    },
    {
      title: "Bennett, “The Thermodynamics of Computation: a Review”, International Journal of Theoretical Physics (1982)",
      url: "https://fab.cba.mit.edu/classes/863.18/notes/computation/Bennett-1982.pdf",
      note: "MIT course copy of the paper: Maxwell’s demon resolved by memory erasure, the one-molecule engine, ballistic and Brownian computers, RNA polymerase figures (30 nucleotides per second, about 20kT) and the 11:10 example.",
    },
    {
      title: "Bennett and Wiesner, superdense coding, Physical Review Letters 69, 2881 (1992)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881",
      note: "Abstract page: authors and addresses, received 16 June 1992, published 16 November 1992, two classical bits encoded in one spin-1/2 particle using a shared EPR pair.",
    },
    {
      title: "Bennett et al., quantum teleportation, Physical Review Letters 70, 1895 (1993)",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895",
      note: "Abstract page: six authors, received 2 December 1992, published 29 March 1993, and the protocol’s use of classical information and EPR correlations.",
    },
    {
      title: "Bennett et al., “Purification of Noisy Entanglement and Faithful Teleportation via Noisy Channels” (arXiv quant-ph/9511027)",
      url: "https://arxiv.org/abs/quant-ph/9511027",
      note: "Abstract page: six authors, posted 22 November 1995, distillation by local operations, positive yield when singlet fidelity exceeds 1/2, and the Physical Review Letters 76, 722 DOI.",
    },
  ],
};
