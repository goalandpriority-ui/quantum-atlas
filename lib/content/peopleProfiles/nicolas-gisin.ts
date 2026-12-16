import type { Person } from "../people";

export const person: Person = {
  slug: "nicolas-gisin",
  name: "Nicolas Gisin",
  born: "1952",
  birthplace: "Geneva, Switzerland",
  nationality: "Swiss",
  field: "Experimental and theoretical quantum physics: quantum communication, quantum cryptography, quantum nonlocality",
  affiliations: [
    "University of Geneva, Group of Applied Physics (head of the optics section from 1988; professor of quantum information and communication)",
    "ID Quantique SA (co-founder, 2001; board member according to a 2014 Swiss federal release)",
    "Constructor Group Strategic Advisory Board (member)",
    "University of Rochester, New York (postdoctoral researcher after his 1981 PhD)",
    "Alphatronix (fibre instrumentation start-up, in the 1980s)",
  ],
  era: "experiments",
  shortBio:
    "Geneva physicist whose group sent quantum keys under Lake Geneva, tested Bell’s inequality over 10 km of fibre and co-founded ID Quantique.",
  whyTheyMatter:
    "Nicolas Gisin took quantum cryptography and entanglement out of the optics laboratory and put them into ordinary telecom fibre. His Geneva group sent a quantum key through 23 km of fibre under Lake Geneva in 1995, built a self-aligning fibre interferometer that made such links practical, violated Bell’s inequality with photons 10.9 km apart in 1998, teleported qubits between telecom wavelengths, and put a lower bound of ten thousand times the speed of light on any hidden influence behind entanglement. On the theory side he helped show that a Bell violation alone can certify a secret key. He co-founded ID Quantique in 2001 and received the first John Stewart Bell Prize in 2009.",
  life: [
    { year: "1952", event: "Born in Geneva, Switzerland, according to his University of Geneva page and a 2014 Swiss federal release." },
    { year: "1981", event: "Receives his PhD in physics from the University of Geneva for a thesis in quantum and statistical physics, after a bachelor’s in mathematics and a master’s in physics." },
    { year: "1982", event: "His thesis work is recognised by the Fondation Louis de Broglie, the year given in the 2014 Swiss federal release." },
    { year: "1981–1988", event: "Postdoctoral researcher at the University of Rochester, New York, then works in industry: at the fibre-instrumentation start-up Alphatronix and later at a Swiss software company." },
    { year: "1988", event: "Returns to the University of Geneva to head the optics section of the Group of Applied Physics." },
    { year: "1995", event: "His group transmits a quantum cryptographic key through 23 km of installed fibre between Geneva and Nyon, under Lake Geneva." },
    { year: "1997", event: "Posts the Faraday-mirror interferometer paper (14 March): a 20 kbit key over 23 km of installed fibre with a 1.35% error rate." },
    { year: "1998", event: "Posts the Bell test with photons 10.9 km apart (12 June), with a violation of 16 standard deviations; published in Physical Review Letters 81, 3563." },
    { year: "2001", event: "Co-founds ID Quantique SA; posts the Reviews of Modern Physics review “Quantum cryptography” with Ribordy, Tittel and Zbinden (19 January)." },
    { year: "2003", event: "Quantum cryptography work named by MIT Technology Review in February among ten emerging technologies; teleportation between 1.3 and 1.55 micrometre photons posted to arXiv." },
    { year: "2004", event: "Receives the Descartes Prize for the European project IST-QuCom." },
    { year: "2005", event: "Posts “From Bell’s theorem to secure quantum key distribution” with Antonio Acín and Lluís Masanes (13 October); published in Physical Review Letters in 2006." },
    { year: "2008", event: "Publishes the 18 km test of the speed of “spooky action” in Nature 454, 861–864, and receives an ERC Advanced Grant on quantum correlations." },
    { year: "2009", event: "Receives the first biennial John Stewart Bell Prize, announced on 25 June 2009." },
    { year: "2011", event: "Co-authors the storage of photonic entanglement in a crystal, Nature 469, 508–511, and the quantum repeater review in Reviews of Modern Physics 83, 33." },
    { year: "2014", event: "Awarded the Marcel Benoist Prize (Swiss Science Prize) and a QCMC award; the Volta Medal of the University of Pavia follows in 2015." },
  ],
  story: [
    {
      heading: "Geneva, mathematics and a thesis on quantum and statistical physics",
      paras: [
        "Nicolas Gisin was born in Geneva in 1952, and almost all of his training happened in that city. A 2014 release from the Swiss federal administration, issued when he received the Marcel Benoist Prize, lists a bachelor’s degree in mathematics, a master’s in physics and a PhD in physics, all from the University of Geneva. His own University of Geneva page gives 1981 as the year of the doctorate and describes the dissertation as work in quantum and statistical physics.",
        "That thesis was recognised early. Both pages mention an award from the Fondation Louis de Broglie, a foundation in Paris named after the physicist who first proposed matter waves. The federal release dates the recognition to 1982. The choice of subject matters for what came later. Statistical physics is the study of how predictable behaviour emerges from many random events, and quantum theory adds a randomness that, as far as anyone can tell, has no hidden cause behind it. Gisin returned to that question of genuine chance for the rest of his career, both in the laboratory and in his popular book on the subject.",
        "The pages we opened do not describe his childhood, his schooling before university, or the names of his doctoral supervisors, and this profile does not fill those gaps. What they do describe is a person with interests well outside physics. His Geneva page says he played field hockey at the top national level and stayed involved with a junior section, and lists space research and ecology among his other interests.",
        "One point about the timeline is worth making clearly. Many famous names in quantum information trained in theoretical groups and moved straight into the new field in the 1990s. Gisin did not. Between his PhD and his return to Geneva lay seven years, a postdoc in the United States and two jobs in industry. That detour is the main reason his later quantum experiments look the way they do: built around the fibre and detectors of the telecom world rather than the optical tables of a research laboratory.",
      ],
    },
    {
      heading: "Seven years outside academic physics",
      paras: [
        "After the doctorate Gisin went to the University of Rochester in New York as a postdoctoral researcher. The pages we opened give no dates or project titles for this stay, so we say only that it took place between his 1981 PhD and his 1988 return to Geneva.",
        "He then left academia. His Geneva page says he joined a start-up called Alphatronix, which made fibre instrumentation for the telecommunications industry. He was first head of software and later responsible for the interface between hardware and software. About four years after that he moved to a Swiss software company that was developing an image processing package. According to his Geneva page, that package attracted the attention of the American magazine PC Magazine.",
        "The Constructor University page sums up this period in a phrase: he began as a classical telecommunications engineer, first in industry and then at a university, before becoming a quantum engineer. It also credits him with inventing a technique for measuring polarisation mode dispersion in optical fibres. Polarisation mode dispersion is the small difference in travel time between two polarisations of light in a real fibre. In a fibre carrying ordinary data at high rates it smears out pulses. In a quantum link it scrambles any information carried in polarisation.",
        "Both facts help explain his group’s later designs. A physicist who has spent years worrying about how real fibre twists polarisation is likely to look for quantum encodings that do not care about polarisation at all. That is exactly what the Geneva group did: its best-known experiments use the timing of photons (time-bin and energy-time encoding) and self-compensating interferometers, rather than the polarisation encoding used in many early free-space demonstrations. The pages we opened do not say that Gisin made this connection himself, so we present it as our reading of the record, not his account.",
      ],
    },
    {
      heading: "Building the optics section of the Group of Applied Physics",
      paras: [
        "In 1988 Gisin returned to the University of Geneva to lead the optics section of the Group of Applied Physics. His Geneva page says that under his leadership the section opened two new directions of research: optical sensors and quantum optics. The telecom and sensing work produced patents and technology transfers. The quantum optics work produced demonstrations of quantum cryptography and long-distance entanglement, which are the subject of most of this profile.",
        "The 2014 federal release describes him as a full professor and director of the Department of Applied Physics at Geneva, and the Constructor University page gives his title as professor of quantum information and communication. The papers listed in our sources show the stable team around him. Hugo Zbinden appears on almost every experimental paper from 1997 to 2008. Wolfgang Tittel, Jürgen Brendel and Grégoire Ribordy appear on the fibre and cryptography work of the late 1990s. Ivan Marcikic and Hugues de Riedmatten led the teleportation experiments. Mikael Afzelius, Christoph Simon and Nicolas Sangouard worked with him on quantum memories and repeaters. On the theory side, Antonio Acín and Lluís Masanes were his co-authors on device-independent security, and Cyril Branciard on the 18 km speed test.",
        "In 2001 the work became a business. The federal release says he co-founded ID Quantique SA, a quantum cryptography company, in 2001, and was a member of its board at the time of writing. The Constructor University page calls ID Quantique a world leader in quantum information and communication technologies, which is the company’s own positioning rather than a ranking we can check. The 18 km Bell test of 2008 used ID Quantique single-photon detectors (model id201), which shows how the laboratory and the spin-off fed each other.",
        "Funding followed. The federal release mentions two European Research Council Advanced Grants, and the Constructor University page dates one of them to 2008 under the title Quantum Correlations. The same Constructor page lists him as a member of the Constructor Group Strategic Advisory Board. The honours, set out below in their own list, run from the Descartes Prize in 2004 to the Volta Medal in 2015, with the first John Stewart Bell Prize in 2009 at the centre.",
      ],
    },
    {
      heading: "Quantum key distribution in plain language",
      paras: [
        "To see why Gisin’s experiments mattered, it helps to recall what quantum key distribution, or QKD, is for. Two parties, usually called Alice and Bob, want to share a random string of bits that nobody else knows. They can then use it as a one-time pad or as a key for a fast classical cipher. Classical key exchange relies on problems believed to be hard to compute. QKD instead relies on a physical fact: measuring an unknown quantum state generally disturbs it, and an unknown quantum state cannot be copied (the no-cloning theorem).",
        "In the BB84 protocol of Bennett and Brassard, Alice sends single photons, each prepared in one of two bases chosen at random. Bob measures each photon in a basis he also chooses at random. Afterwards they compare bases over a public channel and keep only the bits where the bases matched. An eavesdropper who measures photons in transit must guess the basis, and half the time guesses wrong, which introduces errors. Alice and Bob estimate the quantum bit error rate (QBER) on a sample of their bits. If it is low enough, classical error correction and privacy amplification turn the rest into a shorter key that is secret.",
        "Real systems differ from the textbook in two ways that run through all of Gisin’s work. First, true single-photon sources were not available, so experiments used laser pulses attenuated to well below one photon on average. Such pulses occasionally contain two photons, which an eavesdropper could in principle split off. Second, fibre absorbs light, so the signal shrinks exponentially with distance, while detector noise does not shrink. Together these limits set the maximum range of a link.",
        "The Geneva group’s 1997 paper gives a concrete set of numbers. It reports a 20 kbit secret key exchanged over 23 km of installed telecom fibre, with a 1.35% error rate, using pulses with a mean of 0.1 photons. The worked example below shows what those two numbers mean in practice.",
      ],
      worked: {
        title: "Worked example: what 0.1 photons per pulse and a 1.35% error rate imply",
        steps: [
          "Photon numbers in an attenuated laser pulse follow a Poisson distribution with mean μ. Here μ = 0.1 (from the 1997 arXiv abstract).",
          "Probability of an empty pulse: P(0) = e^(−0.1) ≈ 0.905. So about 90.5% of pulses carry no photon at all.",
          "Probability of exactly one photon: P(1) = 0.1 × e^(−0.1) ≈ 0.0905, or 9.05%.",
          "Probability of two or more: P(≥2) = 1 − 0.905 − 0.0905 ≈ 0.0047, or 0.47%.",
          "Among pulses that carry at least one photon (9.5% of the total), the share with two or more is 0.0047 / 0.095 ≈ 4.9%. This is the fraction an eavesdropper could in principle exploit with a photon-splitting attack, which is why μ was kept well below 1.",
          "Now the error rate. For BB84 with one-way post-processing, a standard textbook bound on the secret fraction is r = 1 − 2h(Q), where h is the binary entropy function and Q is the QBER.",
          "With Q = 0.0135: h(0.0135) = −0.0135 log2(0.0135) − 0.9865 log2(0.9865) ≈ 0.103.",
          "So r ≈ 1 − 2 × 0.103 ≈ 0.79: about 79% of the sifted bits could survive as secret key in this idealised single-photon model, before multi-photon pulses and finite sample sizes are accounted for.",
          "The same formula reaches zero at Q ≈ 11%. A 1.35% QBER therefore left a wide safety margin, which is why the group could report a usable key at 23 km.",
        ],
      },
    },
    {
      heading: "Under Lake Geneva: the 1995 link and the Faraday-mirror interferometer",
      paras: [
        "The experiment that made the Geneva group known came in 1995. The federal release says that Gisin’s team transmitted a cryptographic key through 23 km of industrial fibre between Geneva and Nyon, running under the lake. The Constructor University page describes the same experiment as a quantum cryptographic signal sent 23 km through commercial fibre under Lake Geneva and says it started the era of long-distance quantum communication. That last phrase is the university’s description; we report it as such.",
        "What made the experiment notable was the fibre, not the distance alone. Earlier demonstrations had mostly used dedicated fibre spools or free-space paths inside a laboratory. A cable under a lake, installed for telephone traffic, changes temperature and is stressed by its surroundings. Those changes alter the phase and polarisation of light in ways that drift over minutes and hours. Any phase-encoded QKD system has to keep Alice’s and Bob’s interferometers matched to a small fraction of a wavelength across that drifting medium.",
        "The 1997 paper by Zbinden, Gautier, Gisin, Huttner, Muller and Tittel attacked this problem with Faraday mirrors. A Faraday mirror is a mirror combined with a Faraday rotator, a magneto-optic element that rotates polarisation by 45 degrees on each pass. Light that travels down a fibre, reflects off a Faraday mirror and travels back emerges with its polarisation changes undone, whatever the fibre did on the way. The group used this to build an interferometer in which pulses travel the long path twice, once in each direction, so that most of the fibre’s fluctuations cancel automatically.",
        "The abstract states the result plainly. The interferometer needed no alignment and no polarisation control, it reached a fringe visibility of 99.8%, and it produced a 20 kbit secret key over 23 km of installed telecom fibre with a 1.35% error rate at 0.1 photons per pulse. A visibility that close to 100% means the interferometer itself added almost no errors; most of the remaining QBER came from detector noise and stray light.",
        "This two-way, self-compensating design became widely known as plug-and-play QKD. Its limits were also clear from the start. Because light travels out and back, an attacker with access to the line can, in principle, interfere with the outgoing pulses as well as the returning ones. Later security analyses had to account for this. The design solved an engineering problem without removing the need for careful security proofs, a pattern that recurs in practical QKD.",
      ],
    },
    {
      heading: "Energy-time entanglement and why it suits fibre",
      paras: [
        "From the mid-1990s the Geneva group turned to entangled photons. Here too they chose an encoding suited to fibre. Instead of entangling polarisations, which fibre scrambles, they used energy-time entanglement, an idea from James Franson. A strong continuous laser pumps a nonlinear crystal or waveguide. Occasionally one pump photon splits into two daughter photons whose energies add up to the pump energy. Because the pump has a very long coherence time, the moment of emission is uncertain over a long window, but the two photons are always emitted together.",
        "Each photon then enters an unbalanced interferometer: a short arm and a long arm, with the path difference much longer than the coherence length of a single photon but much shorter than the coherence length of the pump. In the 2008 experiment, the arm imbalance was about 25 cm, the single-photon coherence length about 2.5 mm, and the pump coherence length more than 20 m. Each photon alone shows no interference, because its two paths are distinguishable in principle. But when both photons take the short path, or both take the long path, the two cases cannot be told apart, and they interfere. The coincidence rate then oscillates with the sum of the two interferometers’ phases.",
        "This is a two-particle interference effect with no classical counterpart. The visibility of the coincidence fringes measures how strong the entanglement is. If the fringes oscillate between zero and a maximum, the visibility is 100%. Noise, accidental coincidences and imperfect interferometers reduce it. As the next section shows, a visibility above 1/√2, about 70.7%, is enough to violate the CHSH form of Bell’s inequality for this kind of state.",
        "The same physics underlies time-bin qubits, which the Geneva group used for teleportation. A time-bin qubit is a single photon in a superposition of an early and a late time slot. Because both slots travel through the same fibre a few nanoseconds apart, they see almost the same disturbances, so their relative phase survives long fibre runs. Polarisation drift does not matter, and the photons can be at 1.3 or 1.55 micrometres, the wavelengths at which telecom fibre has its lowest loss.",
        "There is a cost. Unbalanced interferometers must be held stable, often by temperature control. In the 2008 experiment, the phase was scanned by changing the temperature of the interferometer at one station. And in the simplest analysers, a fraction of photon pairs arrive with one photon early and one late, and those pairs must be discarded. These are practical limits, not fundamental ones, but they show up directly in count rates.",
      ],
    },
    {
      heading: "Bell’s inequality over 10.9 kilometres",
      paras: [
        "In June 1998 Wolfgang Tittel, Jürgen Brendel, Hugo Zbinden and Gisin posted a paper with a direct title: violation of Bell inequalities by photons more than 10 km apart. It was published in Physical Review Letters, volume 81, page 3563. The two photons of each energy-time entangled pair were sent through telecom fibre to analysers separated by 10.9 km.",
        "The abstract reports two numbers. Without subtracting accidental coincidences, the Bell inequality was violated by 16 standard deviations. After subtracting accidentals, the two-photon fringe visibility was 95.5%. The authors also report that distances up to 10 km had no significant effect on the entanglement. This was the point of the experiment: entanglement is not a fragile laboratory curiosity that fades with separation, at least not over the scale of a city.",
        "Bell’s inequality, in the CHSH form, sets a limit of 2 on a combination S of four correlation values for any theory in which measurement results are fixed by local properties carried by the particles. Quantum mechanics allows S up to 2√2, about 2.83. For the energy-time states used in Geneva, the correlation follows a cosine of the phase sum with amplitude equal to the fringe visibility V, so the best achievable S is 2√2 × V. The worked example shows how the reported visibilities translate into S values.",
        "The federal release separately describes an entanglement experiment between the villages of Bernex and Bellevue and says the American Physical Society listed it among notable scientific facts of the twentieth century. The 1998 abstract does not name the villages, so we do not connect the two in this profile beyond noting that both concern entangled photons several kilometres apart near Geneva.",
        "What the 1998 experiment did not show is also important. Like other photonic Bell tests of that period, it relied on detecting only a fraction of the photons and assuming that the detected pairs are a fair sample of all pairs. It also did not choose the measurement settings fast enough and randomly enough to rule out all communication between the stations. These gaps, the detection and locality loopholes, were closed together only in later experiments by other groups. The Geneva tests were about scale and robustness in installed fibre, not about closing loopholes.",
      ],
      worked: {
        title: "Worked example: from fringe visibility to a CHSH value",
        steps: [
          "For energy-time entanglement analysed with two interferometers, the correlation between the two outcomes is E = V cos(φA + φB), where V is the fringe visibility and φA, φB are the interferometer phases.",
          "Choosing the standard CHSH phase settings gives S = 2√2 × V. With perfect visibility, S = 2√2 ≈ 2.83, the quantum maximum.",
          "Bell’s local bound is S = 2. Setting 2√2 × V = 2 gives the threshold visibility V = 1/√2 ≈ 0.707, or 70.7%.",
          "1998 experiment, net visibility 95.5%: S = 2.828 × 0.955 ≈ 2.70, well above 2.",
          "2008 experiment, raw visibility 87.6%: S ≈ 2.828 × 0.876 ≈ 2.48. Net visibility 94.1%: S ≈ 2.66.",
          "A visibility of 50% would give S ≈ 1.41, which a local model can reproduce. This is why visibility, not just the presence of fringes, is the figure that matters.",
          "Note that these are values implied by the visibilities under the cosine model, not quoted S values from the papers.",
        ],
      },
      table: {
        caption: "Fringe visibility and the CHSH value it implies (S = 2√2 × V; local bound S = 2)",
        head: ["Case", "Visibility V", "Implied S", "Above 2?"],
        rows: [
          ["Threshold", "70.7%", "2.00", "Equal"],
          ["1998, 10.9 km, accidentals subtracted", "95.5%", "2.70", "Yes"],
          ["2008, 18 km, raw (4-hour run)", "87.6%", "2.48", "Yes"],
          ["2008, 18 km, accidentals subtracted", "94.1%", "2.66", "Yes"],
          ["Ideal entangled state", "100%", "2.83", "Yes"],
          ["Classical-looking fringes", "50%", "1.41", "No"],
        ],
      },
    },
    {
      heading: "How fast would spooky action have to be?",
      paras: [
        "Quantum mechanics predicts entangled correlations but says nothing about a mechanism. One way to imagine a mechanism is a hidden influence that travels from one particle to the other at some finite speed, faster than light but not infinite, defined in some special reference frame. If such an influence existed, an experiment in which the two measurements happened close enough to simultaneously would beat it, and the correlations should disappear. In 2008 Daniel Salart, Alexandre Baas, Cyril Branciard, Gisin and Zbinden published a test of this idea in Nature, volume 454, pages 861 to 864.",
        "The source was in the Geneva laboratory, and the receiving stations were in the villages of Satigny, west of Geneva, and Jussy, east of it, 18.0 km apart in a straight line. The axis between them ran roughly east to west, at 5.8 degrees from the exact east-west direction. The fibres were 17.5 km to Jussy and 13.4 km to Satigny, so the group added a 4.1 km coil on the Satigny side to make the paths equal to within about a centimetre. The photons were energy-time entangled, analysed with Franson-type interferometers and detected with InGaAs single-photon avalanche diodes made by ID Quantique.",
        "The key idea was to use the rotation of the Earth. If the measurements are simultaneous in the Earth’s frame, they are not simultaneous in a frame moving relative to the Earth along the east-west axis. But over a day the Earth rotates, so the east-west axis points in every horizontal direction relative to any fixed frame in space. By recording Bell violations continuously over 24 hours, the group covered every possible special frame at least at some moment. Runs lasted up to 15 hours, and the data covered every hour of the day at least twice.",
        "The paper reports the result in a careful conditional form. If the Earth moves through the hypothetical special frame at less than one thousandth of the speed of light, the influence would need to travel at more than ten thousand times the speed of light, which is four orders of magnitude. For a frame whose velocity lies in the equatorial plane, the bound rises to 54,000 times the speed of light, and as the Earth’s speed relative to the frame tends to zero, it approaches about 1.85 × 10^5 times the speed of light.",
        "Two limits deserve emphasis. First, the experiment cannot exclude an influence that is infinitely fast, or one defined in a frame moving very fast relative to the Earth; it puts a lower bound on a specific class of models. Second, the result does not mean that information travels faster than light. Bell correlations cannot be used to send a signal, whatever their explanation.",
      ],
      worked: {
        title: "Worked example: where the bound of about 185,000 c comes from",
        steps: [
          "The stations are r = 18.0 km apart. Light takes r / c = 18,000 m ÷ 3.0 × 10^8 m/s = 60 microseconds to cross that distance.",
          "The group could only align the two detection events in time to within t = 323 picoseconds (from the paper).",
          "Most of that uncertainty is chromatic dispersion: 18.2 ps per nm per km × 0.5 nm spectral half width × 35.1 km of fibre (2 × 17.55 km) ≈ 319 ps. The rest comes from fibre-length uncertainty.",
          "The fraction ρ = c × t / r measures how far from perfect simultaneity the events might be: ρ = (3.0 × 10^8 × 323 × 10^−12) ÷ 18,000 ≈ 0.097 m ÷ 18,000 m ≈ 5.4 × 10^−6.",
          "If the special frame is at rest relative to the Earth, a hidden influence must cross 18 km in at most 323 ps. Its speed must be at least r / t = c / ρ ≈ 1 ÷ (5.4 × 10^−6) ≈ 1.85 × 10^5 times c.",
          "If the Earth moves through the frame, simultaneity in the Earth frame is not simultaneity in that frame, and the bound weakens. At a speed of 10^−3 c, the paper reports the bound drops to more than 10^4 c for any direction.",
        ],
      },
    },
    {
      heading: "Teleportation at telecom wavelengths",
      paras: [
        "Quantum teleportation transfers an unknown qubit state from one particle to another using a shared entangled pair, a joint measurement and two classical bits. The first optical demonstrations used polarisation qubits over short distances in a laboratory. The Geneva group wanted to show that the same protocol works with the time-bin qubits and fibre wavelengths that a real network would use.",
        "In early 2003 Ivan Marcikic, Hugues de Riedmatten, Wolfgang Tittel, Hugo Zbinden and Gisin posted a paper on long-distance teleportation of qubits at telecommunication wavelengths (arXiv quant-ph/0301178). The qubit to be teleported was carried by a photon at 1.3 micrometres. It was transferred onto a photon at 1.55 micrometres, one member of an entangled pair. The two laboratories were 55 m apart in a straight line, joined by 2 km of dispersion-shifted fibre to simulate a longer link.",
        "The joint measurement, called a Bell-state measurement, is the hard part with photons. With linear optics, only two of the four Bell states can be distinguished, and the group selected one outcome, the singlet state. They also tuned the source so that only about one in eight of the qubits prepared was actually teleported. These numbers show that early teleportation was heralded and probabilistic: it worked when the right detectors clicked, and the experiment knew when that happened.",
        "The key figure is the fidelity, the overlap between the input state and the output state, averaged over inputs. The paper reports a mean fidelity of (81.2 ± 2.5)%. For superposition states on the equator of the Bloch sphere the fidelity was about 85% in the best runs, and for the two basis states (82.5 ± 3)%. The worked example shows why this beats any strategy without entanglement.",
        "The experiment also demonstrated a change of wavelength during teleportation: the state entered at 1.3 micrometres and left at 1.55. In a network, memories and fibre links may operate at different wavelengths, so this kind of conversion is useful. The limits were the low rates, the short physical separation and the partial Bell measurement. Entanglement swapping, the same joint measurement applied to two entangled pairs, is the building block of the repeaters described below.",
      ],
      worked: {
        title: "Worked example: is 81.2% fidelity better than cheating?",
        steps: [
          "Without entanglement, the best Alice can do is measure her unknown qubit and send the result classically. Averaged over all pure input states, this gives a fidelity of 2/3 ≈ 66.7%.",
          "The measured mean fidelity was 81.2%, with an uncertainty of ±2.5 percentage points (from the paper).",
          "Difference from the classical limit: 81.2 − 66.7 = 14.5 percentage points.",
          "In units of the uncertainty: 14.5 ÷ 2.5 ≈ 5.8 standard deviations. The authors describe the result as six standard deviations above the limit.",
          "The best possible fidelity is 100%. The authors note that correcting for noise in Bob’s analyser gives about 85%, which they regard as the more basic figure for the teleportation itself.",
        ],
      },
    },
    {
      heading: "Trusting nothing but the statistics: Bell tests as security proofs",
      paras: [
        "Standard QKD security proofs assume that the devices behave as described: that Alice’s source prepares the states it should, that Bob’s detector measures in the bases it should, and that both live in a Hilbert space of known dimension. Real devices can deviate from their models, and attacks on QKD systems have exploited such deviations. In October 2005 Antonio Acín, Gisin and Lluís Masanes posted a paper titled From Bell’s theorem to secure quantum key distribution, published in Physical Review Letters in 2006 (DOI 10.1103/PhysRevLett.97.120405).",
        "The argument starts from a simple observation. Any QKD protocol begins with Alice and Bob making measurements and ending up with correlated classical data. The authors argue that unless that data violates some Bell inequality, it could have been produced by measurements on a separable state of larger dimension, and so no secret key can be distilled from it. A Bell violation is therefore necessary. They then went further: they gave a protocol and proved its security against any individual attack by an adversary limited only by the no-signalling principle, that is, an eavesdropper who is not even assumed to obey quantum mechanics.",
        "The University of Toronto announcement of the 2009 John Stewart Bell Prize summarised the point as showing that quantum key distribution can be secured using only observed data, without assuming that the system or even quantum mechanics is correct. This is the root of what is now called device-independent QKD. The devices are treated as black boxes with buttons and lights. If the statistics of the lights violate a Bell inequality strongly enough, the outputs must contain randomness that nobody else can predict.",
        "The limits were significant and are well known in the field. The 2005 proof covered individual attacks, a restricted class; stronger proofs against more general attacks came later, by these and other authors. Device-independent schemes also need a Bell test with no detection loophole across the link, which requires very high detection efficiency and low loss. That is much harder than the fair-sampling Bell tests of 1998 and 2008, and it is why device-independent QKD remained an experimental challenge long after the idea was clear.",
        "The paper is a good example of how Gisin’s interest in foundations fed his applied work. The University of Toronto page notes that he was among the first to recognise the importance of Bell’s work. Here, Bell’s theorem moved from a statement about reality to a tool for certifying a security property, one that does not depend on trusting the manufacturer.",
      ],
    },
    {
      heading: "Why fibre needs quantum repeaters",
      paras: [
        "All the experiments above ran into the same wall: loss. Classical telecom links handle loss with amplifiers every 50 to 100 km. A quantum signal cannot be amplified in the same way, because an amplifier would have to copy an unknown quantum state, which the no-cloning theorem forbids. The alternative, proposed in the late 1990s by Briegel, Dür, Cirac and Zoller and developed for atomic ensembles by Duan, Lukin, Cirac and Zoller, is a quantum repeater.",
        "A repeater divides the distance into shorter links. Entanglement is created on each link, stored in quantum memories at the nodes, and then joined by entanglement swapping: a Bell-state measurement at a middle node turns two short entangled pairs into one long one. Because each short link can be retried until it succeeds, and the memories hold the result while the others catch up, the total time grows much more slowly with distance than the direct-transmission time.",
        "In 2009 Nicolas Sangouard, Christoph Simon, Hugues de Riedmatten and Gisin posted a long review of repeaters built from atomic-ensemble memories, linear optics and photon counting, published in Reviews of Modern Physics, volume 83, page 33, in 2011. Its main aim was quantitative: to compare the different schemes on equal terms and ask which ones could beat direct transmission in practice. The paper treats memory efficiency, storage time and the number of modes a memory can hold as the key figures.",
        "The review’s opening numbers show the scale of the problem. Telecom fibre near 1.5 micrometres loses about 0.2 dB per km. With a source emitting ten billion photons per second, the paper notes that direct transmission would deliver about one photon per second at 500 km, 0.01 per second at 600 km, and 10^−10 per second at 1000 km, which is about one photon every 300 years. The worked example reproduces these figures.",
      ],
      worked: {
        title: "Worked example: direct transmission through fibre at 0.2 dB/km",
        steps: [
          "A loss of α dB per km over L km leaves a fraction T = 10^(−αL/10) of the light.",
          "With α = 0.2 dB/km: T = 10^(−0.02 L).",
          "At L = 1 km: T = 10^−0.02 ≈ 0.955, so about 95% gets through, matching the review.",
          "At L = 100 km: T = 10^−2. At 500 km: T = 10^−10. At 1000 km: T = 10^−20.",
          "With a source at 10 GHz (10^10 photons per second): 500 km gives 10^10 × 10^−10 = 1 photon per second; 600 km gives 10^10 × 10^−12 = 0.01 per second; 1000 km gives 10^−10 per second.",
          "At 10^−10 per second, one photon arrives every 10^10 seconds. A year is about 3.16 × 10^7 seconds, so that is about 317 years.",
          "A repeater with links of about 100 km faces a per-attempt success of about 10^−2 per link, which is small but can be retried thousands of times per second if the memories hold their states long enough.",
        ],
      },
      table: {
        caption: "Direct fibre transmission at 0.2 dB/km with a 10 GHz single-photon source (computed; anchor values quoted in Sangouard et al.)",
        head: ["Distance", "Transmission T", "Photons arriving per second", "Time per photon"],
        rows: [
          ["1 km", "0.955", "about 9.5 × 10^9", "0.1 ns"],
          ["100 km", "10^−2", "10^8", "10 ns"],
          ["200 km", "10^−4", "10^6", "1 microsecond"],
          ["500 km", "10^−10", "1", "1 second"],
          ["600 km", "10^−12", "0.01", "100 seconds"],
          ["1000 km", "10^−20", "10^−10", "about 317 years"],
        ],
      },
    },
    {
      heading: "Memories in crystals",
      paras: [
        "A repeater is only as good as its memories, and in the late 2000s the Geneva group put much of its effort there. In May 2008 Mikael Afzelius, Christoph Simon, Hugues de Riedmatten and Gisin posted a proposal for a multimode quantum memory based on atomic frequency combs. The idea uses crystals doped with rare-earth ions, whose optical absorption line is broad because each ion sits in a slightly different environment. By optical pumping, this broad line is carved into a comb of narrow, evenly spaced absorption peaks.",
        "A photon absorbed by such a comb excites all the teeth at once. Each tooth then evolves at its own frequency, so the collective excitation quickly loses its phase coherence and the light seems to vanish. But because the teeth are evenly spaced, by a frequency Δ, the phases all line up again after a time 1/Δ, and the crystal re-emits the photon as an echo. The abstract claims two attractive properties: the number of temporal modes that can be stored does not depend on the absorption depth of the material, and rare-earth-doped solids could store hundreds of modes or more, with efficiency and fidelity close to 100% in principle. These were projections in a proposal, not measured results.",
        "Multimode storage matters for repeaters because it lets a node try many times in parallel. Instead of waiting for a signal to travel to the next node and back before each new attempt, a memory that holds 100 time slots can make 100 attempts per round trip.",
        "In 2011 Christoph Clausen, Imam Usmani, Félix Bussières and co-workers including Gisin reported in Nature, volume 469, pages 508 to 511, the storage of one photon of an energy-time entangled pair in a crystal. The stored photon, at 883 nm, went into a neodymium-doped yttrium orthosilicate crystal; its partner, at the telecom wavelength of 1338 nm, travelled through 50 m of fibre to an analyser. After release from the memory, the pair still violated the CHSH inequality, with S = 2.64 ± 0.23. The memory ran at 25 ns for the main results, with an efficiency of 21% at that delay and 12% at 100 ns. The federal release describes this line of work as repeating the entanglement feat with macroscopic crystals.",
        "The numbers make the limits plain. A 25 ns memory with 21% efficiency proves the principle that entanglement survives storage in a solid, but a useful repeater needs storage times comparable to the signalling time between nodes, which for 100 km links is about half a millisecond, and efficiencies far closer to 100%. Closing that gap was the work of the following decade for many groups.",
      ],
      worked: {
        title: "Worked example: comb spacing and storage time in an atomic frequency comb",
        steps: [
          "In an atomic frequency comb with teeth spaced by Δ (in hertz), the re-emitted echo appears after a time t = 1/Δ. This follows from the rephasing argument above.",
          "For a 25 ns delay, the spacing would be Δ = 1 / (25 × 10^−9 s) = 4 × 10^7 Hz = 40 MHz.",
          "For a 200 ns delay, Δ = 1 / (200 × 10^−9 s) = 5 MHz. Longer storage needs narrower, more closely packed teeth, which in turn needs narrower individual absorption lines.",
          "Now compare with a 100 km repeater link. Light in fibre travels at about 2 × 10^8 m/s, so 100 km takes about 0.5 ms one way.",
          "0.5 ms ÷ 25 ns = 20,000. A memory working at 25 ns falls short of that requirement by a factor of about twenty thousand, which shows why the 2011 result was a proof of principle.",
          "This example uses the AFC relation for illustration; the 2011 paper’s own figures are the 25 ns operating point and the 25 to 200 ns range reported for that memory.",
        ],
      },
    },
    {
      heading: "What the work showed, what it did not, and where it led",
      paras: [
        "Taken together, the Geneva experiments established several things that are now taken for granted. Quantum key distribution can run over installed telecom fibre, not just laboratory spools. Entanglement between photons survives at least 10 to 18 km of fibre without measurable degradation. Qubits can be teleported between photons of different telecom wavelengths. Entanglement can be stored in a solid crystal and recalled. Each claim is backed by a specific paper with published numbers, collected in the table below.",
        "Several things were not shown, and the papers say so or imply it. The Bell tests did not close the detection and locality loopholes together, and they were not designed to. The speed-of-influence test bounds only a class of models, with finite speed in a frame moving slowly relative to the Earth. The early QKD links used attenuated laser pulses, so their security depended on careful treatment of multi-photon pulses and on trusting the devices. The memory and teleportation experiments worked at low efficiency and low rate.",
        "Later work built directly on these results. Device-independent QKD grew from the 2005 argument that a Bell violation is necessary for security. Repeater architectures based on atomic ensembles and multimode memories followed the 2009 review. Commercial QKD systems, including those sold by ID Quantique, grew out of the plug-and-play and fibre-engineering work. The Bell Prize announcement credits him with developing single and entangled photon sources in the telecom band and with implementing quantum communication protocols over 10 to 100 km.",
        "Gisin also wrote for a general audience. The federal release says he published the popular science book L’Impensable Hasard in 2012, a book about the genuine randomness of quantum events and how it fits with nonlocal correlations. That subject links his doctoral work on quantum and statistical physics with the experiments of his later career.",
      ],
      table: {
        caption: "Selected Geneva experiments with their published numbers",
        head: ["Year", "Experiment", "Distance or setting", "Key number"],
        rows: [
          ["1995", "QKD under Lake Geneva, Geneva to Nyon", "23 km installed fibre", "First long installed-fibre key (as described by Swiss federal release)"],
          ["1997", "Faraday-mirror QKD interferometer", "23 km installed fibre", "20 kbit key, 1.35% error rate, 99.8% visibility"],
          ["1998", "Bell test with energy-time photons", "10.9 km separation", "16 standard deviations; 95.5% net visibility"],
          ["2003", "Teleportation 1.3 to 1.55 micrometres", "55 m apart, 2 km fibre", "Fidelity (81.2 ± 2.5)%"],
          ["2008", "Speed of a hidden influence", "18.0 km, Satigny to Jussy", "More than 10^4 c if Earth speed below 10^−3 c"],
          ["2011", "Entanglement stored in a crystal", "50 m fibre to partner photon", "S = 2.64 ± 0.23; 21% efficiency at 25 ns"],
        ],
      },
    },
  ],
  keyContributions: [
    {
      title: "Quantum key distribution over installed fibre",
      year: "1995–1997",
      description:
        "His group sent a quantum key through 23 km of telecom fibre under Lake Geneva between Geneva and Nyon in 1995. A 1997 paper described a self-aligning interferometer using Faraday mirrors that needed no polarisation control, reached 99.8% visibility and produced a 20 kbit secret key over 23 km with a 1.35% error rate. This two-way design became the basis of plug-and-play QKD systems.",
    },
    {
      title: "Bell violation with photons more than 10 km apart",
      year: "1998",
      description:
        "With Tittel, Brendel and Zbinden he sent energy-time entangled photons to analysers 10.9 km apart and violated a Bell inequality by 16 standard deviations, without subtracting accidental coincidences. The net fringe visibility of 95.5% showed that fibre distances of around 10 km did not measurably weaken the entanglement. The result was published in Physical Review Letters 81, 3563.",
    },
    {
      title: "Teleportation between telecom wavelengths",
      year: "2003",
      description:
        "With Marcikic, de Riedmatten, Tittel and Zbinden he teleported time-bin qubits from 1.3 micrometre photons onto 1.55 micrometre photons, across labs 55 m apart linked by 2 km of fibre. The mean fidelity of 81.2% was about six standard deviations above the 66.7% limit for any strategy without entanglement, showing teleportation with network-ready encodings.",
    },
    {
      title: "Bell violation as the basis of key security",
      year: "2005–2006",
      description:
        "With Acín and Masanes he argued that correlated data must violate a Bell inequality to contain distillable secrecy, and gave a QKD protocol secure against individual attacks by an eavesdropper limited only by no-signalling. The Bell Prize citation summarised this as security from observed data alone, without trusting the devices or quantum mechanics. It is a foundation of device-independent QKD.",
    },
    {
      title: "Lower bound on the speed of a hidden influence",
      year: "2008",
      description:
        "With Salart, Baas, Branciard and Zbinden he ran a 24-hour Bell test between Satigny and Jussy, 18 km apart, using the Earth’s rotation to scan all possible preferred frames. If the Earth moves slower than one thousandth of light speed in that frame, any hidden influence explaining the correlations must exceed ten thousand times the speed of light.",
    },
    {
      title: "Quantum memories and repeaters",
      year: "2008–2011",
      description:
        "With Afzelius, Simon and de Riedmatten he proposed the atomic frequency comb memory for storing many temporal modes in rare-earth-doped crystals. With Sangouard, Simon and de Riedmatten he wrote the 2011 Reviews of Modern Physics survey of ensemble-based repeaters. In 2011 his group stored one photon of an entangled pair in a crystal and still violated CHSH, with S = 2.64.",
    },
  ],
  honors: [
    { year: "1982", name: "Recognition of his doctoral thesis by the Fondation Louis de Broglie" },
    { year: "2003", name: "Quantum cryptography work named by MIT Technology Review among “10 Emerging Technologies that will Change the World”" },
    { year: "2004", name: "Descartes Prize (European project IST-QuCom)" },
    { year: "2008", name: "European Research Council Advanced Grant, “Quantum Correlations”" },
    { year: "2009", name: "First John Stewart Bell Prize for Research on Fundamental Issues in Quantum Mechanics and their Applications" },
    { year: "2014", name: "Marcel Benoist Prize (Swiss Science Prize)" },
    { year: "2014", name: "QCMC award (Quantum Communication, Measurement and Computing conference)" },
    { year: "2015", name: "Volta Medal, University of Pavia" },
  ],
  publications: [
    {
      title: "Interferometry with Faraday mirrors for quantum cryptography",
      year: "1997",
      venue: "arXiv quant-ph/9703024 (Zbinden, Gautier, Gisin, Huttner, Muller, Tittel)",
      url: "https://arxiv.org/abs/quant-ph/9703024v1",
    },
    {
      title: "Violation of Bell inequalities by photons more than 10 km apart",
      year: "1998",
      venue: "Physical Review Letters 81, 3563 (Tittel, Brendel, Zbinden, Gisin)",
      url: "https://arxiv.org/abs/quant-ph/9806043",
    },
    {
      title: "Quantum cryptography",
      year: "2001",
      venue: "Reviews of Modern Physics 74, 145 (Gisin, Ribordy, Tittel, Zbinden); arXiv posting 2001",
      url: "https://arxiv.org/abs/quant-ph/0101098",
    },
    {
      title: "Long-distance teleportation of qubits at telecommunication wavelengths",
      year: "2003",
      venue: "arXiv quant-ph/0301178 (Marcikic, de Riedmatten, Tittel, Zbinden, Gisin)",
      url: "https://ar5iv.arxiv.org/html/quant-ph/0301178",
    },
    {
      title: "From Bell’s theorem to secure quantum key distribution",
      year: "2006",
      venue: "Physical Review Letters 97, 120405 (Acín, Gisin, Masanes)",
      url: "https://arxiv.org/abs/quant-ph/0510094",
    },
    {
      title: "Testing the speed of “spooky action at a distance”",
      year: "2008",
      venue: "Nature 454, 861–864 (Salart, Baas, Branciard, Gisin, Zbinden)",
      url: "https://www.nature.com/articles/nature07121",
    },
    {
      title: "Quantum repeaters based on atomic ensembles and linear optics",
      year: "2011",
      venue: "Reviews of Modern Physics 83, 33 (Sangouard, Simon, de Riedmatten, Gisin)",
      url: "https://arxiv.org/abs/0906.2699",
    },
    {
      title: "Quantum storage of photonic entanglement in a crystal",
      year: "2011",
      venue: "Nature 469, 508–511 (Clausen, Usmani, Bussières and co-authors including Gisin)",
      url: "https://www.nature.com/articles/nature09662",
    },
  ],
  legacy: [
    "Gisin’s most visible legacy is practical: quantum key distribution and entanglement distribution in standard telecom fibre. By choosing encodings that fibre does not scramble, timing rather than polarisation, and by building interferometers that compensate the fibre’s drift automatically, his group turned laboratory demonstrations into links that ran across a city and under a lake. ID Quantique, which he co-founded in 2001, carried that engineering into commercial products.",
    "His second legacy is conceptual. He treated Bell’s theorem not only as a statement about local realism but as a measurable resource. The 2008 speed test asked a sharp question about possible mechanisms behind nonlocality, and the 2005 work with Acín and Masanes turned Bell violations into a security guarantee that does not require trusting the devices. Device-independent cryptography and randomness certification grew from that line of thought.",
    "His third legacy is the long-distance programme: the analysis of what it takes to beat direct transmission with repeaters, and the development of solid-state memories that can hold many modes. The 2011 review set out comparable figures of merit for ensemble-based repeaters, and the crystal experiments showed that entanglement survives storage in a solid.",
    "Finally, the Geneva group trained many of the people who now lead quantum communication research elsewhere. Names such as Tittel, Zbinden, de Riedmatten, Simon, Sangouard, Afzelius and Branciard recur across the papers in this profile; the sources we opened do not detail their later positions, so we leave that story to their own pages.",
  ],
  misconceptions: [
    {
      myth: "Gisin invented quantum key distribution.",
      fact: "The BB84 protocol is due to Charles Bennett and Gilles Brassard in 1984. Gisin’s group is known for making QKD work over installed telecom fibre, for example the 23 km link under Lake Geneva in 1995 and the Faraday-mirror system of 1997, and for theoretical work linking security to Bell violations.",
    },
    {
      myth: "The 2008 Geneva experiment showed that information travels at least ten thousand times faster than light.",
      fact: "It showed that if the correlations were caused by a hidden influence with finite speed in some preferred frame, and the Earth moved slowly in that frame, the influence would need to exceed about 10^4 c. Entangled correlations cannot carry a signal, so no information is sent faster than light.",
    },
    {
      myth: "The 1998 test over 10.9 km closed all loopholes in Bell tests.",
      fact: "It showed that entanglement survives fibre distances of around 10 km, with a 16 standard deviation violation. Like other photonic tests of the time, it relied on a fair-sampling assumption and did not close the detection and locality loopholes together; those were closed later by other groups.",
    },
    {
      myth: "Quantum repeaters are amplifiers for quantum signals.",
      fact: "An amplifier would need to copy an unknown quantum state, which the no-cloning theorem forbids. A repeater instead creates entanglement over short links, stores it in memories and joins links by entanglement swapping, as reviewed by Sangouard, Simon, de Riedmatten and Gisin in 2011.",
    },
  ],
  faq: [
    {
      q: "Who is Nicolas Gisin?",
      a: "Nicolas Gisin is a Swiss physicist born in Geneva in 1952. He earned his PhD in physics at the University of Geneva in 1981, worked as a postdoc in Rochester and in industry, and returned in 1988 to head the optics section of Geneva’s Group of Applied Physics. His group is known for quantum cryptography over installed fibre, long-distance entanglement experiments and quantum memories. He co-founded ID Quantique in 2001 and received the first John Stewart Bell Prize in 2009.",
    },
    {
      q: "What was the Lake Geneva quantum cryptography experiment?",
      a: "In 1995 Gisin’s group transmitted a quantum cryptographic key through 23 km of telecom fibre running under Lake Geneva between Geneva and Nyon. The point was to show that QKD could work over fibre installed for ordinary telephone traffic, which drifts with temperature and stress, rather than only over laboratory spools. A 1997 paper described an improved interferometer that produced a 20 kbit key over 23 km with a 1.35% error rate.",
    },
    {
      q: "What is plug-and-play QKD?",
      a: "It is a two-way, self-compensating design in which light pulses travel along the fibre, reflect from a Faraday mirror and travel back. The Faraday mirror undoes the polarisation changes the fibre caused, and because both interfering pulses see the same fibre, most phase drifts cancel. The Geneva group’s 1997 paper reported that such an interferometer needed no alignment or polarisation control and reached 99.8% fringe visibility.",
    },
    {
      q: "How far apart were the photons in Gisin’s 1998 Bell test?",
      a: "The analysers were 10.9 km apart, connected to the source by telecom fibre. The paper reports a violation of Bell’s inequality by 16 standard deviations without subtracting accidental coincidences, and a fringe visibility of 95.5% after subtracting them. That visibility corresponds to a CHSH value of about 2.70 under the standard cosine model, comfortably above the local limit of 2. The result appeared in Physical Review Letters 81, 3563.",
    },
    {
      q: "What does the 10,000 times the speed of light result actually mean?",
      a: "The 2008 experiment between Satigny and Jussy, 18 km apart, tested models in which a hidden influence travels between entangled photons at a finite speed in some preferred frame. By recording Bell violations for 24 hours as the Earth rotated, it showed that if the Earth moves at less than one thousandth of light speed in that frame, the influence must exceed ten thousand times light speed. It does not allow faster-than-light messages.",
    },
    {
      q: "Why did the Geneva group use energy-time and time-bin photons rather than polarisation?",
      a: "Optical fibre changes the polarisation of light in ways that drift with temperature and stress, so polarisation qubits need active correction. Time-bin and energy-time encodings store information in the timing of photons, and both time slots pass through the same fibre within nanoseconds, so they see nearly the same disturbances. That makes the encoding robust over long fibre runs at the telecom wavelengths of 1.3 and 1.55 micrometres.",
    },
    {
      q: "What is device-independent QKD, and what was Gisin’s role?",
      a: "Device-independent QKD treats the devices as untrusted black boxes and draws security only from the observed statistics, specifically a Bell inequality violation. In 2005 Acín, Gisin and Masanes argued that a Bell violation is necessary for secret key and proved a protocol secure against individual attacks by an eavesdropper limited only by no-signalling. Building such systems requires Bell tests without the detection loophole, which is experimentally demanding.",
    },
    {
      q: "What did the 2003 teleportation experiment achieve?",
      a: "It teleported time-bin qubits from photons at 1.3 micrometres onto photons at 1.55 micrometres, between labs 55 m apart joined by 2 km of fibre. The mean fidelity was (81.2 ± 2.5)%, about six standard deviations above the 66.7% that any strategy without entanglement can reach. It showed teleportation with encodings and wavelengths suited to telecom networks, though at low rates and with a partial Bell measurement.",
    },
    {
      q: "What is an atomic frequency comb memory?",
      a: "It is a quantum memory proposed in 2008 by Afzelius, Simon, de Riedmatten and Gisin. The broad absorption line of a rare-earth-doped crystal is shaped into a comb of evenly spaced narrow peaks. A photon absorbed by the comb dephases and then rephases after a time set by the tooth spacing, re-emerging as an echo. The proposal claimed that the number of storable time modes does not depend on absorption depth, allowing hundreds of modes.",
    },
    {
      q: "What is ID Quantique?",
      a: "ID Quantique SA is a Geneva company that Gisin co-founded in 2001, according to the 2014 Swiss federal release, which also lists him as a board member at that time. It grew out of the university’s quantum cryptography work. Its single-photon detectors were used in the 2008 Satigny to Jussy experiment. The Constructor University page describes the company as a world leader in quantum communication technologies, which is the company’s positioning rather than an independent ranking.",
    },
    {
      q: "What prizes has Nicolas Gisin received?",
      a: "The sources we opened list the first John Stewart Bell Prize (2009), the Marcel Benoist Prize, also called the Swiss Science Prize (2014), a QCMC award (2014), the Volta Medal of the University of Pavia (2015), the Descartes Prize (2004) for the European project IST-QuCom, an ERC Advanced Grant (2008) and a second ERC Advanced Grant, the Geneva city science prize and an honorary doctorate from EPFL. Years are given only where a source states them.",
    },
  ],
  related: [
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Quantum memory", href: "/dictionary/quantum-memory" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
  ],
  relatedPeople: ["john-bell", "charles-bennett", "gilles-brassard", "artur-ekert", "sandu-popescu", "alain-aspect"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Nicolas Gisin, Group of Applied Physics, University of Geneva",
      url: "https://unige.ch/gap/qic/gisin",
      note: "Checked birth year and place (1952, Geneva), PhD at Geneva in 1981, master’s in physics and mathematics degree, Rochester postdoc, Alphatronix and software company roles, 1988 return as head of the optics section, 2009 Bell Prize and interests.",
    },
    {
      title: "Prix Marcel Benoist 2014: Swiss federal release (admin.ch PDF, 4 September 2014)",
      url: "https://www.newsd.admin.ch/newsd/message/attachments/36386.pdf",
      note: "Checked bachelor’s, master’s and PhD at Geneva, 1982 Louis de Broglie recognition, ID Quantique co-founded in 2001, 1995 23 km Geneva to Nyon key, Descartes Prize 2004, two ERC Advanced Grants, EPFL honorary doctorate, director role and the 2012 book.",
    },
    {
      title: "Constructor University: Nicolas Gisin (key people)",
      url: "https://constructor.university/directory/key-people/nicolas-gisin",
      note: "Checked “Swiss physicist”, title as professor of quantum information and communication at Geneva, advisory board role, polarisation mode dispersion technique, the 1995 lake experiment, and prizes: Marcel Benoist 2014, QCMC 2014, Volta Medal 2015, Bell Prize 2009, ERC Advanced Grant 2008.",
    },
    {
      title: "University of Toronto CQIQC: Prof. Nicolas Gisin awarded the first Bell Prize",
      url: "https://cqiqc.physics.utoronto.ca/news/recent-news/prof-nicolas-gisin-awarded-the-first-bell-prize",
      note: "Checked the 25 June 2009 announcement, the citation wording, the two cited contributions (2006 PRL with Acín and Masanes; 2008 18 km experiments) and the February 2003 MIT Technology Review listing.",
    },
    {
      title: "arXiv quant-ph/9703024: Interferometry with Faraday mirrors for quantum cryptography",
      url: "https://arxiv.org/abs/quant-ph/9703024v1",
      note: "Checked authors, 14 March 1997 submission, 23 km installed fibre, 99.8% visibility, 20 kbit key, 1.35% error rate and 0.1 photons per pulse.",
    },
    {
      title: "arXiv quant-ph/9806043: Violation of Bell inequalities by photons more than 10 km apart",
      url: "https://arxiv.org/abs/quant-ph/9806043",
      note: "Checked authors, 12 June 1998 submission, DOI to Physical Review Letters 81, 3563, 10.9 km separation, 16 standard deviations and 95.5% net visibility.",
    },
    {
      title: "arXiv quant-ph/0101098: Quantum cryptography (review)",
      url: "https://arxiv.org/abs/quant-ph/0101098",
      note: "Checked authors (Gisin, Ribordy, Tittel, Zbinden), 19 January 2001 submission and the DOI to Reviews of Modern Physics 74, 145.",
    },
    {
      title: "arXiv quant-ph/0301178 (HTML): Long-distance teleportation of qubits at telecommunication wavelengths",
      url: "https://ar5iv.arxiv.org/html/quant-ph/0301178",
      note: "Checked authors, 1.3 and 1.55 micrometre wavelengths, time-bin qubits, 55 m separation and 2 km fibre, fidelity (81.2 ± 2.5)%, the 2/3 classical limit and the one-in-eight teleportation rate.",
    },
    {
      title: "arXiv quant-ph/0510094: From Bell’s theorem to secure quantum key distribution",
      url: "https://arxiv.org/abs/quant-ph/0510094",
      note: "Checked authors (Acín, Gisin, Masanes), 13 October 2005 submission, DOI to Physical Review Letters 97, 120405, and the abstract’s claims on Bell violation and no-signalling adversaries.",
    },
    {
      title: "Nature 454, 861–864: Testing the speed of ‘spooky action at a distance’",
      url: "https://www.nature.com/articles/nature07121",
      note: "Checked journal reference, 18 km distance, 24-hour data and the bound of four orders of magnitude above light speed for Earth speeds below 10^−3 c.",
    },
    {
      title: "arXiv 0808.3316 (HTML): Testing spooky action at a distance",
      url: "https://ar5iv.arxiv.org/html/0808.3316",
      note: "Checked Satigny and Jussy, 18.0 km, 5.8 degree angle, fibre lengths, ID Quantique detectors, visibilities, 323 ps timing, dispersion figures, run lengths and the 54,000 c and 1.85 × 10^5 c bounds.",
    },
    {
      title: "arXiv 0805.4164: Multimode quantum memory based on atomic frequency combs",
      url: "https://www.arxiv.org/abs/0805.4164v1",
      note: "Checked authors, 27 May 2008 submission and the abstract’s claims on spectral shaping, multimode capacity independent of absorption depth and projected efficiency.",
    },
    {
      title: "arXiv 0906.2699: Quantum repeaters based on atomic ensembles and linear optics",
      url: "https://arxiv.org/abs/0906.2699",
      note: "Checked authors, June 2009 submission and the journal reference Rev. Mod. Phys. 83, 33 (2011). We also read the arXiv HTML full text of the same paper for the 0.2 dB/km loss figure and the direct-transmission rates at 500, 600 and 1000 km.",
    },
    {
      title: "Nature 469, 508–511: Quantum storage of photonic entanglement in a crystal",
      url: "https://www.nature.com/articles/nature09662",
      note: "Checked journal reference, first authors, 50 m fibre link for the telecom photon and the CHSH value S = 2.64 ± 0.23.",
    },
    {
      title: "arXiv 1009.0489 (HTML): Quantum storage of photonic entanglement in a crystal",
      url: "https://ar5iv.arxiv.org/html/1009.0489",
      note: "Checked that the 883 nm photon was stored and the 1338 nm photon sent through fibre, the neodymium-doped Y2SiO5 crystal, 25 ns operation, 21% and 12% efficiencies.",
    },
  ],
};
