import type { Person } from "../people";

export const person: Person = {
  slug: "alain-aspect",
  name: "Alain Aspect",
  born: "1947",
  birthplace: "Agen, France",
  nationality:
    "Not stated in the sources we opened. The Nobel Foundation gives his birthplace as Agen, France, and every post listed in those sources, apart from an adjunct role in Hong Kong, is at a French institution",
  field: "Experimental quantum optics and atom optics: tests of Bell’s inequalities, single-photon physics, laser cooling and ultracold atoms",
  affiliations: [
    "Institut d’Optique Graduate School, Université Paris-Saclay (Augustin Fresnel Chair; Laboratoire Charles Fabry)",
    "École Polytechnique, Palaiseau (professor)",
    "CNRS (research professor since 1992, now emeritus)",
    "École Normale Supérieure de Cachan (maître assistant from 1974)",
    "Collège de France, with Claude Cohen-Tannoudji’s laser-cooling group (1980s)",
    "City University of Hong Kong, Institute of Advanced Studies (senior fellow and adjunct professor)",
  ],
  era: "experiments",
  shortBio:
    "Orsay experimentalist whose 1981–1982 photon experiments, one with settings switched in flight, made the violation of Bell’s inequalities hard to dispute.",
  whyTheyMatter:
    "Between 1981 and 1982 Aspect and two small teams at the Institut d’Optique in Orsay ran three tests of Bell’s inequalities with photon pairs from laser-excited calcium atoms. The second gave a CHSH value of 2.697 ± 0.015 against a local limit of 2; the third changed each analyser’s setting every 10 nanoseconds or so while the photons were in flight, which Bell had called the decisive test. The results matched quantum mechanics and turned entanglement from a philosophical worry into a measured property of nature. That is why the 2022 Nobel Prize in Physics, which he shared with John Clauser and Anton Zeilinger, also credits the laureates with pioneering quantum information science. He later turned to single photons, laser cooling below the recoil limit and ultracold atoms, and co-founded Pasqal, a company that says it builds neutral-atom quantum processors.",
  life: [
    { year: "1947", event: "Born on 15 June in Agen, in south-western France." },
    { year: "1965", event: "Enters the École Normale Supérieure, class of 1965 at the ENSET, according to the CNRS." },
    { year: "1971–1974", event: "Teaches as a volunteer in Cameroon during civil service, after a master’s project on classical optics and holography." },
    { year: "1974", event: "Returns to France, takes a permanent maître assistant post at ENS Cachan and, at the Institut d’Optique, is handed Bell’s 1964 paper by Christian Imbert." },
    { year: "1975", event: "Visits John Bell at CERN and publishes his proposal for a Bell test with rapidly switched polarisers in Physics Letters A." },
    { year: "1976", event: "Sets out the full proposal in Physical Review D, volume 14." },
    { year: "1981", event: "With Philippe Grangier and Gérard Roger, reports the first Orsay Bell test in Physical Review Letters (issue of 17 August), with source–polariser distances up to 6.5 m." },
    { year: "1982", event: "Two-channel experiment (12 July issue) gives S = 2.697 ± 0.015; time-varying analyser experiment with Jean Dalibard and Roger appears on 20 December." },
    { year: "1983", event: "Defends his doctorat d’état at Université Paris-Sud (Orsay) on 1 February; John Bell sits on the committee." },
    { year: "1984", event: "Senior lecturer at École Polytechnique; the CNRS dates the start of his laser-cooling work with Claude Cohen-Tannoudji to this period." },
    { year: "1986", event: "With Grangier and Roger, shows that single photons on a beam splitter are detected on one side only, yet interfere with over 98% visibility." },
    { year: "1988", event: "Lead author of the first demonstration of laser cooling by velocity-selective coherent population trapping, below the one-photon recoil limit." },
    { year: "1992", event: "Appointed CNRS senior scientist at the Laboratoire Charles Fabry, Institut d’Optique, where he founds an atom optics group." },
    { year: "2008", event: "His group reports direct observation of Anderson localisation of a Bose–Einstein condensate in laser-speckle disorder." },
    { year: "2015", event: "Writes the Physics Viewpoint “Closing the Door on Einstein and Bohr’s Quantum Debate” on that year’s loophole-free Bell tests." },
    { year: "2022", event: "Shares the Nobel Prize in Physics with John Clauser and Anton Zeilinger, announced on 4 October." },
  ],
  story: [
    {
      heading: "Agen, ENS Cachan and three years in Cameroon",
      paras: [
        "The Nobel Foundation records Alain Aspect’s birth on 15 June 1947 in Agen, a town in south-western France. The CNRS describes him as a graduate of the École Normale Supérieure, class of 1965 at the ENSET, and the Lindau CV names his school as ENS de Cachan, now ENS Paris-Saclay. Optica’s biography adds that his undergraduate studies were at ENS Cachan and the Université d’Orsay, and that he took his master’s degree at Orsay.",
        "His first research, according to the interview he gave William Phillips and Jean Dalibard in the summer of 2022, was a master’s project in classical optics and holography. Olival Freire’s historical study of his experiments says that holography was also the subject of his first French doctorate, the doctorat de troisième cycle.",
        "Then came a detour. The CV on the Lindau Nobel Laureate Meetings site lists him as a volunteer teacher in Cameroon from 1971 to 1974, and Optica names the École Normale Supérieure in Yaoundé among his posts. In the interview he calls this “a few years of civil service” and dates his return to 1974.",
        "On his return he took a permanent maître assistant post at ENS Cachan. He stresses in the interview that a permanent teaching job let him choose his research freely. The subject he was about to pick was widely treated as a dead end.",
      ],
    },
    {
      heading: "A box of papers and a visit to CERN",
      paras: [
        "In 1974, at the Institut d’Optique in Orsay, Christian Imbert gave Aspect a box of papers. The interview lists its contents: John Bell’s 1964 paper, the 1935 paper by Einstein, Podolsky and Rosen, and the theses of Stuart Freedman and Holt, both on earlier photon tests. His reaction, in his own words, was “C’était un coup de foudre”, love at first sight.",
        "What caught him was Bell’s last paragraph. Bell had pointed out that in every proposed experiment the polariser settings were fixed in advance, so a slow, ordinary signal could in principle carry information about them from one side to the other before the measurement. The real test, Bell suggested, would change the settings while the particles were in flight. Freire notes that Bohm and Aharonov had raised the same idea in 1957. Nobody had done it.",
        "In 1975 Aspect made an appointment with Bell at CERN. Bell’s first question, as Aspect recalls it, was “Do you have a permanent position, young man?” Bell explained that many physicists would regard such work as crackpot, and a young researcher without tenure could be hurt by it. Then he added: “But if anyway you persist, then I think that it is really THE experiment to do.” When Aspect said he wanted to keep his switching idea secret until it worked, Bell told him that basic research has no secrets and that he should publish.",
        "He did. Freire cites a short proposal in Physics Letters A in 1975, volume 54A, pages 117–118, and a longer one in Physical Review D in 1976, volume 14, pages 1944–1951. The interview credits Bernard d’Espagnat with advice on the second paper.",
        "Aspect says that in 1975–76 his seminars on the subject drew about ten people, and that announcing a definite experiment, together with the interest of Claude Cohen-Tannoudji, made physicists in France take it seriously. At his thesis defence in 1983 the lecture hall was overcrowded.",
      ],
    },
    {
      heading: "What Bell’s inequality says",
      paras: [
        "The question Aspect set out to test goes back to Einstein, Podolsky and Rosen in 1935. Take two particles prepared together and sent apart. If measuring one lets you predict the other’s result with certainty, without touching it, then, the EPR argument runs, the second particle must have carried that answer all along. Quantum mechanics says nothing about such pre-set answers, so on this view it is incomplete. Adding them gives a local hidden-variable theory, or local realism.",
        "Bell showed that local hidden variables put a numerical ceiling on correlations between the two sides, which quantum mechanics predicts can be broken.",
        "The version used in all three Orsay experiments is the CHSH inequality, named after Clauser, Horne, Shimony and Holt. Alice and Bob each choose between two analyser settings, a or a′ and b or b′, and record +1 or −1. From many pairs they estimate four correlations E, each between −1 and +1, and form S = E(a, b) − E(a, b′) + E(a′, b) + E(a′, b′).",
        "The local limit follows from simple algebra. In any single run a local model has already fixed Alice’s two possible answers x and x′ and Bob’s two possible answers y and y′. The combination xy − xy′ + x′y + x′y′ can be grouped as x(y − y′) + x′(y + y′). Since y and y′ are each ±1, one bracket is 0 and the other is ±2, so each run contributes exactly +2 or −2. An average of numbers that are all +2 or −2 cannot exceed 2 in size, so |S| ≤ 2.",
        "For photons whose polarisations are entangled, the quantum correlation between linear polarisers at angles α and β is E = cos 2(α − β). Choosing the angles in the worked example gives S = 2√2, about 2.83. The 1982 papers list these angles: three pairs of settings 22.5° apart and one pair 67.5° apart.",
      ],
      worked: {
        title: "CHSH value for the angles used at Orsay",
        steps: [
          "Settings: Alice a = 0°, a′ = 45°; Bob b = 22.5°, b′ = 67.5°.",
          "Angle differences: a to b is 22.5°, a to b′ is 67.5°, a′ to b is 22.5°, a′ to b′ is 22.5°.",
          "Correlations, E = cos 2(α − β): E(a, b) = cos 45° = 0.7071; E(a, b′) = cos 135° = −0.7071; E(a′, b) = cos 45° = 0.7071; E(a′, b′) = cos 45° = 0.7071.",
          "S = 0.7071 − (−0.7071) + 0.7071 + 0.7071 = 2.828, which is 2√2.",
          "The local limit is 2, so ideal quantum mechanics exceeds it by 0.828, a factor of 1.414.",
          "Real polarisers, detectors and finite collection angles reduce the predicted S. For the 1982 two-channel apparatus the authors calculated S = 2.70 ± 0.05, so the margin over 2 shrinks from 0.828 to about 0.70.",
        ],
      },
    },
    {
      heading: "Building the source: two lasers and a calcium cascade",
      paras: [
        "Aspect needed pairs of entangled photons, plenty of them, from a source small enough to feed long, narrow beams. The interview recounts advice from the 1976 workshop in Erice, where Ed Fry, who had run one of the earlier tests, told him: “Alain, if you can use a laser, use a laser.” Bernard Cagnac’s group in Paris had shown that two-photon transitions could be driven with lasers, and Cagnac encouraged the approach.",
        "The result was a source of calcium atoms excited by two laser beams. The 1981 paper names a single-mode krypton-ion laser at 406.7 nm and a tunable single-mode dye laser, each delivering about 40 mW. Together they lift a calcium atom by two-photon absorption into an excited level with zero angular momentum. The atom then falls back in two steps, through an intermediate level that lives for about 5 ns, emitting a green photon at 551.3 nm and a violet one at 422.7 nm. Because the first and last levels both have zero angular momentum, the two photons leave with linked polarisations: their joint state is entangled.",
        "The Nobel Foundation’s popular account singles this out: Aspect found a new way of exciting the atoms so that they emitted entangled pairs at a much higher rate. Rate was the practical bottleneck. The 1981 paper reports about 150 true coincidences per second with the polarisers removed, against roughly 90 accidental ones from unrelated photons, measurable in runs of 100 seconds.",
        "Three people built and ran the experiments with him. Freire describes Philippe Grangier as an undergraduate student on the first two experiments and Jean Dalibard as a young École Normale Supérieure student on the third, while Gérard Roger, a research engineer, worked on all three.",
      ],
    },
    {
      heading: "1981: the first Orsay test",
      paras: [
        "The first experiment, “Experimental Tests of Realistic Local Theories via Bell’s Theorem”, by Aspect, Grangier and Roger, was received by Physical Review Letters on 30 March 1981 and published in the issue of 17 August. Freire describes it as a repetition of earlier tests of the Clauser, Holt and Fry type, using two tunable lasers to excite the source.",
        "Each photon passed a single-channel polariser, which transmits one polarisation and discards the other, before reaching a detector. Because the discarded photons are lost, a single-channel test cannot measure the CHSH correlations directly. It measures coincidence rates with the polarisers at various angles, and also with one or both polarisers removed, and combines them in what the paper calls a generalised Bell inequality. In the normalisation the paper uses, local theories require the combination S to lie between −1 and 0.",
        "The paper reports S = 0.126 ± 0.014 for this test, against a quantum prediction of 0.118 ± 0.005. That is 0.126 / 0.014 = 9 standard deviations above the local limit of zero. A second inequality, in the form Freedman had used, was violated by more than 13 standard deviations. In the 2022 interview Aspect remembers the first result as a violation by about 5 standard deviations, a figure that “may disappear”; the published paper gives the larger numbers.",
        "The abstract also reports a distance test. The authors moved the polarisers until each was up to 6.5 m from the source, about four coherence lengths of 1.5 m each (Freire’s figure; 5 ns times the speed of light), and saw no change in the correlations. The test asks whether the correlations weaken as the photons travel farther before being analysed. They did not, at least out to that distance.",
        "Settings were still fixed and the single-channel method indirect; the next two experiments tackled these weaknesses one at a time.",
      ],
    },
    {
      heading: "1982: two-channel polarisers and a direct EPR–Bohm test",
      paras: [
        "The second paper, received on 30 December 1981 and published on 12 July 1982, had the ambitious title “Experimental Realization of Einstein-Podolsky-Rosen-Bohm Gedankenexperiment: A New Violation of Bell’s Inequalities”. The change was in the analysers. Instead of single-channel polarisers, each side used a polarising cube made of two prisms with dielectric thin films, which transmits one polarisation and reflects the other into a second detector.",
        "With two output channels on each side, every detected photon yields a result of +1 or −1 for the chosen setting. That is exactly the measurement in the textbook EPR–Bohm thought experiment, and it lets the four CHSH correlations be computed directly from the counts, with no auxiliary runs with polarisers removed. The Nobel account notes that more photons were counted this way.",
        "The paper gives transmission for the wanted polarisation of 0.950 at 551 nm and 0.930 at 422 nm, with leakage of the unwanted polarisation of 0.007. The two polarisers stood 13 m apart. Each run lasted 100 s, with a typical total of about 80 coincidences per second over the four channel pairs, and five runs were taken at each setting.",
        "The result was S = 2.697 ± 0.015, against a quantum prediction for that apparatus of 2.70 ± 0.05. The authors describe it as the strongest violation of Bell’s inequalities reported to that date. Aspect, in the interview, calls it a violation by 50 standard deviations and says this was the moment he himself was convinced.",
        "The paper is careful about what remains. Rejecting local realism still needs the assumption that the detected photons are a fair sample of all emitted pairs, and the settings were still static. It names the detection-efficiency issue and the static analysers as the two open loopholes, and points to a planned experiment with variable analysers.",
      ],
    },
    {
      heading: "1982: switching the settings in flight",
      paras: [
        "The third paper, “Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers” by Aspect, Dalibard and Roger, was received on 27 September 1982 and published on 20 December. It is the experiment Bell had asked for at CERN in 1975.",
        "Mechanical polarisers cannot be rotated in nanoseconds, so Aspect switched the light instead. On each side the photon met an optical switch followed by two polarisers set at different angles. The switch was a small cell of water in which two transducers, driven in phase at about 25 MHz, set up a standing ultrasonic wave. Light crossing it is either transmitted straight on or deflected by Bragg diffraction, depending on the instant at which it arrives. The paper says switching between the two channels occurred about every 10 ns, with the switches running at incommensurate frequencies near 50 MHz.",
        "Each switch stood 6 m from the source. The paper states that the switching delay and the 5 ns lifetime of the cascade are small compared with L/c, 40 ns. That figure matches the light travel time across 12 m, the distance between two switches each 6 m from the source. The Nobel popular account makes the same point: with the analysers only metres apart, the choice had to be made within a few billionths of a second, after the photons had left the source.",
        "The paper writes its inequality in the Clauser–Horne–Shimony–Holt form for single-channel counts, with local theories requiring −1 ≤ S ≤ 0, the same bound as in 1981. Averaging two runs gave S = 0.101 ± 0.020, violating the bound of zero by 5 standard deviations and agreeing with the quantum prediction of 0.112 for the actual solid angles and polariser efficiencies. Runs totalled 12,000 s, alternated about every 400 s to average out drifts.",
        "The authors were explicit about the limits. The switching was quasi-periodic, not random, although the two sides ran from separate generators at different frequencies. Switching was incomplete because the beams diverged. Collection efficiency was lower than in the earlier experiments because the beams had to be narrowed to pass the switches. A fully conclusive test, they wrote, would need random and complete switching.",
      ],
      worked: {
        title: "Timing budget of the 1982 time-varying experiment",
        steps: [
          "Distance from source to each switch: 6 m. Light needs 6 / (3.0 × 10^8) s = 20 ns to cover it, the figure Aspect gave Bell.",
          "The paper quotes L/c = 40 ns. Light covers 12 m, the distance between two switches each 6 m from the source, in 12 / (3.0 × 10^8) s = 40 ns.",
          "Each switch changes channel about every 10 ns, so it changes state about 4 times during the 40 ns a signal would need to cross from one switch to the other.",
          "Excess of the measured S over its local bound of 0: 0.101 / 0.020 = 5.05 standard deviations.",
          "For ideal polarisers and perfect collection, the same combination at 22.5° and 67.5° gives (3 cos² 22.5° − cos² 67.5°) / 2 − 1 = 0.207. The predicted 0.112 for the real apparatus is 54% of that, which shows how much the narrow beams and imperfect optics cost.",
        ],
      },
    },
    {
      heading: "The three Orsay experiments side by side",
      paras: [
        "Each experiment kept the calcium source and changed one thing: first the source and distance, then the analysers, then the timing. Freire argues that this sequence is why the experiments became a turning point for research on the foundations of quantum mechanics and brought the field, and Aspect, wide recognition.",
        "The table collects the main numbers from the three papers. The two kinds of S are on different scales: the single-channel form used with one-output polarisers has a local bound of 0, while the CHSH form used with two-channel polarisers has a local bound of 2.",
        "Recognition followed quickly. Freire records that Schawlow devoted his closing remarks at the Eighth International Conference on Atomic Physics in Sweden in 1982 to Bell’s theorem, that Feynman attended a seminar by Aspect at Caltech and wrote to him in a letter dated 28 September 1984 that “your talk was excellent”, and that the three papers together had collected 4,895 citations by 2022, with about 27 citations per paper per year in 1983–1985.",
        "Aspect defended his doctorat d’état, “Trois tests expérimentaux des inégalités de Bell par corrélation de polarisation de photons”, at Université Paris-Sud on 1 February 1983, according to Freire. The interview lists the committee: Claude Cohen-Tannoudji, John Bell, Franck Laloë, Bernard d’Espagnat and Christian Imbert. By 1985, Freire notes, Aspect saw little further progress possible with his apparatus.",
      ],
      table: {
        caption: "The three Orsay Bell tests, as reported in the original papers",
        head: ["Paper", "Analysers", "Settings", "Reported result", "Local bound"],
        rows: [
          ["Aspect, Grangier, Roger, PRL 47 (17 Aug 1981)", "Single-channel polarisers, up to 6.5 m from source", "Fixed", "S = 0.126 ± 0.014, 9 standard deviations", "S ≤ 0"],
          ["Aspect, Grangier, Roger, PRL 49 (12 Jul 1982)", "Two-channel polarising cubes, 13 m apart", "Fixed", "S = 2.697 ± 0.015 (prediction 2.70 ± 0.05)", "S ≤ 2"],
          ["Aspect, Dalibard, Roger, PRL 49 (20 Dec 1982)", "Acousto-optic switch plus two polarisers per side, switches 6 m from source", "Switched about every 10 ns, quasi-periodic", "S = 0.101 ± 0.020, 5 standard deviations (prediction 0.112)", "S ≤ 0"],
        ],
      },
    },
    {
      heading: "What the 1982 experiments did not settle",
      paras: [
        "The detection loophole works like this. If most photons are never detected, a local model can, in principle, arrange for the detected subset to show stronger correlations than the whole. The 1982 two-channel paper states plainly that its conclusion rests on the assumption that the detected pairs are a fair sample. Closing this gap needs high overall efficiency. In his 2015 Viewpoint, Aspect notes that the photon experiments of that year reached heralding efficiencies of about 75%, above the threshold of two thirds required for the inequality they used.",
        "Aspect does not treat the loopholes as equal. The locality gap left by quasi-periodic switching was later closed with random number generators; the Nobel account describes Zeilinger’s group doing so, once with light from distant galaxies choosing the settings. In the 2022 interview he describes space-like separation of the settings as “the essence of Einstein’s reasoning”, not a mere loophole, and says he supports work on detection efficiency but would not have chosen it as his own goal. He reserves the most fundamental objection for the freedom-of-choice question: whether the settings could be correlated with the hidden variables through some common past.",
      ],
    },
    {
      heading: "2015: loophole-free tests, seen by Aspect",
      paras: [
        "In 2015 three groups reported Bell tests that closed the locality and detection loopholes in the same experiment. Aspect wrote about them in a Physics Viewpoint dated 16 December 2015, titled “Closing the Door on Einstein and Bohr’s Quantum Debate”.",
        "He describes the Delft experiment of Hensen and colleagues as using electron spins in two laboratories 1.3 km apart, an “impressive distance”. The cost was rate: Aspect reports 245 entangling events and a p-value of about 4 × 10⁻², roughly 2 standard deviations.",
        "Groups in Vienna and at NIST used photons instead. Aspect gives a separation of 30 m and a p-value of 3.7 × 10⁻³¹, more than 11 standard deviations, for Vienna, and more than 100 m and 2.3 × 10⁻⁷, about 7 standard deviations, for NIST. Both photon experiments reached heralding efficiencies of about 75%.",
        "His conclusion is direct: the results show that “we must definitely renounce local realism”, which, he adds, is in some sense no surprise. Yet, he notes, no experiment is totally loophole-free. A residual possibility, which he calls far-fetched but not ignorable, is that the photon properties were fixed in the crystal before emission and somehow influenced the random number generators. The free-will objection, that a common past might correlate the experimenters’ choices with the particles, he regards as foreign to ordinary physical reasoning and rejects as ad hoc.",
        "Aspect adds that the results strengthen the foundations of quantum information schemes such as device-independent cryptography and quantum networks, where a Bell violation is the evidence that a link is genuinely quantum.",
      ],
      table: {
        caption: "The 2015 loophole-free Bell tests, with figures as given in Aspect’s Viewpoint (Physics 8, 123)",
        head: ["Group", "Particles", "Separation", "Reported significance"],
        rows: [
          ["Delft (Hensen et al.)", "Electron spins", "1.3 km", "p ≈ 4 × 10⁻², about 2 standard deviations, from 245 events"],
          ["Vienna (Giustina et al.)", "Photons, heralding efficiency about 75%", "30 m", "p = 3.7 × 10⁻³¹, more than 11 standard deviations"],
          ["NIST (Shalm et al.)", "Photons, heralding efficiency about 75%", "more than 100 m", "p = 2.3 × 10⁻⁷, about 7 standard deviations"],
        ],
      },
    },
    {
      heading: "1986: one photon, two paths",
      paras: [
        "After the Bell tests Aspect, Grangier and Roger used the same calcium cascade to ask a simpler question: does a single photon behave like a particle or a wave? The CNRS and Optica both list this 1986 experiment, on wave–particle duality for single photons, among his main results. The paper appeared in Europhysics Letters on 15 February 1986.",
        "The trick was to use the first photon of each cascade as a herald. When it was detected, a 9 ns electronic gate opened for the second photon, which was then known to be alone. That photon was sent to a beam splitter with a detector on each output. A classical wave would split, so both detectors could fire together; a particle must go one way. The paper defines an anticorrelation parameter α that compares the joint counts with what independent detections would give. Any classical wave model requires α ≥ 1.",
        "The measured value was α = 0.18 ± 0.06, which is (1 − 0.18) / 0.06 = 13.7 standard deviations below the classical bound; the paper reports more than 13. Over the five-hour counting time, the paper says, a classical picture would have predicted about 50 joint detections; 9 were observed. The same single photons, sent into a Mach–Zehnder interferometer instead, produced interference fringes with visibility above 98%. The photon goes one way when you ask which way, and interferes with itself when you do not.",
        "It made the heralded single photon a laboratory tool, the behaviour a photonic qubit depends on.",
      ],
    },
    {
      heading: "Laser cooling below the recoil limit",
      paras: [
        "In the 1980s Aspect joined the laser-cooling work of Claude Cohen-Tannoudji, the 1997 Nobel laureate in physics. The CNRS places the start in 1984, when Aspect was a senior lecturer at École Polytechnique; Optica’s biography gives 1987; the Lindau CV describes him as a senior scientist at the Collège de France working with Cohen-Tannoudji. The first published result is not in doubt: Aspect, Arimondo, Kaiser, Vansteenkiste and Cohen-Tannoudji, Physical Review Letters 61, 826 (1988).",
        "Ordinary laser cooling slows atoms by repeated absorption and emission of photons. Each emission gives the atom a random kick of one photon momentum, so there seemed to be a floor, the recoil limit, below which photon-based cooling could not go. The method in the 1988 paper, velocity-selective coherent population trapping, sidesteps the floor. Laser beams from two directions drive the atoms into a quantum superposition that cannot absorb light, and only atoms with nearly zero velocity fall into it. Faster atoms keep scattering photons until they happen to land in the dark state.",
        "The work was done with a supersonic beam of metastable helium atoms. A 1995 review of subrecoil cooling by Lawall and co-authors, among them Aspect and Cohen-Tannoudji, which lists the 1988 paper as the first experiment, gives the helium recoil velocity as 9.2 cm/s and reports later temperatures of about one twentieth of the recoil temperature, 200 nK.",
        "For neutral-atom quantum computing this lineage matters. Processors that hold individual atoms as qubits, the approach Pasqal says it uses, start from atoms laser-cooled far below room temperature.",
      ],
      worked: {
        title: "The recoil limit for metastable helium",
        steps: [
          "Helium-4 has mass M = 4.0026 × 1.6605 × 10⁻²⁷ kg = 6.65 × 10⁻²⁷ kg. The cooling transition of metastable helium has a wavelength of about 1083 nm.",
          "One photon carries momentum h/λ = 6.626 × 10⁻³⁴ / 1.083 × 10⁻⁶ = 6.12 × 10⁻²⁸ kg m/s.",
          "Recoil velocity v_R = (h/λ) / M = 6.12 × 10⁻²⁸ / 6.65 × 10⁻²⁷ = 0.092 m/s, matching the 9.2 cm/s in the 1995 review.",
          "With the review’s definition k_B T_R / 2 = M v_R² / 2, the recoil temperature is T_R = M v_R² / k_B = 6.65 × 10⁻²⁷ × 0.0085 / 1.381 × 10⁻²³ = 4.1 µK.",
          "One twentieth of that is about 200 nK, the temperature the review reports for later velocity-selective cooling experiments, well below the floor that once seemed absolute.",
        ],
      },
    },
    {
      heading: "From 1992: atom optics and Anderson localisation",
      paras: [
        "In 1992, according to the Lindau CV and the CNRS, Aspect became a CNRS senior scientist at the Laboratoire Charles Fabry of the Institut d’Optique and set up an atom optics group there. The CNRS lists the foundations of Bose–Einstein condensation and atom optics among his research topics; Optica adds quantum simulators of disordered materials.",
        "The best-known result of that programme appeared on arXiv on 10 April 2008, with Juliette Billy as first author and Aspect as last, and was published in Nature. The team let a Bose–Einstein condensate, a cloud of atoms sharing one quantum wavefunction, expand along a one-dimensional optical waveguide. Along the guide they projected laser speckle, the grainy random pattern of light that forms when a laser scatters off a rough surface, which acts on the atoms as a controlled random potential.",
        "Anderson localisation is the halt of a wave’s spreading in a disordered medium through interference between many weak reflections. The Orsay group saw it directly: under weak disorder the expansion halted, and the atomic density settled into a stationary profile with exponentially falling wings, the signature of Anderson localisation. The experiment was designed so that interactions between atoms were negligible and localisation came from many small quantum reflections rather than from atoms being trapped in deep wells. The abstract adds a subtlety: exponential localisation appeared only for atoms whose de Broglie wavelength exceeded an effective mobility edge set by the finest scale in the speckle pattern; otherwise the density fell off more slowly, as a power law.",
        "It is quantum simulation in the current sense: a tunable atomic system showing a phenomenon hard to isolate in real materials.",
      ],
    },
    {
      heading: "Pasqal and the Nobel Prize",
      paras: [
        "Aspect’s name is also attached to a company. An École Polytechnique news item dated 28 August 2026 says that Pasqal was founded in 2019 and co-founded by Aspect and Antoine Browaeys. According to the same article, Pasqal became publicly traded through a merger with a special-purpose acquisition company, its shares have traded on Nasdaq under the ticker PSQL since 28 August, and Aspect has been non-executive chairman of its board since the listing.",
        "The technical and commercial statements in that article come from the company and are claims, not independent findings: that Pasqal uses laser-controlled neutral atoms as qubits, that its approach allows systems to operate at room temperature, that it has more than 25 clients and partners, and that it is pursuing a roadmap towards fault-tolerant quantum computing. QuantumAtlas has not verified them.",
        "On 4 October 2022 the Royal Swedish Academy of Sciences announced that the Nobel Prize in Physics was shared equally among Aspect, John Clauser and Anton Zeilinger, “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”. The Nobel Foundation lists his affiliations at the time as the Institut d’Optique Graduate School, Université Paris-Saclay, and École Polytechnique, Palaiseau.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Laser-excited source of entangled photon pairs",
      year: "1981",
      description:
        "Aspect drove a calcium cascade by two-photon absorption from a krypton-ion laser and a dye laser, about 40 mW each, producing polarisation-entangled pairs at 551.3 nm and 422.7 nm at a higher rate than earlier sources. The first test with this source violated a generalised Bell inequality by 9 standard deviations and showed no change with polarisers up to 6.5 m from the source.",
    },
    {
      title: "Two-channel EPR–Bohm Bell test",
      year: "1982",
      description:
        "Replacing single-channel polarisers with polarising cubes and a detector on each output gave every photon a +1 or −1 result, the measurement of the textbook EPR–Bohm thought experiment. The result, S = 2.697 ± 0.015 against a local bound of 2, about 46 standard deviations, was the strongest violation reported to that date and matched the quantum prediction of 2.70.",
    },
    {
      title: "Bell test with time-varying analysers",
      year: "1982",
      description:
        "Acousto-optic switches in water, driven near 25 MHz, redirected each photon to one of two polarisers about every 10 ns, while the switches stood 6 m from the source and some 40 ns of light travel apart. The measured S came out at 0.101 ± 0.020 against a local bound of 0, a 5 standard deviation violation. The switching was quasi-periodic rather than random, a limit the authors stated themselves.",
    },
    {
      title: "Single-photon anticorrelation and interference",
      year: "1986",
      description:
        "With Grangier and Roger, Aspect used one photon of each cascade to herald the other and sent the heralded photon to a beam splitter. The anticorrelation parameter came out at α = 0.18 ± 0.06, far below the classical bound of 1, while the same photons in an interferometer gave fringes above 98% visibility.",
    },
    {
      title: "Subrecoil laser cooling by velocity-selective coherent population trapping",
      year: "1988",
      description:
        "As lead author with Arimondo, Kaiser, Vansteenkiste and Cohen-Tannoudji, Aspect reported cooling of metastable helium by pumping slow atoms into a superposition that no longer absorbs laser light. Because the coldest atoms stop scattering photons, the method is not bound by the one-photon recoil limit, about 4 µK for helium, which had looked like a floor for laser cooling.",
    },
    {
      title: "Direct observation of Anderson localisation of matter waves",
      year: "2008",
      description:
        "Aspect’s atom optics group at the Institut d’Optique released a Bose–Einstein condensate into a one-dimensional waveguide with laser-speckle disorder and imaged it halting in a stationary, exponentially localised profile. Exponential localisation appeared only beyond an effective mobility edge set by the speckle.",
    },
  ],
  honors: [
    { year: "1999", name: "Max Born Award, Optica" },
    { year: "2000", name: "Fellow of Optica" },
    { year: "2005", name: "CNRS Gold Medal" },
    { year: "2010", name: "Wolf Prize in Physics" },
    { year: "2012", name: "Albert Einstein Medal" },
    { year: "2012", name: "Herbert Walther Award, Optica" },
    { year: "2013", name: "Balzan Prize" },
    { year: "2013", name: "Niels Bohr Medal" },
    { year: "2013", name: "Frederic Ives Medal/Jarus W. Quinn Prize, Optica" },
    { year: "2014", name: "Officier de la Légion d’honneur" },
    { year: "2022", name: "Nobel Prize in Physics, shared equally with John F. Clauser and Anton Zeilinger" },
  ],
  publications: [
    {
      title: "Experimental Tests of Realistic Local Theories via Bell’s Theorem (with P. Grangier and G. Roger)",
      year: "1981",
      venue: "Physical Review Letters 47, 460–463",
      url: "https://dpnc.unige.ch/~bravar/LaboIV/correlos/papers/Aspect_PRL47_81_460.pdf",
    },
    {
      title: "Experimental Realization of Einstein-Podolsky-Rosen-Bohm Gedankenexperiment: A New Violation of Bell’s Inequalities (with P. Grangier and G. Roger)",
      year: "1982",
      venue: "Physical Review Letters 49, 91",
      url: "https://bpb-us-e1.wpmucdn.com/sites.mit.edu/dist/9/2055/files/2020/04/PhysRevLett.49.91.pdf",
    },
    {
      title: "Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers (with J. Dalibard and G. Roger)",
      year: "1982",
      venue: "Physical Review Letters 49, 1804–1807",
      url: "https://people.disim.univaq.it/~serva/teaching/Aspect.1982.pdf",
    },
    {
      title: "Experimental Evidence for a Photon Anticorrelation Effect on a Beam Splitter: A New Light on Single-Photon Interferences (P. Grangier, G. Roger, A. Aspect)",
      year: "1986",
      venue: "Europhysics Letters 1, 173–179",
      url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week1/GrangierSinglePhoton1986.pdf",
    },
    {
      title: "Direct observation of Anderson localization of matter-waves in a controlled disorder (J. Billy et al., A. Aspect last author)",
      year: "2008",
      venue: "Nature; arXiv:0804.1621",
      url: "https://arxiv.org/abs/0804.1621",
    },
    {
      title: "Closing the Door on Einstein and Bohr’s Quantum Debate",
      year: "2015",
      venue: "Physics 8, 123 (Viewpoint)",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.8.123",
    },
  ],
  legacy: [
    "The Orsay experiments changed the status of Bell’s theorem. Before them, tests existed but the subject was, by Aspect’s own account, one that many physicists regarded as marginal; his seminars in 1975–76 drew about ten people. After them, violation of Bell’s inequalities was a robust, repeatable laboratory result, measured with three different apparatus and three different methods.",
    "The experiments also defined the agenda for the next three decades. The 1982 papers named their own open problems: a fair-sampling assumption because detectors missed most photons, and switching that was quasi-periodic rather than random. Later work attacked exactly these points, ending in the 2015 experiments in Delft, Vienna and at NIST that Aspect himself reviewed, with random settings, high efficiency and, in Delft, 1.3 km of separation.",
    "For quantum information science the legacy is practical. A Bell violation is now used as a certificate: device-independent key distribution relies on it to show that a link is quantum without trusting the hardware, and Aspect’s 2015 Viewpoint names that application and quantum networks explicitly. Freire calls the Orsay experiments the most direct forerunners of quantum information research, which grew about a decade later, and the Nobel committee’s citation links the two.",
    "His later work kept the same style: a simple quantum question tested on a very clean system, from single photons on a beam splitter to a condensate localised by disorder. Pasqal, the company he co-founded with Antoine Browaeys and which says it builds neutral-atom processors, draws on that combination of quantum optics and cold-atom control.",
  ],
  misconceptions: [
    {
      myth: "Aspect’s 1982 experiment was the first test of Bell’s inequality.",
      fact: "It was not. The Nobel Foundation credits John Clauser and Stuart Freedman with a clear violation in 1972,. Aspect’s contribution was a much brighter source, a two-channel measurement and, above all, settings changed while the photons were in flight, the step Bell had singled out.",
    },
    {
      myth: "The 1982 time-varying experiment closed the locality loophole completely.",
      fact: "The paper itself says the switching was quasi-periodic, not random, and incomplete because of beam divergence, and that a fully conclusive test would need random, complete switching. Later experiments used random number generators. Aspect’s 1982 result made a contrived local explanation much harder, but did not exclude it in principle.",
    },
    {
      myth: "Since 2015, Bell tests have been free of every possible loophole.",
      fact: "In his 2015 Viewpoint Aspect writes that no experiment is totally loophole-free. The 2015 tests closed the detection and locality loopholes together, but a correlation between the setting choices and the hidden variables through some common past cannot be excluded by any experiment; he regards that idea as far-fetched and ad hoc, not as refuted.",
    },
    {
      myth: "Entanglement lets one side send a signal to the other faster than light.",
      fact: "In every Orsay experiment each side alone saw random results; the violation appeared only when the two lists of results were brought together and compared, which needs an ordinary signal. The experiments rule out pre-set local answers, not relativity’s limit on communication.",
    },
  ],
  faq: [
    {
      q: "What exactly did Alain Aspect’s 1982 experiment show?",
      a: "It showed that correlations between the polarisations of photon pairs violate a Bell inequality even when each analyser’s setting changes every 10 nanoseconds or so, after the photons have left the source. The switches were about 40 ns of light travel apart, too far for a light-speed signal to report one setting to the other side in time. The result, 0.101 ± 0.020 against a local bound of 0, was a 5 standard deviation violation and agreed with the quantum prediction of 0.112.",
    },
    {
      q: "How many Bell experiments did Aspect do at Orsay?",
      a: "Three, all with the same laser-excited calcium source and all published in Physical Review Letters. The first, in August 1981, used single-channel polarisers and violated a generalised Bell inequality by 9 standard deviations. The second, in July 1982, used two-channel polarising cubes and gave a CHSH value of 2.697 ± 0.015 against a limit of 2. The third, in December 1982, added fast optical switches that changed the settings during the photons’ flight.",
    },
    {
      q: "Why was switching the settings so important?",
      a: "If the analyser settings are fixed long before the photons are emitted, a local hidden-variable model could in principle let information about the settings reach the source or the other side at or below the speed of light, and arrange the correlations accordingly. Bell’s 1964 paper ended by pointing out that only a test with settings changed during flight would rule this out.",
    },
    {
      q: "What did John Bell say to Aspect when they met?",
      a: "According to Aspect’s 2022 interview with William Phillips and Jean Dalibard, Bell first asked, “Do you have a permanent position, young man?”, because work on the subject could damage a young physicist’s career. He then said that if Aspect persisted, it was really “THE experiment to do”. Bell later sat on Aspect’s thesis committee in 1983.",
    },
    {
      q: "What is the CHSH value, and what did Aspect measure?",
      a: "CHSH combines four correlations, each between −1 and +1, measured with two settings per side: S = E(a, b) − E(a, b′) + E(a′, b) + E(a′, b′). Any local hidden-variable theory gives |S| ≤ 2. Ideal entangled photons at the angles Aspect used give 2√2, about 2.83. His 1982 two-channel experiment measured 2.697 ± 0.015, close to the 2.70 predicted for his real optics, and about 46 standard deviations above the local limit.",
    },
    {
      q: "What did Aspect work on after the Bell tests?",
      a: "In 1986 he and his colleagues showed that a heralded single photon is detected on only one side of a beam splitter yet interferes with itself in an interferometer. He then worked with Claude Cohen-Tannoudji on laser cooling, as lead author of the 1988 paper on cooling below the one-photon recoil limit. From 1992 he led an atom optics group at the Institut d’Optique, which in 2008 reported Anderson localisation of a Bose–Einstein condensate.",
    },
    {
      q: "What is Aspect’s connection to Pasqal?",
      a: "An École Polytechnique news item dated 28 August 2026 describes Pasqal as founded in 2019 and co-founded by Aspect and Antoine Browaeys, and says Aspect has been non-executive chairman of its board since its Nasdaq listing in August 2026. Its statements about the technology and clients are company claims, not independently verified.",
    },
    {
      q: "Why does Aspect’s work matter for quantum computing?",
      a: "Quantum computers and quantum networks rely on entanglement being a real physical resource, not a gap in our knowledge that hidden variables could fill. The Orsay experiments, and the loophole-free tests that followed, are the experimental basis for that. A Bell violation is also used directly as a security test in device-independent key distribution.",
    },
  ],
  famousQuote: {
    text: "we must definitely renounce local realism",
    source: "Alain Aspect, “Closing the Door on Einstein and Bohr’s Quantum Debate”, Physics 8, 123 (16 December 2015)",
  },
  related: [
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Local hidden variables", href: "/dictionary/local-hidden-variables" },
    { label: "EPR paradox", href: "/dictionary/epr-paradox" },
    { label: "Entanglement", href: "/dictionary/entanglement" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Single-photon source", href: "/dictionary/single-photon-source" },
    { label: "Neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
    { label: "Pasqal", href: "/companies/pasqal" },
  ],
  relatedPeople: ["john-bell", "john-clauser", "anton-zeilinger", "antoine-browaeys"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Alain Aspect: Facts, NobelPrize.org",
      url: "https://www.nobelprize.org/prizes/physics/2022/aspect/facts/",
      note: "Birth date (15 June 1947) and place (Agen, France), affiliations at the time of the award (Institut d’Optique Graduate School, Université Paris-Saclay; École Polytechnique), one-third prize share.",
    },
    {
      title: "The Nobel Prize in Physics 2022: Popular information, NobelPrize.org",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      note: "Full prize motivation; PhD 1983 at Paris-Sud; Aspect’s brighter excitation method, two-output detection and switching after emission; Clauser and Freedman’s 1972 test; Zeilinger’s random and galaxy-based settings; the loopholes of early tests.",
    },
    {
      title: "Alain Aspect, CNRS person page",
      url: "https://www.cnrs.fr/en/person/alain-aspect",
      note: "Birth in Agen in 1947; ENS graduate, class of 1965 at the ENSET; CNRS research professor since 1992; 1984 at École Polytechnique and laser cooling with Cohen-Tannoudji; 1986 single-photon work; 1992 atom optics group; medals and prizes from 2005 to 2013.",
    },
    {
      title: "Alain Aspect, Optica history biography",
      url: "https://www.optica.org/History/Biographies/bios/Alain_Aspect",
      note: "Studies at ENS Cachan and Orsay; 1983 thesis; posts including ENS Yaoundé (Cameroon) and City University of Hong Kong; laser cooling from 1987; Optica awards (1999, 2000, 2012, 2013) and Légion d’honneur (2014). Gives inconsistent years for his honorary membership, so that item is omitted.",
    },
    {
      title: "Alain Aspect CV, Lindau Nobel Mediatheque",
      url: "https://mediatheque.lindau-nobel.org/laureates/aspect/cv",
      note: "Volunteer teacher in Cameroon 1971–1974; lecturer at ENS Cachan; senior scientist at the Collège de France with Cohen-Tannoudji; 1992 CNRS appointment at the Laboratoire Charles Fabry and founding of the atom optics group.",
    },
    {
      title: "W. D. Phillips and J. Dalibard, “Experimental tests of Bell’s inequalities: A first-hand account by Alain Aspect”, arXiv:2212.04737 (EPJ D)",
      url: "https://arxiv.org/abs/2212.04737",
      note: "Interview read in full text: return from Cameroon in 1974, Imbert’s box of papers, the 1975 visit to Bell and Bell’s words, Fry’s laser advice, switching every 10 ns, the thesis committee, Selleri’s objections and Aspect’s views on loopholes.",
    },
    {
      title: "O. Freire Junior, “Alain Aspect’s experiments on Bell’s theorem: A turning point in the history of the research on the foundations of quantum mechanics”, arXiv:2212.05535",
      url: "https://arxiv.org/abs/2212.05535",
      note: "Historical study (abstract and full text): 1975 and 1976 proposals, roles of Grangier, Dalibard and Roger, thesis title and defence date, Feynman’s 1984 letter, citation counts and the link to quantum information.",
    },
    {
      title: "A. Aspect, P. Grangier, G. Roger, Physical Review Letters 47, 460 (1981), copy hosted by the University of Geneva",
      url: "https://dpnc.unige.ch/~bravar/LaboIV/correlos/papers/Aspect_PRL47_81_460.pdf",
      note: "Received and issue dates, lasers and powers, coincidence rates, S = 0.126 ± 0.014 (9 standard deviations), more than 13 standard deviations for the Freedman-type inequality, and the 6.5 m distance test.",
    },
    {
      title: "A. Aspect, P. Grangier, G. Roger, Physical Review Letters 49, 91 (1982), copy hosted by MIT",
      url: "https://bpb-us-e1.wpmucdn.com/sites.mit.edu/dist/9/2055/files/2020/04/PhysRevLett.49.91.pdf",
      note: "Two-channel polarising cubes, transmission and leakage figures, 13 m separation, run lengths, S = 2.697 ± 0.015 against a prediction of 2.70 ± 0.05, and the authors’ statement of the remaining loopholes.",
    },
    {
      title: "A. Aspect, J. Dalibard, G. Roger, Physical Review Letters 49, 1804 (1982), copy hosted by the University of L’Aquila",
      url: "https://people.disim.univaq.it/~serva/teaching/Aspect.1982.pdf",
      note: "Calcium cascade wavelengths, switches 6 m from the source, L/c of 40 ns, switching about every 10 ns at incommensurate frequencies near 50 MHz, S = 0.101 ± 0.020 (5 standard deviations) and the stated limits of quasi-periodic switching.",
    },
    {
      title: "P. Grangier, G. Roger, A. Aspect, Europhysics Letters 1, 173 (1986), copy hosted by the University of Illinois",
      url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week1/GrangierSinglePhoton1986.pdf",
      note: "Heralded single-photon experiment: 9 ns gate, α = 0.18 ± 0.06 against a classical bound of 1, about 50 expected and 9 observed coincidences, interference visibility above 98%.",
    },
    {
      title: "A. Aspect, “Closing the Door on Einstein and Bohr’s Quantum Debate”, Physics 8, 123 (2015)",
      url: "https://physics.aps.org/articles/pdf/10.1103/Physics.8.123",
      note: "Aspect’s account of the 2015 Delft, Vienna and NIST loophole-free tests: separations, p-values, heralding efficiencies, his conclusion on local realism and the residual loopholes.",
    },
    {
      title: "J. Lawall, F. Bardou, J.-P. Bouchaud, B. Saubamea, N. Bigelow, M. Leduc, A. Aspect, C. Cohen-Tannoudji, review of subrecoil laser cooling (AIP, 1995), on Cohen-Tannoudji’s ENS page",
      url: "https://www.phys.ens.psl.eu/~cct/articles/dans-livres/subrecoil-1995.pdf",
      note: "Reference to the first velocity-selective coherent population trapping experiment (Aspect, Arimondo, Kaiser, Vansteenkiste, Cohen-Tannoudji, PRL 61, 826, 1988), the use of a supersonic beam of metastable helium in that first experiment, the definition of recoil temperature, helium recoil velocity of 9.2 cm/s and later temperatures near 200 nK.",
    },
    {
      title: "J. Billy et al., “Direct observation of Anderson localization of matter-waves in a controlled disorder”, arXiv:0804.1621",
      url: "https://arxiv.org/abs/0804.1621",
      note: "Submission date, author list with Aspect last, the related Nature DOI, and the abstract’s description of a condensate localised in a one-dimensional speckle potential and the effective mobility edge.",
    },
    {
      title: "École Polytechnique news: Pasqal, co-founded by Alain Aspect and Antoine Browaeys, makes its Nasdaq debut (28 August 2026)",
      url: "https://www.polytechnique.edu/en/news/pasqal-co-founded-alain-aspect-and-antoine-browaeys-makes-its-nasdaq-debut",
      note: "Founding year 2019, co-founders, Aspect as non-executive chairman since the listing, SPAC merger, ticker and reported cash and valuation; technology and client statements treated here as company claims.",
    },
  ],
};
