import type { Person } from "../people";

export const person: Person = {
  slug: "serge-haroche",
  name: "Serge Haroche",
  born: "1944",
  birthplace: "Casablanca, Morocco",
  nationality: "French",
  field: "Atomic physics and quantum optics (cavity quantum electrodynamics)",
  affiliations: [
    "École Normale Supérieure, Paris (Laboratoire Kastler Brossel)",
    "Collège de France (chair of quantum physics)",
    "Université Paris VI (Pierre et Marie Curie)",
    "CNRS",
    "Yale University (part-time professor, 1984–1993)",
  ],
  era: "experiments",
  shortBio:
    "French physicist who trapped microwave photons between superconducting mirrors and used single Rydberg atoms to count them without destroying them. Shared the 2012 Nobel Prize in Physics.",
  whyTheyMatter:
    "Most ways of detecting light destroy it: a photon hits a detector and is gone. Haroche and his Paris group turned this around. They stored microwave photons in a box of superconducting mirrors for over a tenth of a second and sent atoms through one at a time, each atom picking up a small, readable trace of the field without absorbing it. With this they watched single photons appear and vanish, saw a quantum state collapse in steps, filmed a Schrödinger-cat state of light losing its quantum character, and held a chosen photon number steady with feedback. These experiments turned textbook ideas about measurement and decoherence into data, and the same toolkit now underpins superconducting and bosonic qubits.",
  life: [
    { year: "1944", event: "Born on 11 September in Casablanca, Morocco." },
    { year: "1956", event: "His family moves to France after Moroccan independence; he later attends the Lycée Carnot and Lycée Louis-le-Grand in Paris." },
    { year: "1963", event: "Admitted to both the École Polytechnique and the École Normale Supérieure (ENS); he chooses ENS, where Alfred Kastler, Jean Brossel and Claude Cohen-Tannoudji teach him." },
    { year: "1967", event: "Starts doctoral research at ENS with Claude Cohen-Tannoudji on the “dressed atom” description of atoms in radiation fields." },
    { year: "1971", event: "Receives his doctorate from Université Paris VI (Pierre et Marie Curie) and the Aimé Cotton Prize of the French Physical Society." },
    { year: "1972–1973", event: "Postdoctoral fellow at Stanford University in Arthur Schawlow’s laboratory, working on quantum beats in atoms." },
    { year: "1973", event: "Returns to Paris with a CNRS research position and laboratory space at ENS." },
    { year: "1975", event: "Becomes professor at Université Paris VI, a post he holds until 2001." },
    { year: "1984–1993", event: "Spends one term a year as a part-time professor at Yale University." },
    { year: "1987", event: "His group, with Michel Brune as PhD student, reports evidence for a two-photon Rydberg-atom maser." },
    { year: "1994–2000", event: "Chairs the physics department of the École Normale Supérieure." },
    { year: "1996", event: "The group publishes the vacuum Rabi oscillation of single atoms in a cavity and the first measurement of a field “Schrödinger cat” decohering." },
    { year: "2001", event: "Takes up the chair of quantum physics at the Collège de France, after his election in 2000; inaugural lecture in December 2001." },
    { year: "2006", event: "The cavity photon lifetime reaches 130 ms; the birth and death of a single photon is recorded on 11 September. Publishes Exploring the Quantum with Jean-Michel Raimond." },
    { year: "2009", event: "Receives the CNRS Gold Medal and a European Research Council Advanced Grant." },
    { year: "2012", event: "Nobel Prize in Physics announced on 9 October, shared with David Wineland; from 1 September 2012 to September 2015 he serves as Administrator of the Collège de France." },
  ],
  story: [
    {
      heading: "From Casablanca to the École Normale Supérieure",
      paras: [
        "Serge Haroche was born in Casablanca on 11 September 1944. In his Nobel autobiography he describes a family of mixed Sephardic and Ashkenazi roots: his father trained in law in Rabat, and his mother, born in Odessa, studied French and German literature to become a teacher. After Morocco became independent, the family moved to France in 1956, and the young Haroche completed his schooling in Paris at the Lycée Carnot, followed by two years of preparatory classes at the Lycée Louis-le-Grand.",
        "In 1963 he passed the entrance competitions of both the École Polytechnique and the École Normale Supérieure. He picked ENS, a choice that shaped everything after it. The ENS physics laboratory was then the home of optical pumping, the technique of using polarised light to push atoms into chosen internal states and then reading those states with radio-frequency or optical probes. His teachers there included Alfred Kastler, Jean Brossel and Claude Cohen-Tannoudji. Kastler’s Nobel Prize for optical pumping was announced in the autumn of 1966, while Haroche was a student in the building, and he later recalled witnessing that moment.",
        "The ENS tradition mattered for his later work in a concrete way. Optical pumping taught a generation of French physicists to treat atoms as small, well-understood quantum systems whose states can be prepared, manipulated with fields and detected with high contrast. Haroche’s cavity experiments, decades later, used exactly that habit of mind: prepare an atom in a known state, let it interact with something, and read out the state again. The difference was that by the 1990s the “something” was a handful of microwave photons, and the atom was the measuring instrument rather than the object under study.",
        "He married Claudine Zeligson in 1965. The laboratory that grew from this ENS group is today the Laboratoire Kastler Brossel, named after two of his teachers and run jointly by ENS, Sorbonne University, the Collège de France and the CNRS.",
      ],
    },
    {
      heading: "The dressed atom, Stanford and quantum beats",
      paras: [
        "Haroche began his thesis in 1967 under Claude Cohen-Tannoudji. The topic was the “dressed atom”: instead of treating an atom and a radio-frequency field as two separate things, with the field as a classical push on the atom, one describes the atom together with the photons of the field as a single quantum system. The energy levels of that combined system are the dressed states. The approach is natural when the field is strong and near resonance, and it later became a standard language in quantum optics.",
        "For a future cavity physicist this was an ideal training. In a cavity experiment the atom and a single field mode exchange energy back and forth, and the clean way to think about this is precisely as a combined atom-plus-field system with its own ladder of energy levels. The theory Haroche learned for strong classical fields carries over to the opposite limit of a field with zero, one or a few photons.",
        "He received his doctorate in 1971 from Université Paris VI and, in the same year, the Aimé Cotton Prize. In September 1972 he went to Stanford as a postdoctoral fellow in the laboratory of Arthur Schawlow. There he worked with Jeffrey Paisner on quantum beats. In a quantum-beat experiment a short laser pulse puts an atom into a superposition of two closely spaced excited levels; the light the atom later emits is modulated at the frequency difference between the levels, so the spacing can be read without resolving the lines in a spectrometer. The work was presented at the first International Conference on Laser Spectroscopy in Vail, Colorado, in June 1973.",
        "Quantum beats are an early example of the theme that runs through his career: reading information from the phase of a superposition. Later, his cavity experiments read the photon number of a field from a phase shift imprinted on an atomic superposition. He returned to Paris in the autumn of 1973, at Jean Brossel’s invitation, with a CNRS research position and start-up resources at ENS, and in 1975 he became a professor at Université Paris VI.",
      ],
    },
    {
      heading: "From Rydberg masers to cavity quantum electrodynamics",
      paras: [
        "Back in Paris, Haroche’s group explored laser spectroscopy based on quantum beats and superradiance, the collective, accelerated emission of light by many atoms acting in step. A review of superradiance theory with Michel Gross appeared in Physics Reports in 1982. Through this work the group came to Rydberg atoms: atoms in which one electron has been lifted to a level with a very large principal quantum number. Such atoms are huge, their transitions between neighbouring levels fall in the microwave range, and they couple to microwave fields far more strongly than ordinary atoms.",
        "The group observed a pulsed Rydberg maser in 1979, needing only a few hundred atoms to pass threshold, and in 1983 published a result showing that a single atom’s spontaneous emission could be enhanced by placing it in a resonant cavity. The term “cavity quantum electrodynamics”, for the study of atoms whose interaction with light is changed by surrounding mirrors, was coined around 1980 by Daniel Kleppner, with whom Haroche wrote an overview of the field in Physics Today in 1989. In parallel, Herbert Walther’s group in Garching built a one-atom micromaser in 1985, and in 1987 Haroche’s team reported evidence for a two-photon Rydberg maser, the thesis subject of Michel Brune. In his Nobel lecture Haroche recalls that this maser first showed signs of working on the night of Bastille Day.",
        "From 1984 to 1993 he also taught one term each year at Yale, an arrangement started by Vernon Hughes. Experiments there on inhibited emission between mirrors (1986) added to the evidence that a cavity can switch spontaneous emission up or down.",
        "By the end of the 1980s the question changed. Instead of asking how a cavity modifies an atom, the group began to ask how an atom could measure the cavity. Haroche’s autobiography places the first ideas on non-destructive photon counting during a visit to Rio de Janeiro in 1989 (the same text names Luiz Davidovich and Nicim Zagury among his collaborators), and the Ramsey-interferometer scheme for counting photons was published in 1990. Proposals for making and watching Schrödinger-cat states of a cavity field followed from 1991, partly prompted by a Physics Today article on decoherence by Wojciech Zurek.",
      ],
    },
    {
      heading: "A long collaboration and the institutions behind it",
      paras: [
        "The cavity programme was never a one-person effort. Jean-Michel Raimond joined Haroche early and worked with him throughout, and Michel Brune, who started as a PhD student on the two-photon maser, became a permanent pillar of the experiment. The three signed the 2001 Reviews of Modern Physics colloquium that summarised a decade of results, and Haroche and Raimond wrote the 2006 Oxford University Press monograph Exploring the Quantum: Atoms, Cavities and Photons, which sets out the theory behind the experiments, including the Bayesian photon-counting method described below.",
        "The later experiments relied on a new generation of students and postdocs whose names appear on the key papers: Sébastien Gleyzes, Stefan Kuhr, Christine Guerlin, Julien Bernu, Samuel Deléglise, Clément Sayrin and Igor Dotsenko among them. The author list of the 2011 feedback experiment also includes Pierre Rouchon and Mazyar Mirrahimi, a sign that steering a quantum system in real time needed control engineering as much as atomic physics.",
        "Haroche’s formal roles grew alongside the science. He held his Paris VI professorship from 1975 to 2001, was a member of the Institut Universitaire de France from 1991 to 2000, and chaired the ENS physics department from 1994 to 2000. In 2000 he was elected to the Collège de France, where he held the chair of quantum physics and gave his inaugural lecture in December 2001; the lecture was published in 2004 as La physique quantique. In 2012, shortly before the Nobel announcement, he became Administrator of the Collège de France, the head of the institution, and served until September 2015, after which he became professor emeritus. His autobiography also notes that he declined an offer of a full professorship at Harvard in 1981.",
        "The research team he created continues. The Collège de France describes the Rydberg atoms team of the Laboratoire Kastler Brossel, formerly called the cavity quantum electrodynamics team, as founded by Haroche and now led by Michel Brune, with Sébastien Gleyzes, Igor Dotsenko and Clément Sayrin as permanent members.",
      ],
    },
    {
      heading: "The photon box: keeping light alive for a tenth of a second",
      paras: [
        "The central piece of apparatus is a cavity made of two facing mirrors. In the version described in the Nobel materials, the mirrors are copper polished to nanometre roughness and coated with superconducting niobium, 5 cm in diameter and 2.7 cm apart, cooled to about 0.8 K. A microwave field near 51 GHz is trapped between them. Each time it reflects, a tiny fraction of the energy can be lost through absorption, scattering or diffraction around the mirror edges, and the quality factor Q is 2π times the number of oscillations the field completes while its energy falls by a factor of e (about 2.7).",
        "Building this took years. Haroche’s Nobel lecture notes that earlier cavities with aluminium rings kept photons for between a few hundred microseconds and about a millisecond, that the cavity used for the 1996 cat experiment had a damping time of 160 µs, and that a lifetime of 130 ms was reached in 2006. The Nobel Committee’s scientific background gives the quality factor of the best cavity as 4 × 10¹⁰ and notes that a photon in it travels about 40,000 km, folded back and forth between the mirrors, before it disappears.",
        "Why does lifetime matter so much? Every experiment described below repeats a small, gentle measurement many times on the same field. If the field decays faster than atoms can probe it, there is nothing left to measure. A lifetime of 130 ms, compared with an atom-cavity interaction of roughly 20 µs, means thousands of atoms can in principle cross the cavity during one photon lifetime. That ratio is what makes repeated, non-destructive measurement possible.",
        "Temperature matters too. Even a cold cavity contains thermal photons, and these appear and vanish at random. At 0.8 K and 51 GHz the Nobel lecture reports that the cavity is empty about 95 per cent of the time and holds one thermal photon about 5 per cent of the time. Those stray photons are both a nuisance and, as the 2007 experiment showed, a gift: their random arrivals and departures are the quantum jumps the group first recorded.",
      ],
      worked: {
        title: "From the quality factor to the photon lifetime and distance travelled",
        steps: [
          "The energy damping time of a cavity mode is τ = Q / ω, where ω = 2πf is the angular frequency of the field.",
          "Take Q = 4 × 10¹⁰ (Nobel scientific background) and f = 51 GHz. Then ω = 2π × 5.1 × 10¹⁰ ≈ 3.20 × 10¹¹ per second.",
          "τ = 4 × 10¹⁰ / 3.20 × 10¹¹ ≈ 0.125 s, or about 125 ms. This agrees with the measured 130 ms to within the rounding of Q.",
          "Distance: light covers c × τ = 3.0 × 10⁸ m/s × 0.13 s ≈ 3.9 × 10⁷ m, about 39,000 km, which is the “around the Earth” figure quoted by the Nobel Committee.",
          "Bounces: with 2.7 cm between mirrors, 3.9 × 10⁷ m / 0.027 m ≈ 1.4 × 10⁹ single passes before the photon is typically lost.",
          "Compare the 1996 cavity: τ = 160 µs gives Q = ωτ ≈ 3.20 × 10¹¹ × 1.6 × 10⁻⁴ ≈ 5 × 10⁷, nearly a thousand times lower, and a travel distance of only about 48 km.",
          "Thermal photons: the mean number n = 1 / (e^(hf/kT) − 1). With hf/kT = (6.63 × 10⁻³⁴ × 5.1 × 10¹⁰) / (1.38 × 10⁻²³ × 0.8) ≈ 3.06, n ≈ 1 / (21.3 − 1) ≈ 0.049, matching the reported 5 per cent chance of finding one photon.",
        ],
      },
    },
    {
      heading: "Circular Rydberg atoms: giant, slow and sensitive probes",
      paras: [
        "The probes are rubidium atoms excited to “circular” Rydberg states, with principal quantum number 50 or 51 and the largest possible orbital angular momentum. In a circular state the outer electron moves on a near-circular orbit far from the core, so the atom behaves almost exactly like a hydrogen atom. The Nobel Committee gives the orbit radius as about 125 nm, roughly a thousand times larger than an ordinary atom, and Haroche’s lecture gives a lifetime of about 30 ms for these levels.",
        "Three properties make such atoms good field probes. First, the transition between n = 50 and n = 51 sits at 51 GHz, right where the cavity resonates. Second, the electric dipole of the transition is enormous because the orbit is enormous, so one photon has a large effect on the atom. Third, the circular state lives far longer than the time the atom spends crossing the cavity, so spontaneous decay rarely spoils a measurement. Low-angular-momentum Rydberg levels, by contrast, live only a few hundred microseconds, according to the current LKB group page.",
        "In the experiments, each atom is prepared in its circular state just before the cavity, its velocity is selected so that the interaction time is known, it crosses the field, and then a field-ionisation detector tells whether it ended in level 50 (called g) or 51 (called e). The atoms are sent one at a time, so the field interacts with a single quantum system at each step. Because the two levels differ by one photon’s worth of energy, an atom can either exchange a photon with the field (resonant coupling) or, if slightly detuned, merely have its transition frequency shifted by the field (dispersive coupling). The second option is the key to measuring without absorbing.",
      ],
      worked: {
        title: "How Rydberg atom size and transition frequency scale with n",
        steps: [
          "For a hydrogen-like atom the orbit radius grows as n² a₀, where a₀ = 0.0529 nm is the Bohr radius. Circular rubidium states are almost exactly hydrogen-like because the electron never comes near the core.",
          "At n = 50: radius ≈ 2,500 × 0.0529 nm ≈ 132 nm, close to the 125 nm quoted by the Nobel Committee.",
          "The energy of level n is −R/n², with the Rydberg frequency R ≈ 3.290 × 10¹⁵ Hz. The transition from n = 50 to n = 51 is R × (1/2500 − 1/2601) ≈ 3.290 × 10¹⁵ × 1.553 × 10⁻⁵ ≈ 51.1 GHz, exactly the cavity frequency.",
          "For large n this spacing is close to 2R/n³, so doubling n cuts the frequency by about eight. That is why n near 50 lands in the convenient 50 GHz microwave band.",
          "The transition dipole scales roughly as n² e a₀, so at n = 50 it is about 2,500 times larger than a typical ground-state optical dipole. A larger dipole means stronger coupling to a single photon.",
          "The table below lists these scaled values for a few n. They are textbook estimates, not measured numbers.",
        ],
      },
      table: {
        caption: "Hydrogen-like estimates for circular Rydberg states (derived from n² a₀ and the Rydberg formula)",
        head: ["n", "Orbit radius (nm)", "Frequency to n+1 (GHz)"],
        rows: [
          ["10", "5.3", "5,710"],
          ["30", "47.6", "232"],
          ["40", "84.7", "99.1"],
          ["50", "132", "51.1"],
          ["60", "191", "29.7"],
        ],
      },
    },
    {
      heading: "Strong coupling and the vacuum Rabi oscillation",
      paras: [
        "When an atom sits in a resonant cavity, it can emit a photon into the mode and then, if the photon is still there, absorb it again. If this exchange is faster than both the cavity loss and the atom’s spontaneous decay, the system is in the “strong coupling” regime, and energy sloshes back and forth between atom and field at the vacuum Rabi frequency. In 1996 Haroche’s group observed this with single circular Rydberg atoms entering an empty cavity. The Nobel lecture gives the vacuum Rabi frequency in that open cavity as Ω₀/2π = 50 kHz, and describes the result as the first clear signature of strong coupling in that setting. H. Jeff Kimble’s group pursued the optical counterpart in the same period.",
        "The same Physical Review Letters paper, received in November 1995 and published in 1996, also sent atoms into small coherent fields, the kind of field a classical microwave source produces. For a field holding exactly n photons, quantum theory predicts that the atom-field exchange oscillates at a frequency proportional to √(n+1). A coherent field is a mixture of different photon numbers, so the atom’s signal becomes a sum of oscillations at frequencies in the ratio 1 : √2 : √3 : 2 and so on. The group saw these discrete components, and the weight of each component gave the probability of each photon number in the field. A classical field of continuously variable strength would produce no such discrete set of frequencies, so the result is a direct demonstration that the cavity field is made of photons.",
        "This experiment also set up much that followed. The atom-field interaction time was varied with small electric-field (Stark) pulses that tuned the atom in and out of resonance, a technique that gave fine control over how long the atom and field interacted. Resonant interactions of this kind, timed to swap a single excitation or to entangle an atom with the field, were later used to entangle two atoms, to build a three-atom entangled state step by step (published in Science in 2000) and to operate a quantum phase gate (1999), all reviewed in the 2001 colloquium. The lecture points out that such Rydberg-atom operations take microseconds, whereas the superconducting circuits that later adopted the same physics run on nanosecond time scales.",
      ],
    },
    {
      heading: "Schrödinger’s cat in a cavity (1996)",
      paras: [
        "Schrödinger’s 1935 cat was meant as a reductio: if quantum superposition applied without limit, a cat could be both alive and dead. Real large objects are never seen in such states, and the modern explanation is decoherence. A superposition of two clearly different states quickly leaks information about “which state” into the environment, and once the environment holds that information the interference between the two branches is lost. The bigger the difference between the branches, the faster this happens. In 1991 this was mostly theory; Haroche’s group set out to measure it.",
        "The recipe, set out in a 1996 Physical Review A proposal by Luiz Davidovich and colleagues, used the dispersive interaction. A coherent field of a few photons is put into the cavity. An atom prepared in a superposition of e and g crosses it, slightly off resonance. The atom shifts the phase of the field in one direction if it is in e and in the other if it is in g. Because the atom is in both states at once, the field ends up in a superposition of two coherent states with different phases: a small cat. The atom plays the role of the microscopic system, and the field plays the role of the meter in a measurement whose needle points two ways at once.",
        "To see whether the superposition survived, the group sent a second atom through after an adjustable delay and looked at correlations between the two atoms’ detected states. If the two field components were still coherent, the second atom showed an interference effect; if the cavity had already leaked “which phase” information through photon loss, the correlation was reduced. The Physical Review Letters paper, published on 9 December 1996, reported the progressive loss of coherence as the delay increased, and that the decoherence was faster when the two field components were further apart. The cavity damping time in that experiment was 160 µs, so the effect played out over tens to hundreds of microseconds.",
        "In his Nobel lecture Haroche recalls receiving the first cat signals by fax while he was in Sydney. The 1996 result was the first time decoherence of a mesoscopic superposition had been followed in time. In the same year Wineland’s group at NIST made a related cat of a trapped ion’s motion, and Haroche’s autobiography sets the two groups’ 1996 results side by side.",
      ],
    },
    {
      heading: "Seeing a photon without destroying it",
      paras: [
        "An ordinary photodetector absorbs a photon to register it; the measurement destroys what it measures. A quantum non-demolition (QND) measurement instead leaves the measured quantity unchanged, so that repeating the measurement gives the same answer. Haroche’s scheme, published in 1990, makes the photon number a QND quantity by never letting the atom absorb it.",
        "The atom is used as a clock. Before entering the cavity it receives a microwave pulse that puts it into an equal superposition of e and g, so its internal state “ticks” at the 51 GHz transition frequency. Inside the cavity, the atom is slightly detuned from the field, so it cannot absorb a photon, but each photon present shifts the atom’s transition frequency a little and makes the clock run slightly fast or slow. After the cavity, a second pulse and the final detection compare the atom’s accumulated phase with a reference: this is a Ramsey interferometer. The phase shift per photon can be tuned by choosing the detuning. Haroche’s lecture notes that a shift of about 180 degrees per photon is the optimal setting for telling zero from one photon: then an atom ends in g if the cavity is empty and in e if it holds one photon.",
        "A precursor in 1999 showed a single photon detected and still present afterwards; it could tell zero from one photon but could not repeat the measurement or count higher numbers. With the 130 ms cavity of 2006 everything changed. In the experiment reported in Nature in 2007, a stream of atoms monitored the thermal field of the cold cavity. For long stretches every atom said “empty”; then, suddenly, the atoms switched and hundreds in a row said “one photon”; then they switched back. Each switch was a quantum jump: the birth of a thermal photon from the warm mirrors or its death by absorption. The Nature abstract says photons were held for up to half a second, and Haroche’s lecture dates the first such recording to 11 September 2006.",
        "Quantum jumps had been seen in single trapped ions in 1986, through the fluorescence of the ion. Here the jumping object was the light itself, watched without being absorbed. The paper also pointed out what the method made possible next: the same measurement applied to fields of tens of photons, near the border between quantum and classical behaviour.",
      ],
      table: {
        caption: "Key numbers of the Paris photon-box experiments, as given in the Nobel Committee materials and Haroche’s Nobel lecture",
        head: ["Quantity", "Value", "Notes"],
        rows: [
          ["Mirror separation", "2.7 cm", "Niobium on polished copper"],
          ["Mirror diameter", "5 cm", "Spherical mirrors"],
          ["Cavity temperature", "0.8 K", "About 5% chance of one thermal photon"],
          ["Field frequency", "about 51 GHz", "Matches n = 50 to 51 transition"],
          ["Quality factor", "4 × 10¹⁰", "Best cavity, Nobel background"],
          ["Photon damping time", "130 ms (2006)", "160 µs in the 1996 cat experiment"],
          ["Atom-cavity interaction", "about 20 µs", "Per atom crossing"],
          ["Vacuum Rabi frequency", "50 kHz", "1996 open cavity"],
          ["Circular level lifetime", "about 30 ms", "n = 50 or 51, rubidium"],
        ],
      },
    },
    {
      heading: "Counting photons and watching a state collapse step by step",
      paras: [
        "Telling zero from one photon is a yes-or-no question. Counting a field with several photons needs more. If the phase shift per photon is set smaller, for instance so that each extra photon turns the atom’s clock by a fixed fraction of a full turn, then different photon numbers correspond to different final directions of the atomic clock. One atom gives only one bit, “e” or “g”, which cannot pin down a number between zero and seven. But many atoms, each read with a chosen reference phase, gradually narrow the possibilities.",
        "The group treated this as Bayesian inference. Start with no knowledge: every photon number in the range is equally likely. After each atom, multiply the probability of each candidate number by the probability that this number would have produced the observed atomic result, and renormalise. Numbers that disagree with the data fade; the survivor emerges. Haroche’s lecture shows the distribution starting flat over 0 to 7 photons and narrowing atom by atom until it settles on one integer, with examples ending on five and seven photons.",
        "The experiment, published in Nature in 2007 by Guerlin and colleagues, did more than count. It showed what happens to the field itself while it is being measured. A coherent field begins with a spread of photon numbers. As the atoms report, the field’s photon-number distribution genuinely narrows, and correlations between successive measurement runs confirm that the spread has been removed, not merely hidden. Each run ends on a different integer, at random, with the frequencies matching the initial distribution. The lecture shows a coherent field with a mean of 3.4 photons reconstructed from 3,000 such measurement sequences.",
        "This is the collapse postulate of quantum mechanics seen in slow motion: not an instant jump, but a progressive sharpening driven by accumulating information. Once the number is fixed, it then decays in single-photon steps through cavity loss, and the lecture notes that a state with n photons survives on average for Tc/n, so higher Fock states die faster.",
      ],
      worked: {
        title: "Bayesian photon counting with four candidate numbers (idealised illustration)",
        steps: [
          "Assume, for illustration, a field with 0, 1, 2 or 3 photons and a phase shift of 90 degrees per photon. With reference phase φ, the chance that an atom is detected in e is P(e|n) = [1 + cos(n × 90° − φ)] / 2. These settings are chosen to keep the arithmetic simple; they are not the experiment’s exact parameters.",
          "Start flat: P(0) = P(1) = P(2) = P(3) = 0.25.",
          "Atom 1, φ = 0, result e. Likelihoods for n = 0, 1, 2, 3 are 1, 0.5, 0, 0.5. Multiply and renormalise: 0.50, 0.25, 0, 0.25. Two photons is already ruled out.",
          "Atom 2, φ = 90°, result e. Likelihoods are 0.5, 1, 0.5, 0. New distribution: 0.50, 0.50, 0, 0.",
          "Atom 3, φ = 0, result g. Now P(g|n) = 1 − P(e|n) gives 0, 0.5, 1, 0.5. Only n = 1 survives: the distribution is 0, 1, 0, 0. With perfect detection three atoms suffice.",
          "Now let each detection be wrong 10 per cent of the time. The same three results give 0.45, 0.25, 0.05, 0.25 after atom 1, then 0.45, 0.45, 0.05, 0.05, then 0.13, 0.66, 0.13, 0.07. A fourth atom (φ = 90°, result e) lifts n = 1 to 0.81.",
          "Lesson: imperfect detectors do not stop the method, but they make it gradual. Real runs therefore use many atoms, and the photon number emerges as the probability of one integer climbs towards certainty, which is exactly the progressive collapse the 2007 paper reported.",
        ],
      },
    },
    {
      heading: "Snapshots of decoherence: the 2008 Wigner-function movies",
      paras: [
        "Counting photons gives the diagonal of the field’s density matrix: how likely each photon number is. It says nothing about coherence between different photon numbers, which is where superposition and interference live. To capture the whole quantum state the group combined QND probing with small calibrated displacements of the field, injected from a classical source before the measurement. Repeating this for many displacements, and fitting all the data with a maximum-likelihood method, gives the full state, which can be drawn as a Wigner function: a map over the two quadratures of the field that behaves like a probability distribution for classical states but can dip below zero for non-classical ones.",
        "The Nature paper by Deléglise and colleagues, published in 2008, showed reconstructions of a coherent state, of Fock states with a definite photon number, and of cat states. The coherent state appears as a single smooth Gaussian hill. A Fock state shows rings with negative regions. The cat state shows two hills, one for each phase component, with a band of oscillating positive and negative fringes between them. Those fringes are the quantum signature: a mere mixture of the two components would show the hills without fringes.",
        "The striking part was the movie. Haroche’s lecture describes a cat with about 3.5 photons on average, whose two components differed in phase by about 135 degrees, reconstructed at successive times after preparation, with snapshots at 1.3 ms, 4.3 ms and 16 ms. As time passes, cavity damping removes photons, each loss partly revealing which component the field was in, and the fringes fade while the two hills remain. That is decoherence drawn as a picture.",
        "The lecture also stresses the scaling law: the decoherence rate grows with the cat’s size, measured as the squared distance between its components in phase space, which for a fixed phase difference is proportional to the mean photon number. This is the quantitative reason no one sees a cat made of 10²³ photons.",
      ],
      worked: {
        title: "Estimating the decoherence time of a cavity cat",
        steps: [
          "For a field damped at zero temperature, the coherence between two coherent-state components α₁ and α₂ falls roughly as exp(−D² t / 2Tc) at early times, where D² = |α₁ − α₂|² and Tc is the energy damping time. The decoherence time is therefore about T_D = 2Tc / D².",
          "For two components with equal mean photon number n̄ and phase difference θ, D² = 4 n̄ sin²(θ/2).",
          "Opposite phases (θ = 180°) give D² = 4n̄ and T_D = Tc / (2n̄). With Tc = 130 ms and n̄ = 3.5, T_D ≈ 130 / 7 ≈ 19 ms.",
          "With θ = 135°, sin(67.5°) ≈ 0.924, so D² = 4 × 3.5 × 0.854 ≈ 12.0 and T_D ≈ 260 / 12.0 ≈ 22 ms.",
          "Scaling: a 35-photon cat would decohere in about 2 ms, a 3,500-photon cat in about 20 µs. Each tenfold increase in size buys a tenfold faster loss of coherence.",
          "Caveats: this model ignores thermal photons, which speed decoherence, and assumes Tc = 130 ms; the damping time of the cavity used in a particular run may differ. The estimate shows the scale and the 1/n̄ law, not a reproduction of a published figure.",
        ],
      },
    },
    {
      heading: "Quantum feedback: holding a photon number steady",
      paras: [
        "Once the group could watch a field’s photon number evolve in real time, the next step was to act on it. In classical engineering, feedback means measuring a system and correcting it, like a thermostat. In quantum mechanics the measurement itself changes the state, so a controller must take into account both the information gained and the disturbance caused. The 2011 Nature paper by Sayrin and colleagues, whose twelve authors included Pierre Rouchon and Mazyar Mirrahimi alongside the cavity team, did this for the cavity field.",
        "The loop worked as follows. Atoms crossed the cavity and made weak QND measurements of the photon number, each atom only slightly sharpening knowledge of the field. A real-time computer updated its estimate of the full field state after each detection, using the same Bayesian logic as in counting experiments plus a model of cavity loss. Based on that estimate, it chose the amplitude and phase of a small classical microwave pulse to inject into the cavity before the next atoms arrived, pushing the field towards a target Fock state. When a photon was lost through damping, a quantum jump the controller could detect from the following atoms, it injected a correction to restore the target number.",
        "The result was a field prepared on demand in a chosen photon-number state and held there against decay. Haroche’s lecture describes a follow-up published in Physical Review Letters in 2012 in which atoms themselves served as the actuators, emitting or absorbing single photons to correct jumps and keeping the field locked on four photons, with small fluctuations around the target.",
        "Feedback of this kind is a direct ancestor of what quantum error correction does in today’s processors: measure carefully chosen quantities, update a classical model, and apply corrections without destroying the encoded information. The cavity experiments showed that such a loop could run in real time on a single quantum system, with the measurement back-action built into the controller.",
      ],
    },
    {
      heading: "The 2012 Nobel Prize and the parallel with David Wineland",
      paras: [
        "On 9 October 2012 the Royal Swedish Academy of Sciences announced that Haroche and David Wineland would share the Nobel Prize in Physics “for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems”. The prize of SEK 8 million was divided equally. The press release framed the two approaches as mirror images: Wineland traps charged atoms and uses light to measure and control them, while Haroche traps light and sends atoms through to measure and control it.",
        "The two men were born in the same year and their groups pursued related goals for decades. Both made cat states in 1996, Wineland with the motion of a trapped ion and Haroche with a cavity field, and both used single atoms as the working parts of their measurements. Wineland’s line of work led to optical clocks with a precision better than one part in 10¹⁷ and to trapped-ion quantum logic, while Haroche’s led to non-destructive photon measurement and the study of decoherence. The Nobel Committee’s popular article noted that both methods could contribute to quantum computers and to more precise clocks.",
        "Haroche was 68 at the time of the award and had already received a long list of honours, from the Aimé Cotton Prize in 1971 to the CNRS Gold Medal in 2009 and the Herbert Walther Prize in 2010. The Collège de France had appointed him its Administrator on 1 September 2012, so he took up the running of the institution and the Nobel Prize within weeks of each other.",
      ],
      table: {
        caption: "Haroche and Wineland at the time of the 2012 award, from the Nobel press release and scientific background",
        head: ["", "Serge Haroche", "David Wineland"],
        rows: [
          ["Born", "1944, Casablanca, Morocco", "1944, Milwaukee, USA"],
          ["PhD", "1971, Université Pierre et Marie Curie", "1970, Harvard University"],
          ["Affiliation", "Collège de France and ENS, Paris", "NIST and University of Colorado, Boulder"],
          ["What is trapped", "Microwave photons in a cavity", "Ions in electromagnetic traps"],
          ["What probes it", "Rydberg atoms sent through", "Laser light"],
          ["1996 cat state", "Cavity field (PRL 77, 4887)", "Ion motion (Science 272, 1131)"],
          ["Prize share", "One half", "One half"],
        ],
      },
    },
    {
      heading: "Limits of the work and where the field went",
      paras: [
        "The cavity experiments were demonstrations of principle, not a route to a quantum computer. Atoms arrive one at a time, at random times within a beam, and each interaction lasts microseconds. The fields studied held a few photons, and cats of a few photons are still far from macroscopic. Every result was statistical: the 1996 cat signal, the photon-number distributions and the later Wigner reconstructions were all built up from many repeated runs. Haroche himself, in his Nobel lecture, described a general-purpose quantum computer as still a distant goal, and he emphasised the exploration of measurement and decoherence rather than computing claims.",
        "What carried forward was the physics and the method. In superconducting circuits, a Josephson-junction qubit plays the role of the Rydberg atom and a microwave resonator plays the role of the cavity. The governing model is the same Jaynes-Cummings interaction, and the lecture notes that circuit experiments have produced Fock and cat states similar to those of the Paris group, with operations on nanosecond rather than microsecond time scales. Dispersive readout of a superconducting qubit through a resonator, widely used in today’s processors, is the cavity QED dispersive shift turned around.",
        "Cat states became a resource. In 2016 a Yale team whose authors included Robert Schoelkopf, Michel Devoret and Mazyar Mirrahimi encoded a logical qubit in cat states of a superconducting resonator and ran real-time error correction. They reported an encoded lifetime of 320 µs, about 20 times that of the transmon in the device, more than twice that of an uncorrected cat encoding and about 10 per cent longer than the best passive encoding in the resonator (its 0 and 1 photon states), which they described as reaching break-even. Companies building cat and other bosonic qubits today rely on the same picture of how photon loss damages a cat that Haroche’s group first measured.",
        "The Paris team itself moved on. The Laboratoire Kastler Brossel’s Rydberg atoms group now uses circular Rydberg atoms trapped in optical tweezers and hollow light beams, with strontium and rubidium setups, aiming at quantum simulation of interacting spins; in May 2026 it published a non-destructive optical readout of circular Rydberg atoms in Physical Review X. A third setup, now in Toulouse, inhibits spontaneous emission to stretch circular-state lifetimes into the minute range, according to the group’s page.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Ultra-high-Q superconducting photon box",
      year: "1990s–2006",
      description:
        "With his ENS team he refined a microwave cavity of niobium-coated copper mirrors 2.7 cm apart, cooled to 0.8 K. Its photon damping time rose from about 160 µs in the 1996 cat experiment to 130 ms in 2006, a quality factor of about 4 × 10¹⁰. That long storage time is what allowed thousands of atoms to probe the same field one after another, and it underpinned every later result of the group.",
    },
    {
      title: "Vacuum Rabi oscillation and field quantization",
      year: "1996",
      description:
        "Single circular Rydberg atoms sent into an empty cavity exchanged energy with the vacuum field at 50 kHz, clear evidence of strong atom-field coupling in an open cavity. In small coherent fields the signal split into components at frequencies in the ratio of square roots of successive integers, a direct demonstration that the stored microwave field is made of discrete photons, with the weights giving the photon-number distribution.",
    },
    {
      title: "Measuring decoherence of a Schrödinger-cat field",
      year: "1996",
      description:
        "Using one atom to put a few-photon field into a superposition of two phases and a second atom to test whether that superposition survived, the group watched the coherence fade over time. They showed that more widely separated components lose coherence faster, the first time-resolved study of decoherence in a mesoscopic superposition, published in Physical Review Letters 77, 4887.",
    },
    {
      title: "Quantum jumps of light and non-demolition photon counting",
      year: "2007",
      description:
        "Atoms acting as clocks in a Ramsey interferometer read the presence of a photon through a phase shift instead of absorbing it. With this the group recorded single thermal photons appearing and disappearing in the cavity, with hundreds of atoms in a row seeing the same photon, and then counted fields of several photons while watching the state collapse progressively onto one integer.",
    },
    {
      title: "Full state reconstruction and decoherence movies",
      year: "2008",
      description:
        "By combining non-destructive probing with calibrated field displacements, the team reconstructed Wigner functions of coherent states, Fock states and cat states. A sequence of snapshots of a cat of about 3.5 photons showed its interference fringes fading over milliseconds while the two classical components stayed, a direct picture of the quantum-to-classical transition.",
    },
    {
      title: "Real-time quantum feedback on a light field",
      year: "2011–2012",
      description:
        "With co-authors including Pierre Rouchon and Mazyar Mirrahimi, the group closed a feedback loop around the cavity: weak measurements by atoms updated a real-time estimate of the field, and a controller injected microwave corrections to prepare and hold a chosen photon number, counteracting quantum jumps. A 2012 version used atoms as actuators and locked the field on four photons, an early model for error-correcting control.",
    },
  ],
  honors: [
    { year: "1971", name: "Aimé Cotton Prize, Société Française de Physique" },
    { year: "1983", name: "Jean Ricard Prize, French Physical Society" },
    { year: "1988", name: "Einstein Prize for Laser Science" },
    { year: "1992", name: "Humboldt Prize" },
    { year: "1993", name: "Michelson Medal, Franklin Institute" },
    { year: "2001", name: "Tomassoni Prize, La Sapienza University, Rome" },
    { year: "2002", name: "Quantum Electronics and Optics Prize, European Physical Society" },
    { year: "2007", name: "Charles Hard Townes Award, Optical Society of America" },
    { year: "2009", name: "CNRS Gold Medal" },
    { year: "2010", name: "Herbert Walther Prize" },
    { year: "2012", name: "Nobel Prize in Physics (shared with David J. Wineland)" },
  ],
  publications: [
    {
      title: "Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement",
      year: "1996",
      venue: "Physical Review Letters 77, 4887",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.4887",
    },
    {
      title: "Quantum jumps of light recording the birth and death of a photon in a cavity",
      year: "2007",
      venue: "Nature 446, 297",
      url: "https://arxiv.org/abs/quant-ph/0612031",
    },
    {
      title: "Progressive field-state collapse and quantum non-demolition photon counting",
      year: "2007",
      venue: "Nature 448, 889",
      url: "https://arxiv.org/abs/0707.3880",
    },
    {
      title: "Reconstruction of non-classical cavity field states with snapshots of their decoherence",
      year: "2008",
      venue: "Nature 455, 510",
      url: "https://web3.arxiv.org/abs/0809.1064",
    },
    {
      title: "Real-time quantum feedback prepares and stabilizes photon number states",
      year: "2011",
      venue: "Nature 477, 73",
      url: "https://arxiv.org/abs/1107.4027",
    },
  ],
  legacy: [
    "Haroche’s group made quantum measurement an experimental subject. Before the cavity experiments, the collapse postulate, quantum non-demolition measurement and decoherence were mostly discussed with idealised thought experiments. Afterwards, students could look at records of single photons jumping, plots of a probability distribution narrowing atom by atom, and Wigner-function snapshots of a cat state losing its fringes.",
    "The methods travelled. Dispersive readout, in which a qubit shifts the frequency of a resonator or a resonator shifts the frequency of a qubit, is the cavity QED idea at the heart of how superconducting processors read their qubits. Superconducting circuit groups have reproduced Fock states, cat states and Wigner tomography in their resonators, and the Nobel lecture explicitly draws this line from Rydberg atoms to circuits.",
    "Cat states and the physics of their decay now matter for engineering. Bosonic codes, including the cat codes used in the 2016 Yale break-even experiment and pursued by companies building cat qubits, rely on the same understanding of how photon loss turns a superposition into a mixture at a rate set by the cat’s size.",
    "The real-time feedback work, combining Bayesian state estimation with a fast controller, anticipated the classical control stacks that now run quantum error correction. And the team Haroche founded continues as the LKB Rydberg atoms group, now using circular Rydberg atoms for quantum simulation, so the long-lived circular states he put to work in the 1990s remain an active research tool.",
  ],
  misconceptions: [
    {
      myth: "Haroche built a quantum computer.",
      fact: "He did not, and he did not claim to. His experiments demonstrated quantum gates, entanglement of a few atoms and quantum feedback, but their purpose was to study measurement and decoherence. In his Nobel lecture he called a general-purpose quantum computer a distant goal.",
    },
    {
      myth: "The atoms in his experiments absorb the photons they detect.",
      fact: "In the counting experiments the atoms are deliberately detuned from the cavity so that they cannot absorb a photon. Each photon only shifts the phase of the atom’s internal superposition, which a Ramsey interferometer reads. That is why the same photon can be seen by hundreds of atoms in a row.",
    },
    {
      myth: "The Paris group trapped visible light.",
      fact: "The trapped field is microwave radiation near 51 GHz, with a wavelength of a few millimetres, stored between superconducting niobium mirrors 2.7 cm apart. Microwaves were chosen because circular Rydberg atoms have transitions at these frequencies and superconducting mirrors can store them for over a tenth of a second.",
    },
    {
      myth: "Decoherence means the photons are destroyed.",
      fact: "Decoherence is the loss of the phase relation between parts of a superposition. In the cat experiments the field kept most of its photons while its interference fringes vanished; the loss of a few photons into the environment was enough to reveal which component the field was in.",
    },
  ],
  faq: [
    {
      q: "What did Serge Haroche win the Nobel Prize for?",
      a: "He shared the 2012 Nobel Prize in Physics with David Wineland. The official motivation was “for ground-breaking experimental methods that enable measuring and manipulation of individual quantum systems”. In Haroche’s case those methods were trapping microwave photons in a superconducting cavity and using single Rydberg atoms, sent through one at a time, to measure and control the field without destroying it. Each laureate received half of the SEK 8 million prize.",
    },
    {
      q: "What is cavity quantum electrodynamics?",
      a: "Cavity quantum electrodynamics, or cavity QED, studies atoms whose interaction with light is changed by placing them between mirrors. A good cavity confines a field mode so tightly that a single atom and a single photon interact strongly, exchanging energy many times before either is lost. The name dates from around 1980 and is credited by Haroche to Daniel Kleppner. Haroche’s group made the microwave version of cavity QED one of the cleanest test beds for quantum mechanics.",
    },
    {
      q: "Why did he use Rydberg atoms?",
      a: "Circular Rydberg atoms with principal quantum number around 50 are about 125 nm across, have transitions near 51 GHz that match the cavity, and couple very strongly to a single microwave photon because of their huge dipole. They also live about 30 ms in these states, far longer than the 20 µs or so they spend in the cavity, and they can be detected state by state with high efficiency using field ionisation.",
    },
    {
      q: "How can you detect a photon without destroying it?",
      a: "The atom is tuned slightly away from the cavity frequency so it cannot absorb the photon. Instead the photon shifts the atom’s transition frequency, which changes the phase of a superposition prepared before the atom enters. A Ramsey interferometer converts that phase into a measurable difference between the atom ending in one level or the other. The photon remains in the cavity, so the next atom can measure it again and confirm the result.",
    },
    {
      q: "What is a quantum jump of light?",
      a: "It is the sudden appearance or disappearance of a photon in the cavity. In the 2007 experiment the cavity at 0.8 K was usually empty but occasionally gained a thermal photon from its surroundings and later lost it. A long run of atoms reporting “empty” would abruptly switch to a long run reporting “one photon” and later switch back. Each switch marks a jump, recorded without disturbing the photon’s presence.",
    },
    {
      q: "What was the Schrödinger cat experiment of 1996?",
      a: "One atom crossing the cavity put a coherent field of a few photons into a superposition of two different phases, like a meter pointing in two directions at once. A second atom, sent after an adjustable delay, tested whether the two components still interfered. The interference faded with time and faded faster when the components were further apart, the first time-resolved observation of decoherence in such a superposition. It was published in Physical Review Letters in December 1996.",
    },
    {
      q: "Who were his main collaborators?",
      a: "Jean-Michel Raimond and Michel Brune were his long-term partners at ENS and co-authored most of the key papers, including the 2001 Reviews of Modern Physics colloquium. Raimond also co-wrote the 2006 book Exploring the Quantum with him. Later experiments involved Sébastien Gleyzes, Stefan Kuhr, Christine Guerlin, Samuel Deléglise, Clément Sayrin and Igor Dotsenko, and the 2011 feedback paper also lists Pierre Rouchon and Mazyar Mirrahimi.",
    },
    {
      q: "How is his work connected to quantum computing?",
      a: "Directly, his group demonstrated entanglement of atoms, a quantum phase gate and real-time feedback, the basic ingredients of quantum information processing. Indirectly, superconducting quantum processors use the same atom-and-cavity physics, with an artificial atom in place of a Rydberg atom and a circuit resonator in place of the mirror cavity. Dispersive readout and cat-state encodings in today’s devices descend from ideas his group tested first.",
    },
    {
      q: "How long could his cavity store a photon?",
      a: "By 2006 the photon damping time reached 130 ms, with a quality factor of about 4 × 10¹⁰. In that time light bounces between the mirrors more than a billion times and travels about 40,000 km. Individual photons in the 2007 recordings sometimes survived for up to about half a second, as expected for a random exponential decay. Earlier cavities, including the one used in 1996, held photons for only around 160 µs.",
    },
    {
      q: "What positions did Serge Haroche hold?",
      a: "After a CNRS research post from 1973, he was a professor at Université Paris VI from 1975 to 2001 and taught part-time at Yale from 1984 to 1993. He chaired the ENS physics department from 1994 to 2000. Elected to the Collège de France in 2000, he held its chair of quantum physics from 2001 and served as Administrator of the Collège de France from September 2012 to September 2015, later becoming professor emeritus.",
    },
  ],
  related: [
    { label: "Quantum non-demolition measurement", href: "/dictionary/quantum-non-demolition-measurement" },
    { label: "Rydberg state", href: "/dictionary/rydberg-state" },
    { label: "Fock state", href: "/dictionary/fock-state" },
    { label: "Coherent state", href: "/dictionary/coherent-state" },
    { label: "Decoherence", href: "/dictionary/decoherence" },
    { label: "Ramsey interferometry", href: "/dictionary/ramsey-interferometry" },
    { label: "Cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dispersive readout", href: "/dictionary/dispersive-readout" },
    { label: "Schrödinger’s cat and measurement", href: "/learn/schrodingers-cat-and-measurement" },
    { label: "Bosonic codes", href: "/dictionary/bosonic-code" },
  ],
  relatedPeople: ["david-wineland", "michel-devoret", "alain-aspect", "john-martinis"],
  reviewed: "December 2026",
  sources: [
    {
      title: "The Nobel Prize in Physics 2012: Serge Haroche, facts",
      url: "https://www.nobelprize.org/prizes/physics/2012/haroche/facts/",
      note: "Nobel facts page: birth date and place (11 September 1944, Casablanca), affiliation at the award, prize motivation and one-half share.",
    },
    {
      title: "Serge Haroche, biographical (Nobel autobiography)",
      url: "https://www.nobelprize.org/prizes/physics/2012/haroche/biographical/",
      note: "Family move to France in 1956, schooling, ENS entry in 1963, thesis from 1967, Stanford 1972–1973, CNRS 1973, Paris VI 1975–2001, Yale 1984–1993, ENS department chair, Collège de France election and administrator term, Rio 1989 and Zurek influence.",
    },
    {
      title: "Press release: The Nobel Prize in Physics 2012",
      url: "https://nobelprize.org/prizes/physics/2012/press-release",
      note: "Announcement date of 9 October 2012, both laureates’ affiliations, birth years and PhDs, the mirror-image description of the two methods and the SEK 8 million prize.",
    },
    {
      title: "Popular information: The Nobel Prize in Physics 2012",
      url: "https://nobelprize.org/prizes/physics/2012/popular-information",
      note: "Mirrors about 3 cm apart, photon lifetime over a tenth of a second, 40,000 km travel, Rydberg radius of 125 nm, and the cat-state and photon-counting overview.",
    },
    {
      title: "Scientific background on the Nobel Prize in Physics 2012 (PDF)",
      url: "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2012.pdf",
      note: "Cavity parameters (2.7 cm, 0.8 K, Q of 4 × 10¹⁰, about 130 ms), circular states n = 50 and 51 at 51 GHz, reference list with journal volumes, and Wineland comparison figures.",
    },
    {
      title: "Serge Haroche, Nobel lecture: Controlling photons in a box and exploring the quantum to classical boundary (PDF)",
      url: "https://www.nobelprize.org/uploads/2018/06/haroche-lecture.pdf",
      note: "Mirror diameter and spacing, 160 µs damping in 1996 versus 130 ms in 2006, 50 kHz vacuum Rabi frequency, 30 ms circular-state lifetime, 95/5 per cent thermal statistics, 3.5-photon cat snapshots at 1.3, 4.3 and 16 ms, feedback and historical dates including 1979, 1983, 1987 and 11 September 2006.",
    },
    {
      title: "Collège de France: Serge Haroche, quantum physics chair, biography",
      url: "https://college-de-france.fr/en/chair/serge-haroche-quantum-physics-statutory-chair/biography",
      note: "Chair of quantum physics, appointment as Administrator on 1 September 2012, dated list of prizes from 1971 to 2012, academy memberships, books and selected dated publications.",
    },
    {
      title: "Collège de France: Laboratoire Kastler Brossel",
      url: "https://college-de-france.fr/en/research/laboratoire-kastler-brossel",
      note: "LKB as a joint unit of ENS, Sorbonne University, Collège de France and CNRS; the Rydberg atoms team, formerly the cavity QED team, created by Haroche and now led by Michel Brune.",
    },
    {
      title: "Laboratoire Kastler Brossel: Rydberg atoms group",
      url: "https://www.lkb.fr/rydbergatoms/",
      note: "Current research on circular Rydberg atoms for quantum simulation, rubidium and strontium setups, the Toulouse lifetime-extension setup, circular versus low-angular-momentum lifetimes and the May 2026 Physical Review X paper.",
    },
    {
      title: "arXiv: Quantum jumps of light recording the birth and death of a photon in a cavity",
      url: "https://arxiv.org/abs/quant-ph/0612031",
      note: "Author list, December 2006 submission, abstract on hundreds of atoms seeing the same photon and storage in the second range; DOI to Nature 446, 297.",
    },
    {
      title: "Physical Review Letters: Observing the Progressive Decoherence of the “Meter” in a Quantum Measurement",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.77.4887",
      note: "Abstract of the 1996 cat experiment: Rydberg atoms, a few-photon coherent field in a high-Q cavity, superposition with classically distinct phases turning into a mixture.",
    },
    {
      title: "arXiv: Progressive field-state collapse and quantum non-demolition photon counting",
      url: "https://arxiv.org/abs/0707.3880",
      note: "Authors, July 2007 submission, journal reference Nature 448, 889, and the abstract on photon number converging to an integer as atoms cross the cavity.",
    },
    {
      title: "arXiv: Reconstruction of non-classical cavity field states with snapshots of their decoherence",
      url: "https://web3.arxiv.org/abs/0809.1064",
      note: "September 2008 submission; abstract on reconstructing coherent, Fock and cat states as density matrices and Wigner functions and filming their decoherence.",
    },
    {
      title: "arXiv: Real-time quantum feedback prepares and stabilizes photon number states",
      url: "https://arxiv.org/abs/1107.4027",
      note: "Author list including Rouchon and Mirrahimi, journal reference Nature 477, 73–77 (2011), and abstract on weak measurements and injected classical fields to stabilise Fock states.",
    },
    {
      title: "arXiv: Demonstrating Quantum Error Correction that Extends the Lifetime of Quantum Information (Ofek et al.)",
      url: "https://www.arxiv.org/abs/1602.04768",
      note: "Used for later work: cat-state logical qubit in a superconducting resonator with an encoded lifetime of 320 µs, about 20 times the transmon, over twice an uncorrected encoding and 10 per cent beyond the 0 and 1 Fock-state encoding.",
    },
  ],
};
