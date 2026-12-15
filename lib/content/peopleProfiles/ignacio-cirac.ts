import type { Person } from "../people";

export const person: Person = {
  slug: "ignacio-cirac",
  name: "J. Ignacio Cirac",
  born: "1965",
  birthplace: "Manresa, Spain",
  nationality: "Spanish",
  field: "Theoretical physics: quantum optics, quantum information and quantum many-body theory",
  affiliations: [
    "Universidad Complutense de Madrid",
    "Universidad de Castilla-La Mancha",
    "University of Innsbruck",
    "Max Planck Institute of Quantum Optics, Garching",
    "Technical University of Munich (honorary professor)",
  ],
  era: "algorithms",
  shortBio:
    "Spanish theorist who, with Peter Zoller, proposed the trapped-ion quantum computer in 1995 and later shaped quantum repeaters, cold-atom simulation and tensor networks.",
  whyTheyMatter:
    "Before 1995 a quantum computer was a mathematical object with no credible physical design. Cirac and Peter Zoller wrote down one that an atomic physics lab could actually attempt: a string of laser-cooled ions in a trap, with a shared vibration acting as a data bus between them. Experiments followed within months, and trapped ions became one of the leading hardware families. Cirac then helped answer the next questions in turn: how to send quantum states between distant machines (cavity networks and quantum repeaters), how to use cold atoms as special-purpose simulators, and how to describe entangled many-body states efficiently on ordinary computers (matrix product states and PEPS). Each of these is now a field with its own groups and conferences.",
  life: [
    { year: "1965", event: "Born in Manresa, Spain." },
    { year: "1988", event: "Completes a degree in theoretical physics at the Universidad Complutense de Madrid." },
    { year: "1991", event: "Earns his PhD at the Complutense and receives Spain’s National Prize for Young Researchers. Joins the Universidad de Castilla-La Mancha as Profesor Titular (associate professor), a post he holds until 1996." },
    { year: "1991–1996", event: "Spends about eighteen months working with Peter Zoller at the University of Colorado, the start of a long collaboration." },
    { year: "1994", event: "On 30 November Physical Review Letters receives the Cirac–Zoller manuscript proposing a quantum computer made of cold trapped ions." },
    { year: "1995", event: "The trapped-ion proposal is published on 15 May in Physical Review Letters 74, 4091. In the same year a group at NIST reports a controlled-NOT gate in a single trapped atom." },
    { year: "1996", event: "Becomes professor in the Department of Theoretical Physics at the University of Innsbruck. In November he and co-authors post the cavity quantum network proposal." },
    { year: "1998", event: "Co-authors the quantum repeater proposal with Hans Briegel, Wolfgang Dür and Zoller, and the optical-lattice Bose–Hubbard proposal with Dieter Jaksch and colleagues." },
    { year: "2001", event: "Becomes a director of the Max Planck Institute of Quantum Optics in Garching and head of its Theory Division. Receives the Felix Kuschenitz Prize of the Austrian Academy of Sciences." },
    { year: "2002", event: "Appointed honorary professor at the Technical University of Munich." },
    { year: "2003", event: "Rainer Blatt’s group in Innsbruck publishes a realisation of the Cirac–Zoller controlled-NOT gate with two calcium ions." },
    { year: "2004", event: "With Frank Verstraete, posts the paper introducing projected entangled-pair states (PEPS) for two-dimensional quantum systems." },
    { year: "2006", event: "Receives the Prince of Asturias Award for Technical and Scientific Research, the youngest recipient of that award according to the Max Planck Institute." },
    { year: "2010", event: "Receives the Benjamin Franklin Medal in Physics with David Wineland and Peter Zoller." },
    { year: "2013", event: "Shares the Wolf Prize in Physics with Peter Zoller and receives the Niels Bohr Medal." },
    { year: "2019", event: "Receives the Bell Prize and the Micius Quantum Prize, after the Max Planck Medal of the German Physical Society in 2018." },
  ],
  story: [
    {
      heading: "Training in Madrid and a first post in Castilla-La Mancha",
      paras: [
        "Juan Ignacio Cirac Sasturain was born in Manresa, a town in Catalonia, in 1965. He studied theoretical physics at the Universidad Complutense de Madrid, finishing his degree in 1988 and his doctorate in 1991. That same year he received Spain’s National Prize for Young Researchers and took a permanent post as Profesor Titular, roughly an associate professorship, at the Universidad de Castilla-La Mancha. He stayed there until 1996.",
        "His early work sat in quantum optics, the physics of how light and atoms exchange energy one photon at a time. In the early 1990s this field was changing fast because of laser cooling. Atoms and ions could now be slowed until their motion itself had to be described by quantum mechanics, and single trapped ions could be watched as they jumped between energy levels. Questions that had been thought experiments, such as what happens when one atom absorbs one photon inside a mirror cavity, were turning into laboratory projects.",
        "That background matters for everything that followed. Cirac did not come to quantum computing from computer science or from abstract information theory. He came from a community that already knew, in quantitative detail, how a laser pulse rotates the state of an atom, how motion couples to light, and which noise sources wash out quantum effects. When quantum algorithms appeared, people with this training were among the few who could ask a concrete question: given the atoms and lasers we have, what exact sequence of pulses would make a logic gate, and how long would its quantum state survive?",
        "His profile at the Max Planck Institute of Quantum Optics describes his research today as quantum information theory in a broad sense, covering quantum computation, quantum simulation, quantum communication with repeaters, the theory of entanglement, and tensor networks for many-body systems. Each of those threads can be traced back to the problems he picked up in his first decade after the PhD.",
        "A point worth making for readers new to the field: almost all of Cirac’s best known work is theory. He did not build the ion traps, optical lattices or fibre links described below. His contribution was to design schemes precise enough that experimental groups could build them, and to work out what those schemes could and could not achieve. The experimental credit belongs to the groups named in each section.",
      ],
    },
    {
      heading: "Boulder and the start of the partnership with Peter Zoller",
      paras: [
        "Between 1991 and 1996, while still holding his Castilla-La Mancha position, Cirac spent about eighteen months at the University of Colorado working with the Austrian theorist Peter Zoller. The collaboration that began there became one of the most productive pairings in the history of the subject. The Wolf Prize they later shared, the Franklin Medal they shared with David Wineland, and the BBVA Frontiers of Knowledge Award they shared all cite joint work.",
        "Boulder was a good place for this. It was home to experimental groups working on cold atoms and trapped ions, including the ion storage group at the National Institute of Standards and Technology (NIST) led by David Wineland. Theorists there could hear about experimental limits directly: how cold an ion could be made, how stable a laser was, how fast unwanted heating set in.",
        "Both theorists worked on how atoms respond to laser light and to noisy surroundings, the same physics that decides whether a quantum gate succeeds. Their joint papers from the following years, discussed below, share a recognisable pattern: a specific physical system, a step-by-step recipe that an experimental group could follow, and an estimate of the error sources that would limit it.",
        "By the autumn of 1994 the question in the air was obvious. Shor’s factoring algorithm had given a strong reason to want a quantum computer, but nobody had a convincing hardware design. The difficulty was the one described in the next section: finding a system whose qubits could be made to interact on demand while staying isolated the rest of the time. Cirac and Zoller set out to show that a system already on optical tables could meet the requirements.",
        "Their manuscript reached Physical Review Letters on 30 November 1994 and appeared on 15 May 1995, with both authors listed at the Institute for Theoretical Physics in Innsbruck. The next sections explain what it proposed and why it worked on paper.",
      ],
    },
    {
      heading: "Innsbruck, Garching and building a theory division",
      paras: [
        "In 1996 Cirac moved to Austria as professor in the Department of Theoretical Physics at the University of Innsbruck, where Zoller was based. The Innsbruck years, from 1996 to 2001, produced several of the papers discussed later in this profile: the cavity quantum network scheme, the quantum repeater and the proposal to put cold bosonic atoms in optical lattices. Innsbruck was also home to Rainer Blatt’s experimental ion-trap group, which would later carry out the Cirac–Zoller gate as originally designed.",
        "In 2001 Cirac became a director of the Max Planck Institute of Quantum Optics (MPQ) in Garching, near Munich, and head of its Theory Division. He has held that post since. In 2002 he was also made an honorary professor at the Technical University of Munich. Under his direction the division worked across quantum computing, quantum communication and condensed matter physics.",
        "The move to Garching coincided with a shift in his own interests. Alongside proposals for hardware, his division began working on the mathematics of entangled states of many particles. That line, developed with Frank Verstraete and others, became the tensor network programme described below. The institute’s 2013 announcement of his Wolf Prize describes the group as developing tools to characterise and quantify entanglement, and many-body theory that may help explain phenomena such as superconductivity.",
        "Recognition followed. The MPQ lists among his honours the Felix Kuschenitz Prize of the Austrian Academy of Sciences (2001), the medal of the Spanish Royal Physical Society (2003), the European Science Foundation’s Quantum Electronics Prize (2005), the Prince of Asturias Award (2006), the Blas Cabrera National Prize (2007), the Carl Zeiss Prize (2009), the Benjamin Franklin Medal (2010), the Wolf Prize and the Niels Bohr Medal (2013), the Hamburg Prize for Theoretical Physics (2015), the Max Planck Medal (2018), and the Bell Prize and Micius Quantum Prize (2019). He is a member of the Spanish Academy of Sciences, the Leopoldina and the Bavarian Academy of Sciences, and a corresponding member of the Austrian academy.",
        "The Prince of Asturias jury in 2006 cited his “worldwide leadership in proposing and developing quantum computing”. The Max Planck Institute notes that he was the youngest person to receive that award.",
      ],
    },
    {
      heading: "What a quantum computer needed in 1994",
      paras: [
        "To see why the ion-trap paper mattered, it helps to list what any physical quantum computer must offer. First, a register of qubits: two-level quantum systems that can be prepared in a known starting state. Second, a way to apply single-qubit rotations to any chosen qubit. Third, a way to make two chosen qubits interact so as to perform an entangling gate such as the controlled-NOT. Fourth, enough isolation that the quantum state survives many gates. Fifth, a reliable way to read out each qubit at the end.",
        "The third and fourth requirements pull against each other. A qubit that is well isolated from its surroundings is also hard to couple to another qubit. A system where qubits interact strongly usually also interacts strongly with stray fields and heat. Many early ideas failed on exactly this point. Some relied on interactions that could not be switched off between gates, so every qubit kept talking to every neighbour. Others assumed coherence times that no real material offered.",
        "Trapped ions already did well on several items. An ion held in a radio-frequency trap in ultra-high vacuum touches nothing. Its internal electronic levels can be long-lived, and laser pulses can rotate the state of a single ion with good precision if the beam is focused on it. Readout was also understood: shine a laser tuned to a transition that only one of the two qubit states can scatter, and the ion either glows brightly or stays dark. The weak point was the two-qubit gate. Ions in a string sit micrometres apart and repel each other electrically, but their internal states barely affect each other directly.",
        "Cirac and Zoller’s insight was to route the interaction through motion. The ions are charged and share a trap, so they vibrate together. A collective mode of vibration is common to the whole string. If a laser pulse can transfer a qubit’s state from one ion into that shared motion, and a second pulse on another ion can act differently depending on whether the motion is excited, then the motion carries information between ions. It acts like a data bus that any pair of ions can use.",
        "Their abstract states the key claims compactly: gates can act on any set of ions, the coupling runs through the collective quantised motion, decoherence is negligible on the relevant time scale, and readout can be very efficient. These were checkable statements about a real apparatus, which is why experimental groups started work almost at once.",
      ],
    },
    {
      heading: "The physics of an ion string as a register",
      paras: [
        "In the proposal each ion stores one qubit in two internal levels, which this profile calls g (ground) and e (excited). The ions sit in a line along the weak axis of a linear trap. Their mutual repulsion and the trap’s confining force give the string a set of normal modes of vibration, each behaving as a quantum harmonic oscillator with energy levels spaced by Planck’s constant times the mode frequency. A quantum of vibration is called a phonon.",
        "For the motional bus to work, the chosen mode must start in its ground state, with zero phonons. Otherwise there is no clean difference between “motion excited” and “motion not excited”, and the gate scrambles. This is why the scheme needs ions cooled not just to low temperature but to the quantum ground state of motion, typically by sideband cooling, a laser technique that removes one phonon per scattering cycle.",
        "The lasers then address transitions in which the internal state changes and the motion changes at the same time. Tuning the laser below the internal transition frequency by exactly one phonon’s worth of energy drives the red sideband: the ion can go from g to e only by taking one phonon out of the motion. Tuning above drives the blue sideband, which adds a phonon. Tuning exactly on resonance drives the carrier, which flips the internal state and leaves the motion alone. Carrier pulses provide single-qubit rotations; sideband pulses connect qubits to the bus.",
        "The worked example below shows why ground-state cooling is a demanding requirement, using a round illustrative trap frequency of 1 MHz. The figure is chosen for arithmetic, not quoted from a specific experiment.",
      ],
      worked: {
        title: "How cold is one phonon? Energy of a 1 MHz vibrational quantum",
        steps: [
          "The energy of one phonon is E = h f, where h = 6.626 × 10⁻³⁴ J s is Planck’s constant and f is the mode frequency.",
          "With f = 1 MHz = 10⁶ Hz, E = 6.626 × 10⁻³⁴ × 10⁶ = 6.626 × 10⁻²⁸ J.",
          "To compare with thermal energy, divide by Boltzmann’s constant k = 1.381 × 10⁻²³ J/K: E/k = 6.626 × 10⁻²⁸ / 1.381 × 10⁻²³ ≈ 4.8 × 10⁻⁵ K, or about 48 microkelvin.",
          "A thermal state at a temperature well above 48 µK would contain many phonons on average, so the motional bus would not start empty. The gate needs the mode in its ground state with high probability, which means cooling the motion to a small fraction of this scale.",
          "Ordinary Doppler laser cooling typically leaves ions near the millikelvin range, tens of times hotter than this, so an extra stage such as sideband cooling is needed. This is one of the reasons the 1995 scheme was demanding for the experiments of its day.",
          "A higher trap frequency raises the phonon energy in proportion, so tighter traps make ground-state cooling easier: at 10 MHz one phonon corresponds to about 480 µK.",
        ],
      },
    },
    {
      heading: "The Cirac–Zoller gate, pulse by pulse",
      paras: [
        "The gate itself uses three laser pulses, in the form usually taught from the 1995 paper. The target ion needs one extra internal level, an auxiliary state written here as a, which the laser can reach from g with a different polarisation or frequency. The motional mode starts with zero phonons.",
        "The trick in the middle step is a standard fact about two-level systems: if you drive a transition through a full circle of rotation, a 2π pulse, the state comes back to where it started but with its sign flipped. A sign flip on one part of a superposition is a physical change, because it alters how that part interferes with the rest. The scheme arranges for exactly one of the four two-qubit basis states to collect a net sign of −1. That is a controlled-Z gate, and putting single-qubit rotations on the target before and after turns it into a controlled-NOT.",
        "The worked example follows each of the four input states. Pulse amplitudes use the usual convention that a resonant π pulse on a red sideband takes |e, 0 phonons⟩ to −i |g, 1 phonon⟩ and back, and leaves states it cannot couple untouched. The arithmetic was checked with a small numerical simulation of the three pulses.",
        "Notice what the sequence achieves. The control ion’s state is copied into the motion and then copied back, so the control ends where it began. The target ion never directly sees the control ion. It only sees whether a phonon is present. Because the motional mode is shared by every ion in the string, the same three steps work for any chosen pair, which is the scalability argument of the paper: there is no need for wires between particular qubits.",
      ],
      worked: {
        title: "Tracking four basis states through the Cirac–Zoller sequence",
        steps: [
          "Label states as |control, target, phonons⟩. Start with phonons = 0. Pulse 1: red-sideband π pulse on the control ion. Pulse 2: red-sideband 2π pulse on the target ion, on the g ↔ a transition. Pulse 3: red-sideband π pulse on the control ion again.",
          "Input |g, g, 0⟩. Pulse 1: the control is in g and there is no phonon to remove, so nothing happens. Pulse 2: the target is in g but there is no phonon, so nothing happens. Pulse 3: nothing. Output +|g, g, 0⟩.",
          "Input |g, e, 0⟩. No pulse finds a phonon to use, and the target in e is not coupled by pulse 2. Output +|g, e, 0⟩.",
          "Input |e, g, 0⟩. Pulse 1 moves the control’s excitation into the motion: −i |g, g, 1⟩. Pulse 2 sees a target in g and one phonon, so the 2π rotation through a gives a factor −1: +i |g, g, 1⟩. Pulse 3 moves the phonon back into the control: +i × (−i) |e, g, 0⟩ = +|e, g, 0⟩.",
          "Input |e, e, 0⟩. Pulse 1 gives −i |g, e, 1⟩. Pulse 2 does nothing, because the target is in e and that level is not coupled to a. Pulse 3 gives (−i) × (−i) |e, e, 0⟩ = −|e, e, 0⟩.",
          "Result: the four signs are +1, +1, +1, −1. Only |e, e⟩ picks up a minus sign, so the sequence is a controlled-Z gate and the phonon number returns to 0 in every case.",
          "To get a controlled-NOT, apply a π/2 rotation (a Hadamard-like operation) to the target on the carrier before and after the sequence. This changes the target’s basis so that the sign flip becomes a bit flip, conditioned on the control being in e.",
        ],
      },
    },
    {
      heading: "From paper to laboratory, and the limits of the original scheme",
      paras: [
        "Experiment moved quickly. In 1995 Christopher Monroe, David Wineland and colleagues at NIST reported a controlled-NOT gate in Physical Review Letters. Their two qubits were not two ions: one qubit was an internal state of a single trapped atom and the other was its motion, after cooling the atom to the zero-point energy. This tested the key ingredient of the Cirac–Zoller scheme, a gate between an internal state and the motional bus, without yet needing two separately addressed ions. The Max Planck Institute’s 2009 announcement of the Franklin Medal describes the NIST work as the experimental demonstration that followed the proposal shortly afterwards.",
        "The full two-ion version took longer. In 2003 Ferdinand Schmidt-Kaler, Rainer Blatt and colleagues in Innsbruck published a realisation of the Cirac–Zoller controlled-NOT in Nature. They used two calcium-40 ions in a linear Paul trap, each addressed by a tightly focused laser beam, with qubits stored in long-lived electronic states. Their abstract stresses the need for careful control of optical phases and the use of composite pulse sequences borrowed from nuclear magnetic resonance.",
        "The original gate had clear limits, and later work moved around them. It needs the motional mode in its ground state, and any heating of the motion during the gate causes errors. It requires each ion to be addressed individually by a focused beam. Its speed is limited by the trap frequency, because pulses that are too short start to drive the carrier and other modes. As strings grow longer, the modes crowd together in frequency and become harder to isolate.",
        "Later schemes, such as the Mølmer–Sørensen gate, use the motion only virtually and tolerate some thermal excitation. Architectures that shuttle ions between trap zones keep individual strings short. These ideas changed the engineering, but they kept the central idea that came from Cirac and Zoller: charged qubits sharing a trap can be entangled through their common vibration.",
        "In the Max Planck Institute’s 2013 Wolf Prize announcement, ultracold trapped ions are described as the most advanced quantum computing devices built so far. That was the institute’s assessment at the time, and readers should check current comparisons between platforms rather than treat it as a permanent ranking.",
      ],
      table: {
        caption: "Trapped-ion milestones connected to the Cirac–Zoller proposal (dates from the journal and institute pages listed in Sources)",
        head: ["Year", "Work", "Who", "What it showed"],
        rows: [
          ["1994 (received) / 1995 (published)", "Proposal, Phys. Rev. Lett. 74, 4091", "Cirac and Zoller, Innsbruck", "A complete gate recipe for ions coupled by shared motion"],
          ["1995", "CNOT in one trapped atom, Phys. Rev. Lett. 75, 4714–4717", "Monroe, Meekhof, King, Itano, Wineland (NIST)", "Gate between an internal state and the motion of a ground-state-cooled atom"],
          ["2003", "Two-ion Cirac–Zoller CNOT, Nature 422, 408–411", "Schmidt-Kaler, Blatt and colleagues (Innsbruck)", "The original two-ion scheme with ⁴⁰Ca⁺ ions and individual addressing"],
          ["2010", "Benjamin Franklin Medal in Physics", "Cirac, Zoller, Wineland", "Recognition of the proposal and its experimental realisation"],
        ],
      },
    },
    {
      heading: "Quantum networks: moving a qubit from one atom to another",
      paras: [
        "A single trapped-ion processor holds a limited number of qubits. Linking many processors, or sending quantum states between distant users, needs a way to move a qubit onto a photon and back onto matter. In November 1996 Cirac, Zoller, H. Jeff Kimble and Hideo Mabuchi posted a proposal for exactly this. It appeared in Physical Review Letters 78, 3221–3224 on 21 April 1997.",
        "Their network has nodes, each containing an atom inside an optical cavity, a pair of mirrors that confines light so that a single atom and a single photon interact strongly. At the sending node a shaped laser pulse drives the atom so that its qubit state is converted into a photon leaking out of the cavity. The photon carries the superposition, not just a classical bit.",
        "The difficulty is the receiving end. A photon arriving at a cavity normally has a good chance of simply reflecting away. The authors showed that if the sending pulse is shaped so the outgoing photon’s wavepacket is symmetric in time, the receiving node can apply the time-reversed pulse and absorb the photon with, ideally, certainty. The physical picture is that the second node runs the first node’s emission backwards.",
        "This proposal gave a concrete template for what later became called a quantum internet: stationary qubits in matter for storage and processing, photons for transport, and a carefully engineered interface between them. It also exposed the main practical limit. Photons are lost in optical fibre. In the ideal model the transfer is deterministic, but a real channel loses photons with a probability that grows with distance. Fixing that problem was the motive for the quantum repeater.",
        "The scheme also tied Cirac’s theory to experimental cavity quantum electrodynamics, the study of single atoms and single photons trapped between mirrors, in which his co-author Kimble worked. The ion-trap and cavity proposals rely on the same toolbox: individual quantum systems prepared, controlled and measured one at a time with lasers.",
      ],
    },
    {
      heading: "Quantum repeaters: why distance kills direct transmission",
      paras: [
        "Classical signals in long fibres are boosted by amplifiers every hundred kilometres or so. Quantum signals cannot be copied, so an amplifier cannot simply read and resend a qubit. Every photon that a fibre absorbs is gone, along with its quantum state. In standard telecom fibre the loss is about 0.2 dB per kilometre, meaning the transmitted fraction falls by a factor of 10 every 50 km.",
        "The 1998 paper by Hans Briegel, Wolfgang Dür, Cirac and Zoller begins from exactly this point: for a noisy channel, the probability of an error grows exponentially with length. Their answer was to stop sending a qubit end to end. Instead, the line is split into short segments. Entangled pairs are created across each short segment, where loss is modest. Neighbouring pairs are then joined by entanglement swapping, a measurement at the shared middle node that leaves the two outer particles entangled with each other.",
        "Swapping alone would let errors pile up, because each imperfect pair adds noise to the joined pair. The paper’s key step is nesting entanglement purification into the process: at each level, several noisy pairs are consumed to produce fewer, cleaner ones, and only then are they swapped onwards. The authors show that this tolerates errors at the level of a few per cent, and in their analysis the procedure still works for error probabilities up to about 3%, at the cost of more purification resources. They state that the material resources needed per connection point grow only logarithmically with distance, while the total time grows polynomially rather than exponentially.",
        "The worked example compares direct transmission with a chain of short segments using the 0.2 dB/km figure. It deliberately ignores memory errors, purification and the time spent signalling, so it shows only the core scaling argument.",
      ],
      worked: {
        title: "Direct transmission versus a repeater chain over 1,000 km",
        steps: [
          "Loss of 0.2 dB/km means a transmission T = 10^(−0.2 × L / 10) = 10^(−0.02 L) for a length L in km.",
          "At L = 100 km: T = 10^(−2) = 0.01. At 500 km: T = 10^(−10). At 1,000 km: T = 10^(−20).",
          "Suppose a source sends 10⁹ single photons per second (1 GHz). The expected number arriving per second is 10⁹ × T: 10⁷ per second at 100 km, 0.1 per second at 500 km, and 10⁻¹¹ per second at 1,000 km.",
          "At 1,000 km that is one photon every 10¹¹ seconds. Dividing by about 3.16 × 10⁷ seconds per year gives roughly 3,170 years per delivered photon.",
          "Now split 1,000 km into 16 segments of 62.5 km. Each segment has T = 10^(−0.02 × 62.5) = 10^(−1.25) ≈ 0.056, so about 1 attempt in 18 succeeds.",
          "If each segment keeps retrying until it succeeds and stores its pair in a quantum memory, the slowest of 16 segments finishes after roughly (1 + 1/2 + … + 1/16) × 18 ≈ 3.38 × 17.8 ≈ 60 attempts on average.",
          "Swapping the 16 pairs together (ideally, with perfect memories) then gives one 1,000 km pair. The cost has dropped from about 10²⁰ attempts to tens of attempts per segment, which is the exponential-to-polynomial change the 1998 paper is about. Real memories decohere while they wait, which is why purification is needed.",
        ],
      },
      table: {
        caption: "Direct transmission through fibre with 0.2 dB/km loss and a 1 GHz photon source (own calculation; no memories or repeaters)",
        head: ["Distance", "Transmission T", "Photons arriving per second", "Average wait per photon"],
        rows: [
          ["50 km", "0.1", "10⁸", "10 ns"],
          ["100 km", "0.01", "10⁷", "100 ns"],
          ["200 km", "10⁻⁴", "10⁵", "10 µs"],
          ["500 km", "10⁻¹⁰", "0.1", "10 s"],
          ["1,000 km", "10⁻²⁰", "10⁻¹¹", "about 3,170 years"],
        ],
      },
    },
    {
      heading: "Inside the 1998 repeater analysis",
      paras: [
        "The repeater paper builds its chain in levels. Suppose the full distance is divided into N = L^n elementary segments. At the first level, L neighbouring pairs are connected into a pair spanning L segments, and that pair is purified using several parallel copies. At the next level, L of these longer pairs are connected and purified again, and so on, until after n levels one pair spans the whole line. The parameter M counts how many parallel copies are kept for purification at each step.",
        "The authors compared three ways of arranging the purification. Two (labelled A and B in their table) used earlier purification protocols in a way that needed many parallel pairs. The third (C) used an auxiliary pair at each node and repeated purification in time rather than in space. Protocol C needs very few particles per node, growing only like n + 1 with the number of levels, at the price of a longer total time.",
        "The table below reproduces the comparison given in the paper for error parameters of 0.995 (meaning gates and measurements that are 99.5 per cent reliable). Continental scale means 2⁷ = 128 segments; intercontinental scale means 2¹⁰ = 1,024 segments. If each segment were 10 km long, those would correspond to 1,280 km and 10,240 km. The paper estimates about 3 × 10⁻⁴ s to create each elementary pair over the photonic channel.",
        "Two features stand out. Protocol A needs over a billion parallel pairs at continental scale, which is hopeless. Protocol C needs 7 at continental scale and 10 at intercontinental scale, at the cost of times of a quarter of a second and about three seconds. That trade of time for memory is the reason the paper is usually cited as the origin of practical repeater architectures.",
        "What the paper did not provide is equally important. It assumed quantum memories that hold entanglement while other segments catch up, and local operations at the 99 per cent level. In 1998 no laboratory had either at telecom-compatible wavelengths. The long programme of building memories, efficient photon interfaces and heralded entanglement between distant nodes grew out of the gap between this analysis and the hardware of the time.",
      ],
      table: {
        caption: "Resources (parallel pairs per node) and time to create one distant entangled pair, from Table I of Briegel, Dür, Cirac and Zoller (1998), error parameters 0.995",
        head: ["Protocol", "Continental (128 segments): resources", "Continental: time", "Intercontinental (1,024 segments): resources", "Intercontinental: time"],
        rows: [
          ["A", "1.58 × 10⁹", "3.88 × 10⁻² s", "9.01 × 10¹²", "0.298 s"],
          ["B", "329", "1.34 × 10⁻² s", "4,118", "0.103 s"],
          ["C", "7", "0.241 s", "10", "3.275 s"],
        ],
      },
    },
    {
      heading: "Cold atoms in optical lattices as quantum simulators",
      paras: [
        "Richard Feynman had suggested that quantum systems might be best simulated by other, controllable quantum systems. In 1998 Dieter Jaksch, Christoph Bruder, Cirac, Crispin Gardiner and Zoller gave that idea one of its most influential concrete forms. Their paper, published in Physical Review Letters volume 81, showed that a dilute gas of ultracold bosonic atoms loaded into an optical lattice behaves according to the Bose–Hubbard model, a standard model of condensed matter physics.",
        "An optical lattice is made by crossing laser beams so that their interference creates a regular pattern of bright and dark spots. Atoms feel a force towards the bright or dark regions, so the pattern acts like an egg-box of potential wells. Two numbers then control the physics. One is the rate J at which atoms tunnel from one well to the next. The other is the energy U it costs to put two atoms in the same well, because they repel. Both can be tuned by changing the laser intensity: a deeper lattice suppresses tunnelling sharply while making on-site repulsion stronger.",
        "The paper’s main prediction concerned what happens as the ratio U/J grows. When tunnelling dominates, atoms spread over the whole lattice with a common phase, forming a superfluid. When repulsion dominates and the number of atoms per site is a whole number, each atom stays put and the gas becomes a Mott insulator, with an energy gap for adding excitations. This is a quantum phase transition, one that happens at zero temperature as a parameter is varied, and the lattice depth is the knob that drives it.",
        "The prediction was tested quickly. In January 2002 Markus Greiner, Olaf Mandel, Tilman Esslinger, Theodor Hänsch and Immanuel Bloch reported in Nature that a Bose–Einstein condensate in a three-dimensional optical lattice switched from a superfluid to a Mott insulator as the lattice was deepened. In the insulating state the atoms lost phase coherence and showed a gap in their excitation spectrum, and the team could switch reversibly between the two ground states.",
        "This was an early, clean example of analogue quantum simulation: a laboratory system built to obey a chosen Hamiltonian, so that measuring it answers a question that is hard to compute. The Max Planck Institute’s 2013 announcement noted that the related Cirac–Zoller proposals for simulating many-body models with atoms in optical lattices were being tested by several groups worldwide.",
        "The limits are worth stating. An analogue simulator is not a universal computer; it answers questions about the model it is built to mimic, and its results carry errors from imperfect control and finite temperature that are hard to bound. Much of Cirac’s later theory work asks how far such devices can be trusted and which problems they can solve that classical methods cannot.",
      ],
    },
    {
      heading: "Tensor networks: compressing entangled states",
      paras: [
        "The state of n qubits needs 2^n complex amplitudes in general. At 50 qubits that is about 10¹⁵ numbers, which is why brute-force state-vector simulation becomes impractical at around this size even on very large machines. Yet the ground states of many physical systems are not general states. In one dimension, with short-range interactions and an energy gap, entanglement between the two halves of a chain stays bounded as the chain grows. Such states can be written compactly.",
        "A matrix product state (MPS) does this by assigning a small tensor to each site. For each qubit the tensor holds two matrices, one for each basis value, of size D by D. The amplitude of any bit string is the product of the matrices chosen by its bits. The bond dimension D caps the entanglement across any cut: an MPS with bond dimension D can carry at most log₂ D bits of entanglement between the left and right parts. The density matrix renormalization group (DMRG), a long-established numerical method for one-dimensional chains, can be understood as an optimisation over matrix product states.",
        "In 2004 Frank Verstraete and Cirac posted a paper extending this idea to two and higher dimensions. In projected entangled-pair states (PEPS) each site of a square lattice carries a tensor with one physical index and four bond indices pointing to its neighbours. The name comes from a construction: imagine maximally entangled pairs placed on every link of the lattice, then apply a local map at each site that projects the pair halves onto the physical spin. The paper gave algorithms to compute correlation functions and simulate ground states, finite temperatures and time evolution of two-dimensional spin systems.",
        "PEPS are harder to work with than MPS. Contracting a two-dimensional network exactly is computationally hard in general, so practical algorithms use approximations whose errors must be controlled. They remain one of the main tools for frustrated magnets and lattice models where quantum Monte Carlo methods meet the sign problem.",
        "In 2021 Cirac, David Pérez-García, Norbert Schuch and Verstraete published a long review of the mathematics of MPS and PEPS in Reviews of Modern Physics. It treats the local tensors as carriers of the entanglement structure, explains how their symmetries reflect global properties such as topological order, and surveys rigorous results including the fundamental theorem for matrix product vectors, which says when two different sets of tensors describe the same state.",
      ],
      worked: {
        title: "Counting parameters: full state vector versus matrix product state",
        steps: [
          "A general state of n qubits has 2^n complex amplitudes. For n = 50, 2^50 = 1,125,899,906,842,624, about 1.1 × 10¹⁵.",
          "At 16 bytes per complex number (two 8-byte floating point numbers), storing that vector takes about 1.8 × 10¹⁶ bytes, roughly 18 petabytes.",
          "An MPS on n qubits with bond dimension D has n tensors of size 2 × D × D (slightly fewer at the two ends). That is about 2 n D² numbers.",
          "For n = 50 and D = 100: 2 × 50 × 100² = 1,000,000 numbers, or 16 megabytes. For D = 1,000: 100,000,000 numbers, or 1.6 gigabytes.",
          "The price is entanglement. With D = 100 the state can hold at most log₂ 100 ≈ 6.6 bits of entanglement across any cut; with D = 1,000, about 10 bits. A general 50-qubit state can hold up to 25 bits across the middle cut, which would need D = 2^25 ≈ 3.4 × 10⁷.",
          "For small systems MPS do not save anything: at n = 20, a full vector has 1,048,576 amplitudes, while an MPS with D = 1,000 would need 40,000,000 numbers. The compression pays off only when n is large and the entanglement is low.",
        ],
      },
      table: {
        caption: "Numbers stored: full state vector (2^n) versus a matrix product state (about 2nD²), own calculation",
        head: ["Qubits n", "Full vector 2^n", "MPS, D = 10", "MPS, D = 100", "MPS, D = 1,000"],
        rows: [
          ["20", "1,048,576", "4,000", "400,000", "40,000,000"],
          ["50", "1.13 × 10¹⁵", "10,000", "1,000,000", "100,000,000"],
          ["100", "1.27 × 10³⁰", "20,000", "2,000,000", "200,000,000"],
        ],
      },
    },
    {
      heading: "What the work did not show, and where the field stands in 2026",
      paras: [
        "None of Cirac’s proposals delivered a large quantum computer, and none claimed to. The 1995 paper showed that a few-ion register could in principle carry out any quantum algorithm with negligible decoherence on the relevant time scale. It did not solve the problem of controlling hundreds or thousands of ions, nor the problem of errors that accumulate over long computations; that requires quantum error correction and fault tolerance, which other researchers developed in parallel.",
        "The repeater paper set out a scaling argument and resource estimates, but it rested on memories and operations that were well beyond the hardware of 1998. The optical-lattice proposal produced a beautiful phase transition in 2002, yet turning cold-atom simulators into tools that answer open questions in materials physics, with errors that can be trusted, is still a central research problem. Tensor networks compress many physically relevant states, but they fail for highly entangled states such as those produced by deep random circuits, which is exactly why such circuits are used in quantum advantage experiments.",
        "Each line has continued. Trapped ions remain a major platform for quantum computers, with gates built on shared motion that descend from the 1995 idea. Quantum networks and repeaters are an active experimental field, and the nested purification and swapping structure of 1998 is still the reference point for analysing them. Cold-atom simulators have grown into large arrays of atoms in lattices and tweezers.",
        "At the Max Planck Institute of Quantum Optics in 2026, the theory group’s pages list Cirac as one of four group leaders in quantum many-body physics, alongside Mari Carmen Bañuls, Rahul Trivedi and Jad Halimeh. The research described there includes tensor network methods for ground, excited and thermal states, extensions of the tensor network ansatz to continuum systems, Gaussian states as tools for assessing near-term simulators, and lattice gauge theories, including how to map them onto quantum computers and simulators and what resources that requires.",
        "That list shows the arc of his career. It began with a recipe for building a quantum computer and has moved towards the question of what quantum computers and simulators can do that classical methods, including the tensor networks he helped create, cannot.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Trapped-ion quantum computer (with Peter Zoller)",
      year: "1995",
      description:
        "Proposed a quantum computer built from laser-cooled ions in a linear trap. Each ion stores a qubit in internal levels, and a shared vibrational mode, cooled to its ground state, acts as a bus that lets laser pulses entangle any chosen pair of ions. The paper argued that decoherence would be negligible during gates and that readout could be very efficient. It gave experimental groups a complete recipe, and gates of this kind were demonstrated at NIST in 1995 and in its two-ion form at Innsbruck in 2003.",
    },
    {
      title: "Cavity quantum networks (with Zoller, Kimble and Mabuchi)",
      year: "1997",
      description:
        "Showed how to transfer a qubit from an atom in one optical cavity to an atom in a distant cavity using a single photon. Shaping the emission pulse so the photon’s wavepacket is symmetric in time lets the receiving node run the process in reverse and absorb the photon with ideal certainty. The scheme set out the basic pattern of later quantum network designs: matter qubits for storage and processing, photons for transport.",
    },
    {
      title: "Quantum repeaters (with Briegel, Dür and Zoller)",
      year: "1998",
      description:
        "Introduced the nested scheme that combines entanglement swapping with entanglement purification across a chain of short segments. Instead of errors growing exponentially with distance, the time grows polynomially and the particles needed per node grow only logarithmically. The analysis tolerated errors at the level of a few per cent, up to about 3 per cent at higher resource cost, and gave explicit resource and time estimates for continental and intercontinental links.",
    },
    {
      title: "Bose–Hubbard physics in optical lattices (with Jaksch, Bruder, Gardiner and Zoller)",
      year: "1998",
      description:
        "Showed that ultracold bosonic atoms in an optical lattice realise the Bose–Hubbard model, with tunnelling and on-site repulsion set by laser intensity. The paper predicted a superfluid to Mott insulator transition driven by lattice depth. Greiner, Bloch and colleagues observed it in 2002, an early landmark for analogue quantum simulation in which a controllable quantum system is built to answer questions about a model of matter.",
    },
    {
      title: "Projected entangled-pair states (with Frank Verstraete)",
      year: "2004",
      description:
        "Extended matrix product states from one dimension to two and higher by placing a tensor with bond indices to each neighbour on every lattice site, built conceptually from entangled pairs on the links. The paper gave algorithms for correlation functions, ground states, thermal states and time evolution of two-dimensional spin systems. PEPS became one of the standard tensor network tools for strongly correlated lattice models.",
    },
    {
      title: "Mathematical theory of tensor network states",
      year: "2021",
      description:
        "With Pérez-García, Schuch and Verstraete, published a Reviews of Modern Physics review of MPS and PEPS that treats local tensors as carriers of entanglement structure. It explains how tensor symmetries encode global properties such as topological order, how tensor networks fit real-space renormalization, and surveys rigorous results including the fundamental theorem for matrix product vectors. It is a standard reference for the field’s mathematical foundations.",
    },
  ],
  honors: [
    { year: "1991", name: "National Prize for Young Researchers (Spain)" },
    { year: "2001", name: "Felix Kuschenitz Prize, Austrian Academy of Sciences" },
    { year: "2003", name: "Medal of the Spanish Royal Physical Society" },
    { year: "2005", name: "Quantum Electronics Prize, European Science Foundation" },
    { year: "2006", name: "Prince of Asturias Award for Technical and Scientific Research" },
    { year: "2006", name: "International Quantum Communication Award, shared with Peter Zoller" },
    { year: "2007", name: "Blas Cabrera National Prize" },
    { year: "2009", name: "BBVA Foundation Frontiers of Knowledge Award in Basic Sciences, shared with Peter Zoller (announced January 2009; listed under 2008 on the MPQ profile)" },
    { year: "2009", name: "Carl Zeiss Prize" },
    { year: "2010", name: "Benjamin Franklin Medal in Physics, with David Wineland and Peter Zoller" },
    { year: "2013", name: "Wolf Prize in Physics, shared with Peter Zoller" },
    { year: "2013", name: "Niels Bohr Medal" },
    { year: "2015", name: "Hamburg Prize for Theoretical Physics" },
    { year: "2018", name: "Max Planck Medal, German Physical Society" },
    { year: "2019", name: "Bell Prize in Physics" },
    { year: "2019", name: "Micius Quantum Prize" },
  ],
  publications: [
    {
      title: "Quantum Computations with Cold Trapped Ions (with P. Zoller)",
      year: "1995",
      venue: "Physical Review Letters 74, 4091",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091",
    },
    {
      title: "Quantum state transfer and entanglement distribution among distant nodes in a quantum network (with P. Zoller, H. J. Kimble, H. Mabuchi)",
      year: "1997",
      venue: "Physical Review Letters 78, 3221–3224",
      url: "https://arxiv.org/abs/quant-ph/9611017",
    },
    {
      title: "Quantum repeaters for communication (with H.-J. Briegel, W. Dür, P. Zoller)",
      year: "1998",
      venue: "arXiv:quant-ph/9803056",
      url: "https://arxiv.org/abs/quant-ph/9803056",
    },
    {
      title: "Cold bosonic atoms in optical lattices (with D. Jaksch, C. Bruder, C. W. Gardiner, P. Zoller)",
      year: "1998",
      venue: "Physical Review Letters 81 (arXiv:cond-mat/9805329)",
      url: "https://arxiv.org/abs/cond-mat/9805329",
    },
    {
      title: "Renormalization algorithms for Quantum-Many Body Systems in two and higher dimensions (with F. Verstraete)",
      year: "2004",
      venue: "arXiv:cond-mat/0407066",
      url: "https://arxiv.org/abs/cond-mat/0407066",
    },
    {
      title: "Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems (with D. Pérez-García, N. Schuch, F. Verstraete)",
      year: "2021",
      venue: "Reviews of Modern Physics (arXiv:2011.12127)",
      url: "https://arxiv.org/abs/2011.12127v2",
    },
  ],
  legacy: [
    "The 1995 paper turned quantum computing from a question about mathematics into an engineering programme. Before it, physicists could argue that no real system would ever hold quantum states long enough to compute. After it, the argument was about how fast ion-trap groups could reduce errors and add qubits. Trapped-ion processors today use gates built on shared motion, the idea at the core of the proposal.",
    "The repeater and network papers supplied the architecture that quantum communication researchers still use to reason about long distances: short entangled links, quantum memories, swapping and purification arranged in levels. Experimental work on memories, photon interfaces and heralded entanglement between nodes is, in large part, an effort to meet the assumptions those papers made.",
    "The optical-lattice proposal and its 2002 confirmation helped establish analogue quantum simulation as a field. Cold-atom experiments that study magnetism, transport and phase transitions trace a direct line to the idea that laser light can set the parameters of a lattice model.",
    "On the classical side, tensor networks changed how physicists think about many-body states. Matrix product states and PEPS give both a practical simulation method and a language in which entanglement, symmetry and phases of matter can be described precisely. They also act as a benchmark: a claimed quantum advantage has to beat the best tensor network simulation, not just brute force.",
    "Through the Theory Division in Garching, which he has led since 2001, Cirac has built a long-running centre for this mix of quantum information and many-body physics. The 2026 MPQ theory pages list him alongside other group leaders working on tensor networks, lattice gauge theories and the theory of quantum simulators.",
  ],
  misconceptions: [
    {
      myth: "Cirac and Zoller built the first trapped-ion quantum gate.",
      fact: "They are theorists and wrote the proposal. The first experimental controlled-NOT inspired by it was carried out at NIST by Monroe, Wineland and colleagues in 1995, using the internal and motional states of a single atom. The two-ion Cirac–Zoller gate was realised by Blatt’s group in Innsbruck, reported in 2003.",
    },
    {
      myth: "In the Cirac–Zoller gate the ions interact directly through their electronic states.",
      fact: "The ions’ internal states barely affect each other. The interaction goes through a shared mode of vibration: a laser pulse writes the control qubit into the motion, a second pulse on the target acts only if a phonon is present, and a third pulse returns the phonon to the control.",
    },
    {
      myth: "A quantum repeater is a quantum version of an amplifier that copies and boosts the signal.",
      fact: "Qubits cannot be copied, so a repeater does not amplify. It builds entanglement over short segments, joins segments by entanglement swapping and cleans up errors by purification. The final distant entangled pair can then be used to teleport a qubit or to generate a key.",
    },
    {
      myth: "Tensor networks can efficiently simulate any quantum computer.",
      fact: "Matrix product states and PEPS are efficient only when entanglement is limited. A state with large entanglement across a cut needs a bond dimension that grows exponentially with that entanglement, so deep, highly entangling circuits remain out of reach. That is why tensor networks are a benchmark for quantum advantage claims rather than a replacement for quantum hardware.",
    },
  ],
  faq: [
    {
      q: "What did the 1995 Cirac–Zoller paper actually propose?",
      a: "It proposed a quantum computer made of ions held in a line by a linear trap and manipulated by laser beams. Each ion stores a qubit in two internal energy levels. Because the ions are charged and share the trap, they vibrate together, and one collective mode of vibration can serve as a bus. Laser pulses tuned to sidebands move a qubit into the vibration and back, which makes an entangling gate between any two ions possible. The paper argued that decoherence would be negligible during these operations and that readout could be very efficient.",
    },
    {
      q: "Why did the scheme need the ions cooled to the ground state of motion?",
      a: "The gate works by asking whether one phonon is present in the shared vibrational mode. If the mode already holds a random number of thermal phonons, the laser pulses act differently from run to run and the logic fails. Cooling the mode to zero phonons gives a clean starting point: the only phonon present during the gate is the one written in by the control ion. For a 1 MHz trap a single phonon corresponds to only about 48 microkelvin, so this needs cooling methods beyond ordinary Doppler cooling.",
    },
    {
      q: "Who first demonstrated the gate experimentally?",
      a: "Two experiments matter. In 1995 Christopher Monroe, David Wineland and co-workers at NIST demonstrated a controlled-NOT gate in which one qubit was the internal state of a single trapped atom and the other its quantised motion, after cooling the atom to its zero-point energy. In 2003 Ferdinand Schmidt-Kaler, Rainer Blatt and colleagues in Innsbruck realised the original two-ion version with two calcium-40 ions in a linear Paul trap, each addressed by its own focused laser beam.",
    },
    {
      q: "What is a quantum repeater and what did the 1998 paper add?",
      a: "A quantum repeater lets entanglement be shared over long distances even though fibres lose photons exponentially with length. The 1998 paper by Briegel, Dür, Cirac and Zoller split the link into short segments, created entanglement on each, joined segments by entanglement swapping, and inserted purification at every level of joining to stop errors from accumulating. They showed that this nested approach tolerates errors of a few per cent, and that the resources per node grow only logarithmically with distance while the total time grows polynomially.",
    },
    {
      q: "How does a photon carry a qubit between two cavities without being lost at the receiver?",
      a: "In the 1997 network proposal, the sending atom is driven by a carefully shaped laser pulse so that the photon it releases has a wavepacket that is symmetric in time. The receiving node applies the time-reversed pulse, so absorbing the photon is the exact reverse of emitting it. In the ideal model this means no reflection and the qubit is transferred with certainty. In practice fibre loss and imperfect cavities still lose photons, which is the problem repeaters address.",
    },
    {
      q: "What is the Bose–Hubbard model and why did optical lattices matter?",
      a: "The Bose–Hubbard model describes bosons hopping between sites of a lattice with a hopping rate J and an energy cost U for two particles on one site. The 1998 paper with Jaksch and colleagues showed that ultracold atoms in a laser-made lattice obey this model, with J and U set by the laser intensity. Deepening the lattice drives a quantum phase transition from a superfluid to a Mott insulator. Its observation in 2002 by Greiner, Bloch and colleagues made optical lattices a leading platform for analogue quantum simulation.",
    },
    {
      q: "What is the difference between an MPS and a PEPS?",
      a: "Both write a many-body quantum state as a network of small tensors, one per site. In a matrix product state the sites form a chain, so each tensor has two bond indices, left and right, and amplitudes are products of matrices. A projected entangled-pair state places tensors on a two-dimensional or higher lattice, with one bond index per neighbour. MPS are easy to contract and very accurate for gapped one-dimensional systems. PEPS describe two-dimensional systems but are harder to contract exactly, so algorithms rely on controlled approximations.",
    },
    {
      q: "Why are tensor networks relevant to quantum computing if they run on classical computers?",
      a: "They do three jobs. They provide classical simulation methods for low-entanglement states, which helps design and check quantum experiments. They give a precise language for entanglement and phases of matter, used in quantum error correction and quantum simulation theory. And they set the bar for quantum advantage: a quantum device is only doing something classically hard if the best tensor network methods cannot reproduce its results with comparable accuracy and cost.",
    },
    {
      q: "What position does Cirac hold today?",
      a: "Since 2001 he has been a director of the Max Planck Institute of Quantum Optics in Garching, Germany, and head of its Theory Division. He has also been an honorary professor at the Technical University of Munich since 2002. The institute’s theory pages in 2026 list him as a group leader in quantum many-body physics, with research on tensor networks, Gaussian states, solvable models and lattice gauge theories, including their simulation on quantum hardware.",
    },
    {
      q: "Which major prizes has Cirac received?",
      a: "The Max Planck Institute lists, among others, the Prince of Asturias Award for Technical and Scientific Research (2006), the Benjamin Franklin Medal in Physics (2010, with David Wineland and Peter Zoller), the Wolf Prize in Physics (2013, shared with Zoller), the Niels Bohr Medal (2013), the Hamburg Prize for Theoretical Physics (2015), the Max Planck Medal of the German Physical Society (2018), and the Bell Prize and Micius Quantum Prize (2019). The 2006 Prince of Asturias Award made him its youngest recipient, according to the institute.",
    },
  ],
  related: [
    { label: "Trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "CNOT gate", href: "/dictionary/cnot-gate" },
    { label: "Sideband cooling", href: "/dictionary/sideband-cooling" },
    { label: "Mølmer–Sørensen gate", href: "/dictionary/molmer-sorensen-gate" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Hubbard model", href: "/dictionary/hubbard-model" },
    { label: "Matrix product state", href: "/dictionary/matrix-product-state" },
    { label: "Quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" },
    { label: "Trapped-ion lab", href: "/trapped-ion-lab" },
  ],
  relatedPeople: ["peter-zoller", "david-wineland", "richard-feynman", "serge-haroche", "anton-zeilinger"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Max Planck Institute of Quantum Optics: Prof. Dr. Ignacio Cirac",
      url: "https://www.mpq.mpg.de/ignacio-cirac",
      note: "Institute profile: birth date in 1965, degree (1988) and PhD (1991) at the Complutense, Castilla-La Mancha post 1991–1996, eighteen months in Colorado with Zoller, Innsbruck 1996–2001, MPQ director since 2001, TUM honorary professorship 2002, full prize list and academy memberships.",
    },
    {
      title: "MPQ news: Professor Ignacio Cirac receives 2013 Wolf Prize in Physics",
      url: "https://www.mpq.mpg.de/4867555/13_01_07",
      note: "Wolf Prize 2013 shared with Zoller and prize terms; birthplace Manresa; head of the Theory Division; youngest Prince of Asturias recipient; 1995 ion-gate and optical-lattice simulation proposals as described by the institute.",
    },
    {
      title: "MPQ press release (20 October 2009): Benjamin Franklin Medal 2010",
      url: "https://www.mpq.mpg.de/4868620/PR_09_10_20.pdf",
      note: "2010 Franklin Medal in Physics with Wineland and Zoller, ceremony in April 2010, the NIST demonstration following the proposal, BBVA award announced January 2009, and career summary.",
    },
    {
      title: "Princess of Asturias Foundation: 2006 laureate Juan Ignacio Cirac",
      url: "https://fpa.es/en/princess-of-asturias-awards/laureates/2006-juan-ignacio-cirac",
      note: "Award category and year, the jury’s phrase on his leadership in proposing and developing quantum computing, and his description as a Spanish physicist directing the MPQ.",
    },
    {
      title: "Physical Review Letters 74, 4091 (1995): Quantum Computations with Cold Trapped Ions",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091",
      note: "Journal abstract page: authors and Innsbruck affiliation, received 30 November 1994, published 15 May 1995, and the abstract’s claims on collective motion, decoherence and readout.",
    },
    {
      title: "arXiv:quant-ph/9611017: Quantum state transfer and entanglement distribution among distant nodes in a quantum network",
      url: "https://arxiv.org/abs/quant-ph/9611017",
      note: "Abstract page: authors, submission on 12 November 1996, DOI to Physical Review Letters 78, 3221, and the time-symmetric photon transfer scheme between cavities.",
    },
    {
      title: "Caltech Authors record: Quantum State Transfer and Entanglement Distribution among Distant Nodes in a Quantum Network",
      url: "https://authors.library.caltech.edu/records/p0cr2-d6f76",
      note: "Library record confirming the journal details for the network paper: Physical Review Letters 78, issue 16, pages 3221–3224, published 21 April 1997.",
    },
    {
      title: "arXiv:quant-ph/9803056: Quantum repeaters for communication",
      url: "https://arxiv.org/abs/quant-ph/9803056",
      note: "Abstract page and its linked full text: authors, submission in March 1998, nested purification, error tolerance on the per cent level (up to about 3%), logarithmic resources per node, and Table I resource and time figures.",
    },
    {
      title: "arXiv:cond-mat/9805329: Cold bosonic atoms in optical lattices",
      url: "https://arxiv.org/abs/cond-mat/9805329",
      note: "Abstract page: authors, May 1998 submission, DOI to Physical Review Letters 81, the Bose–Hubbard description and the superfluid to Mott insulator transition driven by lattice depth.",
    },
    {
      title: "Nature 415, 39–44 (2002): Quantum phase transition from a superfluid to a Mott insulator (RePEc record)",
      url: "https://ideas.repec.org/a/nat/nature/v415y2002i6867d10.1038_415039a.html",
      note: "Bibliographic record and abstract: authors Greiner, Mandel, Esslinger, Hänsch and Bloch, January 2002, three-dimensional lattice, energy gap in the Mott phase and reversible switching.",
    },
    {
      title: "NIST: Demonstration of a Fundamental Universal Quantum Logic Gate",
      url: "https://www.nist.gov/node/557661",
      note: "NIST publication record for Monroe, Meekhof, King, Itano and Wineland, Physical Review Letters 75, 4714–4717: a CNOT between internal and motional states of a single atom cooled to its zero-point energy.",
    },
    {
      title: "Nature 422, 408–411 (2003): Realization of the Cirac–Zoller controlled-NOT quantum gate (RePEc record)",
      url: "https://ideas.repec.org/a/nat/nature/v422y2003i6930d10.1038_nature01494.html",
      note: "Bibliographic record and abstract: Innsbruck authors led by Schmidt-Kaler and Blatt, two ⁴⁰Ca⁺ ions in a linear Paul trap, individual addressing and composite pulses adapted from NMR.",
    },
    {
      title: "arXiv:cond-mat/0407066: Renormalization algorithms for Quantum-Many Body Systems in two and higher dimensions",
      url: "https://arxiv.org/abs/cond-mat/0407066",
      note: "Abstract page: Verstraete and Cirac, submitted 2 July 2004, introducing projected entangled-pair states and algorithms for ground states, finite temperature and time evolution.",
    },
    {
      title: "arXiv:2011.12127: Matrix Product States and Projected Entangled Pair States: Concepts, Symmetries, and Theorems",
      url: "https://arxiv.org/abs/2011.12127v2",
      note: "Abstract page: authors Cirac, Pérez-García, Schuch and Verstraete, versions dated November 2020 and August 2021, DOI to Reviews of Modern Physics 93, and the topics of the review including the fundamental theorem.",
    },
    {
      title: "MPQ Theory: Quantum Many-Body Physics",
      url: "https://www.mpq-theory.de/41185/many-body-physics",
      note: "Current (2026) group page: Cirac listed with Bañuls, Trivedi and Halimeh as group leaders, with research on tensor networks, solvable models, Gaussian states and lattice gauge theories on quantum hardware.",
    },
  ],
};
