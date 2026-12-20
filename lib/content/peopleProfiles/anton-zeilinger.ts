import type { Person } from "../people";

export const person: Person = {
  slug: "anton-zeilinger",
  name: "Anton Zeilinger",
  born: "1945",
  birthplace: "Ried im Innkreis, Upper Austria, Austria",
  nationality: "Austrian (the IQOQI Vienna biosketch calls him “an Austrian quantum physicist”)",
  field: "Experimental quantum physics: neutron interferometry, entangled photons, Bell tests, quantum teleportation and quantum communication",
  affiliations: [
    "University of Vienna (Professor of Experimental Physics 1999–2013, Professor Emeritus since 2013)",
    "Institute for Quantum Optics and Quantum Information (IQOQI) Vienna, Austrian Academy of Sciences (founding director 2004–2013, senior scientist since 2004)",
    "Austrian Academy of Sciences (President 2013–2022)",
    "University of Innsbruck (Professor of Experimental Physics 1990–1999)",
    "Vienna University of Technology and its Atominstitut (1972–1990)",
    "Massachusetts Institute of Technology (Fulbright research associate 1977–1978, visiting associate professor 1981–1983)",
  ],
  era: "experiments",
  shortBio:
    "Austrian experimental physicist whose Innsbruck and Vienna groups teleported a photon’s state in 1997, tested Bell’s theorem ever more strictly and sent quantum keys by satellite.",
  whyTheyMatter:
    "Many protocols of quantum information science began as thought experiments on paper. Zeilinger’s groups in Innsbruck and Vienna turned several of them into working optics: the teleportation of a photon’s polarisation in 1997, entanglement swapping in 1998, a three-photon test of the Greenberger–Horne–Zeilinger argument published in 2000, and Bell tests that closed the locality loophole in 1998 and the main loopholes together in 2015. His teams then carried entangled photons 144 km between two Canary Islands and, with Chinese partners, exchanged keys through the Micius satellite between China and Austria. The 2022 Nobel Prize in Physics, shared with Alain Aspect and John Clauser, cited experiments with entangled photons and pioneering quantum information science.",
  life: [
    { year: "1945", event: "Born on 20 May in Ried im Innkreis, Upper Austria." },
    { year: "1963", event: "Passes the Matura at Bundesgymnasium Wien 13 and starts physics and mathematics at the University of Vienna." },
    { year: "1971", event: "Completes a PhD at the University of Vienna under Helmut Rauch, on neutron depolarisation in dysprosium single crystals." },
    { year: "1977", event: "Spends 1977–1978 as a Fulbright research associate in the Neutron Diffraction Laboratory at MIT under Clifford G. Shull." },
    { year: "1979", event: "Completes his habilitation at the Vienna University of Technology and becomes an assistant professor at the Atominstitut." },
    { year: "1983", event: "Becomes an associate professor at the Vienna University of Technology, a post he holds until 1990." },
    { year: "1990", event: "Takes up the chair of experimental physics at the University of Innsbruck." },
    { year: "1997", event: "His Innsbruck group publishes “Experimental quantum teleportation” in Nature." },
    { year: "1998", event: "His group demonstrates entanglement swapping and a Bell test with stations 400 m apart under strict locality conditions." },
    { year: "1999", event: "Moves to the University of Vienna as Professor of Experimental Physics." },
    { year: "2004", event: "Becomes founding director of IQOQI Vienna, an institute of the Austrian Academy of Sciences." },
    { year: "2010", event: "Receives the Wolf Prize in Physics, shared with Alain Aspect and John Clauser." },
    { year: "2013", event: "Becomes Professor Emeritus in Vienna and President of the Austrian Academy of Sciences, serving until 2022." },
    { year: "2017", event: "On 29 September a videoconference between the Austrian and Chinese academies of sciences uses keys relayed by the Micius satellite." },
    { year: "2022", event: "Shares the Nobel Prize in Physics with Alain Aspect and John Clauser, receiving one third." },
  ],
  story: [
    {
      heading: "Vienna, neutrons and MIT",
      paras: [
        "Anton Zeilinger was born on 20 May 1945 in Ried im Innkreis, Upper Austria. His curriculum vitae, published by the Austrian Academy of Sciences, is the main source for the dates in this profile; the Nobel Foundation’s biographical page notes that he did not submit an autobiography. The CV records the Matura in 1963 at Bundesgymnasium Wien 13 in Vienna and studies of physics and mathematics at the University of Vienna from 1963 to 1971.",
        "His doctorate, finished in 1971 under Helmut Rauch, dealt with the depolarisation of neutrons passing through single crystals of dysprosium. A neutron has a magnetic moment tied to its spin, so a polarised neutron beam sent through a magnetic material shows how much of that single quantum property survives. From 1972 to 1979 he was a research assistant with Rauch at the Atominstitut in Vienna, and from 1974 to 1989 a part-time guest researcher at the Institut Laue-Langevin in Grenoble, France.",
        "In 1977–1978 he was a Fulbright research associate in the Neutron Diffraction Laboratory at MIT, working under Clifford G. Shull, who, as the University of Vienna’s Rudolphina magazine notes, later shared the 1994 Nobel Prize in Physics. Back in Vienna he completed his habilitation, the higher degree that qualifies a scientist to teach independently, at the Vienna University of Technology in 1979. He then held a visiting associate professorship at MIT from 1981 to 1983, an associate professorship at the Vienna University of Technology from 1983 to 1990 with regular summer research at MIT, a part-time adjunct post at Hampshire College in 1986–1989, and a stand-in chair at the Technical University of Munich in 1988–1989.",
        "Neutron work is a natural route into the foundations of quantum mechanics. Every particle has a de Broglie wavelength, Planck’s constant divided by its momentum, and a neutron interferometer splits that wave into two paths and recombines them, so the counts at the output depend on the path difference. It is single-particle interference with a massive object, and the same question, how far superposition reaches, returned later when his Vienna group sent buckyball molecules through gratings.",
      ],
    },
    {
      heading: "Three particles instead of two: the GHZ argument",
      paras: [
        "During his associate professorship at the Vienna University of Technology, Zeilinger worked with Daniel Greenberger and Michael Horne on entanglement among three particles. Both the IQOQI biosketch and Rudolphina place this work in that period, and the state now carries their initials.",
        "John Bell’s 1964 theorem is statistical. If particles carried hidden instructions fixed at the source and nothing travelled faster than light, correlations between distant measurements would stay below a limit that quantum mechanics exceeds; but the comparison is between averages, and any single run fits both views. The GHZ argument is sharper. For three particles in the right state, quantum mechanics predicts some outcomes with certainty. Under hidden instructions, three such certainties force a definite prediction for a fourth measurement, and quantum mechanics predicts the opposite, also with certainty.",
        "Testing the idea needed three entangled photons. In February 2000 Jian-Wei Pan, Dik Bouwmeester, Matthew Daniell, Harald Weinfurter and Zeilinger reported in Nature that they had measured polarisation correlations in three experiments, used them to predict a fourth under local realism, and found the fourth result agreed with quantum mechanics instead. Imperfect detectors meant the test still relied on statistics, but the conflict it exposed is more direct than in a two-particle Bell test.",
      ],
      worked: {
        title: "The GHZ sign argument, step by step",
        steps: [
          "Take three photons in the state (|HHH⟩ + |VVV⟩)/√2, where H and V are horizontal and vertical polarisation. Measure each photon in a ‘diagonal’ basis (X) or a ‘circular’ basis (Y), recording +1 or −1.",
          "Quantum mechanics predicts that the product of the three results is −1 with certainty for each of the settings XYY, YXY and YYX. (With σy|0⟩ = i|1⟩ and σy|1⟩ = −i|0⟩, XYY maps |000⟩ to −|111⟩ and |111⟩ to −|000⟩, an eigenvalue of −1.)",
          "Local hidden variables: photon k carries fixed answers x_k and y_k, each ±1. Then x₁y₂y₃ = −1, y₁x₂y₃ = −1 and y₁y₂x₃ = −1.",
          "Multiply the three equations: x₁x₂x₃ × (y₁y₂y₃)² = (−1)³ = −1. Each y squared is +1, so local hidden variables require x₁x₂x₃ = −1 for the setting XXX.",
          "Quantum mechanics predicts x₁x₂x₃ = +1 with certainty for XXX, because XXX simply swaps |000⟩ and |111⟩.",
          "The two pictures make opposite definite predictions for the fourth setting. The 2000 experiment measured all four, and the fourth sided with quantum mechanics.",
        ],
      },
    },
    {
      heading: "Innsbruck, 1990–1999: a photon toolkit",
      paras: [
        "In 1990 Zeilinger became Professor of Experimental Physics at the University of Innsbruck. The IQOQI biosketch lists the main lines of work there: quantum teleportation, quantum cryptography, and entanglement of three and four photons. His CV adds an international chair at the Collège de France in 1995 and the presidency of the Austrian Physical Society in 1997–1998.",
        "The workhorse was a source of entangled photon pairs. The Nobel Foundation’s popular account describes it simply: a laser shines on a special crystal, which occasionally turns one photon into two whose polarisations are entangled. The 1997 teleportation paper used type II down-conversion, in which the photons emerge on two rings of light; at the points where the rings intersect, the paper notes, the polarisations are undefined and the pair is entangled.",
        "The second tool is the beam splitter as an entanglement analyser. When two photons that cannot be told apart meet at a half-silvered mirror, for the Bell state called ψ⁻ they leave by different output ports, so one click at each output signals that the pair was projected onto ψ⁻. The other three Bell states cannot be separated this way with linear optics alone. The third tool is timing: a pulsed ultraviolet laser and coincidence counting, in which several detectors must click within a short window. Each extra photon makes such events rarer, which is why working with three and four photons was the real achievement behind teleportation, swapping and the GHZ test.",
      ],
    },
    {
      heading: "Teleporting a photon’s polarisation in 1997",
      paras: [
        "Quantum teleportation was proposed by Charles Bennett and colleagues in 1993, as the Innsbruck paper cites. It moves an unknown quantum state from one particle to a distant one without sending the particle and without anyone learning the state. It needs an entangled pair shared by Alice and Bob, a Bell-state measurement by Alice on her half of the pair and the input particle, and a classical message from Alice to Bob.",
        "“Experimental quantum teleportation”, by Dik Bouwmeester, Jian-Wei Pan, Klaus Mattle, Manfred Eibl, Harald Weinfurter and Zeilinger, appeared in Nature volume 390 in 1997. Ultraviolet pulses of 200 femtoseconds at 76 MHz passed a down-conversion crystal and created the entangled photons 2 and 3. After retroflection, the pulse passed the crystal again and created a second pair: photon 1, prepared in the polarisation to be teleported, and photon 4, a trigger showing that photon 1 was on its way.",
        "Alice combined photons 1 and 2 on a beam splitter. The photons had a wavelength of 788 nm and a coherence time of about 520 fs, longer than the pump pulse, so once the retroflection mirror was placed correctly they could not be told apart by arrival time. A coincidence between Alice’s two detectors identified ψ⁻, which happens in a quarter of cases; then photon 3 should carry photon 1’s polarisation with no correction needed.",
        "For an input at +45°, Bob’s −45° detector should go silent whenever Alice registers ψ⁻. The group saw this dip in the three-fold coincidence rate and repeated the test for other inputs. A four-fold check that also used the trigger photon gave 70% ± 3% visibility for +45° and +90° inputs without background subtraction. The table lists the three-fold results.",
      ],
      table: {
        caption: "Three-fold teleportation visibilities reported by the Innsbruck group (background subtracted), by input polarisation",
        head: ["Input polarisation", "Visibility"],
        rows: [
          ["+45°", "0.63 ± 0.02"],
          ["−45°", "0.64 ± 0.02"],
          ["0° (horizontal)", "0.66 ± 0.02"],
          ["90° (vertical)", "0.61 ± 0.02"],
          ["Circular", "0.57 ± 0.02"],
        ],
      },
    },
    {
      heading: "What the 1997 experiment did and did not show",
      paras: [
        "Nothing travelled instantly. Bob’s photon carried the input polarisation only in runs where Alice detected ψ⁻, and Bob could know which runs those were only from an ordinary signal limited by the speed of light; on its own his photon looks unpolarised. The Nobel Foundation’s popular account stresses the other half of the bargain: the original state is destroyed at the source, so the state is transferred, never copied.",
        "The demonstration also had clear limits. Spurious three-fold coincidences made up 68% ± 1% of the measured events and were subtracted before the visibilities in the table were computed. The four-fold measurement avoided that subtraction but post-selected on the trigger photon. Alice’s analyser recognised one Bell state out of four, so three quarters of attempts were discarded. And the paper gives no separation between Alice and Bob: it was a laboratory experiment, with the authors citing other work in which entanglement survived over about 10 km.",
        "A fair test of a teleportation result is whether it beats the best classical strategy, in which Alice measures the input and tells Bob what she saw. For completely unknown polarisations that strategy averages a fidelity of 2/3, a standard result of quantum information theory. The paper reports visibilities, not fidelities, so the worked example uses a simple model of our own to compare. The authors called teleportation “a critical ingredient for quantum computation networks”, and it did become a basic operation of quantum networking.",
      ],
      worked: {
        title: "From reported visibility to a rough fidelity",
        steps: [
          "Model: the teleported photon has the correct polarisation with weight V and is completely random with weight 1 − V, where V is the visibility (the paper equates it with the degree of polarisation).",
          "A random photon matches the target half the time, so F = V + (1 − V)/2 = (1 + V)/2.",
          "Four-fold result, no background subtraction: V = 0.70 gives F = 0.85. Three-fold result for +45°: V = 0.63 gives F ≈ 0.82.",
          "Both exceed the classical benchmark of 2/3 ≈ 0.667 under this model, which ignores errors that are not random noise.",
        ],
      },
    },
    {
      heading: "Entanglement swapping and the repeater idea",
      paras: [
        "A year after teleportation, the group carried out entanglement swapping; the Nobel Foundation dates the first demonstration by Zeilinger’s group to 1998. Two independent sources each produce an entangled pair. One photon from each pair goes to a Bell-state measurement. When it succeeds, the two remaining photons, which came from different sources and never met, are entangled with each other.",
        "Swapping is teleportation applied to half of an entangled pair: instead of a single photon’s polarisation, what is teleported is the entanglement that photon shared with a distant partner. It shows that entanglement does not require particles to have interacted or shared a source; a measurement made elsewhere can create it.",
        "Its practical value, which the Nobel popular account spells out, is distance. Light in fibre is lost along the way, and a classical amplifier would destroy entanglement. Swapping offers another route: split a long link into short segments, entangle each segment, and join them by swapping at the junctions. This is the core of the quantum repeater idea. Working repeaters also need quantum memories and entanglement purification, neither part of the 1998 experiment, and photonic swapping inherits the one-in-four success rate of a linear-optics Bell measurement. The Nobel Foundation also describes Zeilinger and colleagues as “the first to explore” systems of more than two entangled particles, the same multi-photon techniques that made the GHZ test possible.",
      ],
    },
    {
      heading: "Closing the locality loophole at Innsbruck, 1998",
      paras: [
        "The locality loophole asks whether the setting chosen at one station, or its result, could have reached the other station in time to influence it. Gregor Weihs, Thomas Jennewein, Christoph Simon, Harald Weinfurter and Zeilinger built on the approach of Alain Aspect and colleagues and described their 1998 experiment, published in Physical Review Letters volume 81, as the first test to fully enforce locality.",
        "They used three measures. The two stations stood 400 m apart on the Innsbruck campus, linked to the central source by 500 m fibres. Each station chose its analyser setting with its own fast physical random number generator, able to toggle at up to 500 MHz and sampled at 10 MHz. And each recorded results with its own clock, so the data were compared only afterwards.",
        "The photon pairs had a wavelength of 702 nm. In a 10-second run the group collected 14,700 coincidences and found S = 2.73 ± 0.02; local realism requires S ≤ 2, and quantum mechanics allows at most 2√2 ≈ 2.83. The paper reports a violation of 30 standard deviations, counting statistical errors only. Detection was not addressed: only some photons were detected, so the analysis assumed the detected pairs were a fair sample. Closing that loophole at the same time took until 2015.",
      ],
      worked: {
        title: "Was there time for a signal? The 1998 timing budget",
        steps: [
          "Light covers 400 m in 400 / (3.0 × 10⁸ m/s) ≈ 1.33 × 10⁻⁶ s, about 1.3 µs, the figure the paper uses.",
          "Delay from random number generator to completed measurement: 75 ns, plus a 25 ns safety margin, so 100 ns in all.",
          "100 ns is under a tenth of 1.3 µs: each setting was chosen and its photon measured long before a light-speed signal from the other station could arrive.",
          "Statistics: (2.73 − 2) / 0.02 = 36.5 using the rounded error bar; the paper quotes 30 standard deviations. Either way chance cannot explain the result.",
        ],
      },
    },
    {
      heading: "Vienna from 1999: molecules, gates and a new institute",
      paras: [
        "In 1999 Zeilinger moved to the University of Vienna as Professor of Experimental Physics, a post he held until becoming emeritus in 2013. The IQOQI biosketch names the early Vienna themes: interference of large molecules “starting with buckyballs”, further tests of nonlocality, and the first quantum gates. A buckyball is 60 carbon atoms, 720 atomic mass units; at an illustrative 200 m/s its de Broglie wavelength is h/(mv) ≈ 2.8 picometres, smaller than the molecule itself, which is why seeing its interference took very fine gratings.",
        "In 2004 the Austrian Academy of Sciences set up the Institute for Quantum Optics and Quantum Information (IQOQI) in Vienna, with Zeilinger as founding director until 2013; he remains a senior scientist there, and the Nobel facts page lists both the University of Vienna and IQOQI Vienna as his affiliations at the time of the prize. The biosketch lists the institute’s themes under him as Bell tests using cosmic randomness, satellite-based quantum communication and new optical communication methods. Rudolphina puts his team at about 200 people worldwide.",
        "The CV also lists him as Dean of the Faculty of Physics in Vienna from 2006 to 2009, initiator of the Institute of Science and Technology Austria between 2002 and 2006 and vice chair of its board of trustees from 2006 to 2016, and author of more than 550 publications.",
      ],
    },
    {
      heading: "From one island to another: entanglement over 144 km",
      paras: [
        "To test whether entanglement survives the distances of space links, a team including Zeilinger built a free-space link between two Canary Islands. Their preprint, posted in July 2006 by Rupert Ursin and 17 co-authors, describes a source on La Palma at 2,400 m altitude sending one photon of each pair to the European Space Agency’s Optical Ground Station on Tenerife, also at 2,400 m, while the partner photon was measured locally.",
        "The source made 710 nm pairs at a 249 MHz repetition rate, giving about 145,000 local coincidences per second. After one photon crossed 144 km of air into the station’s 1 m telescope, 20 to 40 coincidences per second remained. Over 221 seconds the team collected 7,058 coincidences and measured S = 2.508 ± 0.037, more than 13 standard deviations above the local bound. Using 789 coincidences from 75 seconds, they also produced an entanglement-based key: 417 raw bits with 20 errors, distilled to 178 secure bits.",
        "The authors judged 144 km to be near the limit for ground-based free-space links and argued that longer distances would need aircraft or satellites, noting that the International Space Station passes about 400 km from the ground station at its closest.",
      ],
      worked: {
        title: "Where did the photons go? The Canary Islands loss budget",
        steps: [
          "A loss of L decibels means a fraction 10^(−L/10) of photons survives.",
          "The paper’s breakdown: atmosphere 8–12 dB, beam spreading 10–16 dB, optics 2 dB, detector efficiency (about 25%) about 6 dB. Totals: 8 + 10 + 2 + 6 = 26 dB at best, 12 + 16 + 2 + 6 = 36 dB at worst.",
          "Atmosphere check: the paper expects about 0.07 dB per km, and 0.07 × 144 ≈ 10.1 dB, inside the 8–12 dB range.",
          "26 dB means 10^(−2.6) ≈ 1 photon in 400 survives; 36 dB means about 1 in 4,000. The paper’s measured link efficiency, about −25 dB at best and −30 dB typically, means 1 in about 316 and 1 in 1,000.",
          "Key check: 20 / 417 ≈ 4.8%, the reported error rate, and 178 / 417 ≈ 43% of the raw key survived error correction and privacy amplification.",
        ],
      },
    },
    {
      heading: "A Bell test without the major loopholes, Vienna 2015",
      paras: [
        "Closing the locality and detection loopholes in one experiment was the next goal. “Significant-loophole-free test of Bell’s theorem with entangled photons”, posted in November 2015 by Marissa Giustina and 21 co-authors including Zeilinger, and published in Physical Review Letters volume 115, describes an experiment in the sub-basement of the Hofburg in Vienna, with stations about 58 m apart and the source about 29 m from each.",
        "For detection, the team used transition-edge sensors, superconducting detectors held near 100 millikelvin, and reached heralding efficiencies of about 78.6% and 76.2% including all losses. They tested a Clauser–Horne–Eberhard inequality, which needs one detector per station. For locality, each station’s random number generator drew its bits from the phase of light randomised by spontaneous emission and produced a setting in about 26 ns, with reported margins of about 4 ns against the distant measurement and 7 ns against the pair’s emission. Over about 3,510 seconds the probability that local realism produced the data was at most 3.74 × 10⁻³¹, which the authors compare to 11.5 standard deviations.",
        "A residual assumption remains: that the setting generators and the source share no hidden common cause in their past. The Nobel popular account notes that one of Zeilinger’s experiments used signals from distant galaxies to choose the settings, pushing any such cause far back in time.",
      ],
      table: {
        caption: "Three Bell tests by Zeilinger’s groups, from the papers’ own figures",
        head: ["Experiment", "Separation", "Result", "Loopholes addressed"],
        rows: [
          ["Innsbruck, 1998", "400 m", "S = 2.73 ± 0.02; 30 standard deviations", "Locality (fast random settings, independent recording)"],
          ["La Palma to Tenerife, 2006 preprint", "144 km", "S = 2.508 ± 0.037; more than 13 standard deviations", "Distance test; fair sampling still assumed"],
          ["Vienna Hofburg, 2015", "about 58 m", "p ≤ 3.74 × 10⁻³¹ (about 11.5 standard deviations)", "Locality and detection together"],
        ],
      },
    },
    {
      heading: "Keys from orbit: the Micius link between China and Austria",
      paras: [
        "The Canary Islands paper argued that satellite quantum communication was feasible; the satellite that did it for Zeilinger’s group was Chinese. The paper “Satellite-relayed intercontinental quantum network”, posted in January 2018 by Sheng-Kai Liao and 35 co-authors including Zeilinger, with Jian-Wei Pan as last author, says Micius was launched in August 2016 into a sun-synchronous orbit about 500 km up, circling every 94 minutes.",
        "Micius ran decoy-state quantum key distribution with ground stations at Xinglong near Beijing, Nanshan near Urumqi, and Graz in Austria. At typical distances of about 1,000 km it delivered sifted key at about 3 kilobits per second, rising to about 9 at 600 km, with error rates of 1.0% to 2.4%. Xinglong and Graz are 7,600 km apart, so the satellite held one key with each and broadcast their bitwise XOR, from which each station could recover the other’s key. The shared keys protected one-time-pad transfers of pictures of Micius and of Erwin Schrödinger, and on 29 September 2017 a 75-minute videoconference between the Chinese and Austrian academies of sciences.",
        "The paper states the limit plainly: because the satellite computes the XOR, it knows both keys, and “we have to trust the satellite itself”. Micius was a trusted relay, not an end-to-end quantum link, and the authors point to entanglement-based schemes to remove that trust.",
      ],
      table: {
        caption: "Micius passes over Xinglong reported in the 2018 paper",
        head: ["Pass date", "Sifted key", "Error rate", "Final key"],
        rows: [
          ["4 June 2017", "279 kb", "1.2%", "61 kb"],
          ["15 June 2017", "609 kb", "1.1%", "141 kb"],
          ["24 June 2017", "848 kb", "1.1%", "198 kb"],
        ],
      },
      worked: {
        title: "How much quantum key did the 2017 videoconference use?",
        steps: [
          "The call used AES-128 encryption, with a fresh 128-bit seed from the quantum key every second for 75 minutes.",
          "75 × 60 = 4,500 s, so 128 × 4,500 = 576,000 bits, or 72,000 bytes. The paper reports about 70 kB of key consumed.",
          "About 2 GB of data in 4,500 s is 2 × 10⁹ × 8 / 4,500 ≈ 3.6 megabits per second, so each 128-bit seed protected about 3.6 million bits, which is why AES rather than a one-time pad was used.",
          "Yield: on the 24 June pass, 198 / 848 ≈ 23% of the sifted key survived as final key.",
        ],
      },
    },
    {
      heading: "Academy president and the 2022 prize",
      paras: [
        "In 2013 Zeilinger became Professor Emeritus and President of the Austrian Academy of Sciences, serving until 2022. His CV lists projects outside the laboratory: the creation of IST Austria in 2006, a student academy in Traunkirchen founded in 2009 and led by him until 2022, and the academy’s “Exile and Excellence” initiative in 2016. It also lists visiting posts, among them a Senior Humboldt Fellowship in Berlin from 2001 to 2004 and an Einstein visiting professorship at the University of Science and Technology of China in 2016.",
        "The 2022 Nobel Prize in Physics went jointly to Alain Aspect, John Clauser and Zeilinger “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”, each receiving one third of 10 million Swedish kronor. Rudolphina records his Nobel lecture, “A Voyage through Quantum Wonderland”, on 8 December 2022, and the award ceremony in the Stockholm Concert Hall on 10 December, when he was 77.",
        "Asked at a 2022 press conference what his research was good for, he answered, as the university reported: “I can very proudly tell you: This is not good for anything. I only do it out of curiosity.” Teleportation, swapping and the GHZ tests began as questions about what quantum mechanics allows; the uses in secure keys and networks followed from the answers.",
      ],
    },
    {
      heading: "Limits and where the field stands",
      paras: [
        "Some limits run through all of this work. Beam-splitter Bell measurements succeed in only a fraction of attempts. Multi-photon experiments depend on rare coincidences, so rates fall steeply with each extra photon. Free-space links lose most photons to the air and to beam spreading, as the 26 to 36 dB budget of the Canary Islands link shows. And the Micius intercontinental key relied on a trusted satellite.",
        "Bell tests have their own fine print. The 2015 Vienna test addressed locality and detection together, but the common-cause assumption can only be pushed back in time, for instance by letting light from distant galaxies pick the settings, never removed outright. The Nobel Foundation’s account summarises what the programme as a whole supports: the quantum view that chance decides the outcome, rather than hidden properties fixed in advance.",
        "On the state of the field, the same account notes that entangled photons have been demonstrated through tens of kilometres of optical fibre and between a satellite and a ground station, and describes the laureates’ work as a foundation for quantum computation, networks and encryption. Those are directions of research, not a finished quantum internet. The building blocks Zeilinger’s groups first showed, teleportation, swapping, multi-particle entanglement and entanglement-based keys, are what a first course on quantum networking now teaches.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Experimental quantum teleportation",
      year: "1997",
      description:
        "With Bouwmeester, Pan, Mattle, Eibl and Weinfurter at Innsbruck, he reported the transfer of a photon’s polarisation to a second photon through a shared entangled pair and a beam-splitter Bell measurement. The analyser recognised one Bell state out of four, so the scheme worked in 25% of attempts. Tested inputs included ±45°, 0°, 90° and circular polarisation, with four-fold visibilities of 70% ± 3% for two non-orthogonal states without background subtraction. The paper was published in Nature volume 390.",
    },
    {
      title: "Entanglement swapping",
      year: "1998",
      description:
        "His group entangled two photons that came from independent sources and never interacted, by performing a Bell-state measurement on their two partners. The Nobel Foundation credits this 1998 result to his group and explains its value for networks: swapping lets entanglement be joined across segments of a long link instead of sending one photon all the way. It is the basic operation behind proposed quantum repeaters, which also need memories and purification not present in the first experiment.",
    },
    {
      title: "GHZ entanglement and its experimental test",
      year: "2000",
      description:
        "With Greenberger and Horne he developed the three-particle argument now called GHZ, in which local hidden variables and quantum mechanics give opposite definite predictions for one measurement. In 2000 Pan, Bouwmeester, Daniell, Weinfurter and Zeilinger used three entangled photons to measure three polarisation correlations, derived the local-realist prediction for a fourth, and found the fourth result agreed with quantum mechanics. The paper appeared in Nature volume 403.",
    },
    {
      title: "Bell test under strict locality conditions",
      year: "1998",
      description:
        "With Weihs, Jennewein, Simon and Weinfurter he placed two stations 400 m apart at Innsbruck, about 1.3 µs apart at light speed, and chose each analyser setting with an independent fast random number generator within about 100 ns. Each station logged its own data. The run gave S = 2.73 ± 0.02 against the local bound of 2, a violation of 30 standard deviations, with fair sampling of detected photons still assumed.",
    },
    {
      title: "Entanglement and quantum keys over 144 km of free space",
      year: "2006",
      description:
        "A team including Zeilinger sent one photon of each entangled pair from La Palma to ESA’s Optical Ground Station on Tenerife, 144 km away. Despite link losses of about 25 to 30 dB, they measured S = 2.508 ± 0.037 and distilled a 178-bit secure key from 417 raw bits with a 4.8% error rate. The authors presented the link as a test of conditions expected for satellite quantum communication.",
    },
    {
      title: "Bell test closing locality and detection loopholes together",
      year: "2015",
      description:
        "Working in the Hofburg in Vienna, Giustina, Zeilinger and colleagues combined superconducting transition-edge detectors with heralding efficiencies near 77–79%, fast random settings generated in about 26 ns, and stations 58 m apart. Using a Clauser–Horne–Eberhard inequality, they bounded the probability that local realism produced the data at 3.74 × 10⁻³¹ or less, which they compare to 11.5 standard deviations.",
    },
    {
      title: "Satellite-relayed key exchange between China and Austria",
      year: "2017",
      description:
        "As a co-author in a 36-author team whose last author was Jian-Wei Pan, Zeilinger took part in work that used the Micius satellite to establish keys with stations in Xinglong and Graz, 7,600 km apart. The keys protected picture transfers and a 75-minute videoconference between the two national academies on 29 September 2017. The satellite acted as a trusted relay, a limitation the authors state openly.",
    },
  ],
  honors: [
    { year: "1975", name: "Prize of the City of Vienna for Young Scientists" },
    { year: "1995", name: "Prix Vinci d’Excellence, Fondation LVMH" },
    { year: "1996", name: "Austrian Scientist of the Year" },
    { year: "1997", name: "European Optics Prize" },
    { year: "2001", name: "Order Pour le Mérite for Sciences and Arts, Germany" },
    { year: "2005", name: "King Faisal Prize" },
    { year: "2005", name: "Descartes Prize of the European Commission" },
    { year: "2005", name: "Wilhelm Exner Medal" },
    { year: "2007", name: "Quantum Electronics Prize, European Physical Society" },
    { year: "2008", name: "Inaugural Isaac Newton Medal, Institute of Physics" },
    { year: "2010", name: "Wolf Prize in Physics (shared with Alain Aspect and John Clauser)" },
    { year: "2014", name: "Foreign Member, US National Academy of Sciences" },
    { year: "2016", name: "Willis E. Lamb Award for Laser Science and Quantum Optics" },
    { year: "2017", name: "John Stewart Bell Prize" },
    { year: "2019", name: "Micius Quantum Prize" },
    { year: "2019", name: "Foreign Member, Chinese Academy of Sciences" },
    { year: "2022", name: "Nobel Prize in Physics (one third, shared with Alain Aspect and John Clauser)" },
    { year: "2024", name: "Honorary Citizen of the City of Vienna" },
  ],
  publications: [
    {
      title: "Experimental quantum teleportation (Bouwmeester, Pan, Mattle, Eibl, Weinfurter, Zeilinger)",
      year: "1997",
      venue: "Nature 390, 575–579",
      url: "https://www.doi.org/10.1038/37539",
    },
    {
      title: "Violation of Bell’s inequality under strict Einstein locality conditions (Weihs, Jennewein, Simon, Weinfurter, Zeilinger)",
      year: "1998",
      venue: "Physical Review Letters 81, 5039 (arXiv:quant-ph/9810080)",
      url: "https://arxiv.org/abs/quant-ph/9810080",
    },
    {
      title: "Experimental test of quantum nonlocality in three-photon Greenberger–Horne–Zeilinger entanglement (Pan, Bouwmeester, Daniell, Weinfurter, Zeilinger)",
      year: "2000",
      venue: "Nature 403, 515–519",
      url: "https://ideas.repec.org/a/nat/nature/v403y2000i6769d10.1038_35000514.html",
    },
    {
      title: "Free-space distribution of entanglement and single photons over 144 km (Ursin et al.)",
      year: "2006",
      venue: "arXiv:quant-ph/0607182; journal version DOI 10.1038/nphys629",
      url: "https://arxiv.org/abs/quant-ph/0607182v2",
    },
    {
      title: "Significant-loophole-free test of Bell’s theorem with entangled photons (Giustina et al.)",
      year: "2015",
      venue: "Physical Review Letters 115, 250401 (arXiv:1511.03190)",
      url: "https://arxiv.org/abs/1511.03190v2",
    },
    {
      title: "Satellite-relayed intercontinental quantum network (Liao et al.)",
      year: "2018",
      venue: "Physical Review Letters 120, 030501 (arXiv:1801.04418)",
      url: "https://arxiv.org/abs/1801.04418",
    },
  ],
  legacy: [
    "Zeilinger’s groups showed that the protocols of quantum information theory could be built with photons, beam splitters and coincidence counters. Teleportation in 1997, swapping in 1998 and the three-photon GHZ test in 2000 all came from the same Innsbruck toolkit of pulsed down-conversion sources and two-photon interference. Those operations are now taught as the standard primitives of quantum networking, and their first demonstrations are the reference points against which later, more efficient versions are measured.",
    "In tests of Bell’s theorem, his work runs from the 1998 Innsbruck experiment, which enforced locality with fast random settings, to the 2015 Vienna experiment, which closed the locality and detection loopholes together, and to tests that let cosmic light choose the settings. The Nobel Foundation’s 2022 prize motivation names both strands, the violation of Bell inequalities and the founding of quantum information science, in the same sentence.",
    "His experiments also moved entanglement out of the laboratory: between La Palma and Tenerife in work posted in 2006, and through the Micius satellite between China and Austria in 2017. The 2018 paper is explicit that the intercontinental key relied on a trusted satellite, and it names entanglement-based links as the next step.",
    "Beyond research, he shaped Austrian science institutions: as founding director of IQOQI Vienna from 2004 to 2013, as an initiator of IST Austria, as Dean of Physics in Vienna, and as President of the Austrian Academy of Sciences from 2013 to 2022. Several co-authors recur across the papers cited in this profile: Harald Weinfurter appears on the 1997, 1998, 2000 and 2006 papers, Jian-Wei Pan on the 1997, 2000 and 2018 papers, and Rupert Ursin on the 2006, 2015 and 2018 papers.",
  ],
  misconceptions: [
    {
      myth: "Quantum teleportation sends matter or information faster than light.",
      fact: "Only a quantum state is transferred, and the receiver cannot use it until a classical message, limited by the speed of light, reports the sender’s Bell measurement result. In the 1997 experiment the protocol succeeded in one quarter of attempts, and the original photon’s state was destroyed in the process, as the Nobel Foundation’s popular account notes.",
    },
    {
      myth: "Zeilinger’s 1997 experiment teleported a photon across a city or a long distance.",
      fact: "The Nature paper describes a laboratory experiment in Innsbruck and reports no separation between Alice and Bob. Longer distances came later, for example the 144 km Canary Islands link described in a 2006 preprint, where one photon of each pair crossed open air between two islands.",
    },
    {
      myth: "The Micius link between China and Austria was a fully quantum, end-to-end secure channel.",
      fact: "The 2018 paper describes a trusted-relay scheme: the satellite held keys with each ground station and broadcast their XOR, so it knew both keys. The authors write that “we have to trust the satellite itself” and point to entanglement-based methods for removing that trust.",
    },
    {
      myth: "Zeilinger won the Nobel Prize for inventing quantum teleportation.",
      fact: "Teleportation was proposed theoretically by Bennett and colleagues in 1993, as the Innsbruck paper cites. The 2022 prize cited experiments with entangled photons that established the violation of Bell inequalities and pioneered quantum information science, shared equally with Alain Aspect and John Clauser.",
    },
  ],
  faq: [
    {
      q: "Who is Anton Zeilinger?",
      a: "Anton Zeilinger is an experimental physicist, born on 20 May 1945 in Ried im Innkreis, Austria, whom the IQOQI Vienna biosketch calls an Austrian quantum physicist. He trained in neutron physics in Vienna, led the experimental physics chair at Innsbruck from 1990 to 1999 and at the University of Vienna from 1999 to 2013, and was founding director of IQOQI Vienna from 2004 to 2013. He was President of the Austrian Academy of Sciences from 2013 to 2022 and shared the 2022 Nobel Prize in Physics.",
    },
    {
      q: "What did the 2022 Nobel Prize recognise?",
      a: "The prize went jointly to Alain Aspect, John Clauser and Anton Zeilinger “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”. Each received one third. The Nobel Foundation’s popular account highlights, for Zeilinger, Bell tests with random setting choices, including one steered by signals from distant galaxies, the first quantum teleportation in 1997, the first entanglement swapping in 1998, and early work with systems of more than two entangled particles.",
    },
    {
      q: "What exactly was teleported in 1997?",
      a: "The polarisation state of a single photon. In the Innsbruck experiment, an input photon and one photon of an entangled pair were combined on a beam splitter. When the two detectors behind it clicked together, identifying the Bell state ψ⁻, the other photon of the pair took on the input photon’s polarisation. The team tested inputs at +45°, −45°, 0°, 90° and circular polarisation. No matter moved from Alice to Bob; only the state did, and only in the quarter of attempts where the ψ⁻ outcome occurred.",
    },
    {
      q: "What is the GHZ state?",
      a: "It is an entangled state of three or more particles, named after Daniel Greenberger, Michael Horne and Anton Zeilinger, who worked on it while Zeilinger was at the Vienna University of Technology in the 1980s. For three photons, quantum mechanics predicts certain correlations with certainty. Assuming local hidden variables, three of those certainties force a definite prediction for a fourth measurement that quantum mechanics contradicts. A 2000 Nature paper by Pan, Bouwmeester, Daniell, Weinfurter and Zeilinger tested this with three entangled photons and found agreement with quantum mechanics.",
    },
    {
      q: "What is the locality loophole and how did the 1998 Innsbruck test address it?",
      a: "A Bell test assumes that the setting or result at one station cannot influence the other station. If the settings were fixed in advance or chosen slowly, a hidden signal could in principle coordinate the results. The 1998 Innsbruck experiment placed the stations 400 m apart, about 1.3 µs at light speed, chose each setting with its own fast random number generator, completed each measurement within about 100 ns, and recorded the data independently at each station. It measured S = 2.73 ± 0.02 against the local bound of 2.",
    },
    {
      q: "What made the 2015 Vienna Bell test different?",
      a: "It closed the locality and detection loopholes in the same experiment. Superconducting transition-edge detectors gave heralding efficiencies of about 78.6% and 76.2%, high enough that fair sampling no longer had to be assumed, while random settings generated in about 26 ns and a 58 m separation kept the stations causally separate. The team reported that the probability of local realism producing the data was at most 3.74 × 10⁻³¹. The experiment ran in the sub-basement of the Hofburg in Vienna.",
    },
    {
      q: "How far did Zeilinger’s groups send entangled photons?",
      a: "In the 1998 Innsbruck Bell test the two stations were 400 m apart. The longest ground link in this profile’s sources is 144 km between La Palma and Tenerife, in work posted in 2006, where one photon of each pair crossed open air to a 1 m telescope; the 2015 Vienna test used only 58 m because its aim was closing loopholes, not distance. In the 2017 Micius work the satellite was typically about 1,000 km from a ground station, and the keys it relayed linked stations 7,600 km apart, though that scheme used trusted-relay key distribution rather than distributing entanglement between the two continents.",
    },
    {
      q: "What was the Micius videoconference?",
      a: "On 29 September 2017 the Chinese and Austrian academies of sciences held a 75-minute videoconference protected with keys from the Micius satellite. The quantum key was used to refresh a 128-bit AES key every second, consuming about 70 kB of key for about 2 GB of video data. A 280 km fibre linked the Xinglong ground station to the venue in Beijing. Because the satellite combined both keys itself, it had to be trusted, as the 2018 paper states.",
    },
    {
      q: "What was his role at the Austrian Academy of Sciences?",
      a: "He became a corresponding member of the Austrian Academy of Sciences in 1994 and a full member in 1998. From 2004 to 2013 he was founding director of the academy’s Institute for Quantum Optics and Quantum Information in Vienna, where he remains a senior scientist. From 2013 to 2022 he was the academy’s president. His CV also credits him with initiating the academy’s “Exile and Excellence” project in 2016.",
    },
  ],
  famousQuote: {
    text: "I can very proudly tell you: This is not good for anything. I only do it out of curiosity.",
    source: "Press conference in 2022, as reported by the University of Vienna’s Rudolphina magazine",
  },
  related: [
    { label: "Quantum teleportation (dictionary)", href: "/dictionary/quantum-teleportation" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "GHZ and W states", href: "/learn/ghz-and-w-states" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Satellite QKD", href: "/dictionary/satellite-qkd" },
    { label: "E91 protocol", href: "/algorithms/e91-protocol" },
    { label: "Quantum networking fundamentals", href: "/learn/quantum-networking-fundamentals" },
  ],
  relatedPeople: ["alain-aspect", "john-clauser", "jian-wei-pan", "daniel-greenberger", "charles-bennett", "john-bell"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Anton Zeilinger: facts (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2022/zeilinger/facts/",
      note: "Nobel facts page: birth date and place (20 May 1945, Ried im Innkreis, Austria), affiliations at the time of the award (University of Vienna and IQOQI Vienna), prize motivation and one-third share.",
    },
    {
      title: "The Nobel Prize in Physics 2022: popular information (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      note: "PhD 1971 in Vienna; laser-and-crystal photon source; random settings and galaxy-steered settings; first teleportation 1997 and its destruction of the original state; entanglement swapping 1998 and its use for distance; ‘first to explore’ multi-particle entanglement; fibre and satellite demonstrations.",
    },
    {
      title: "Curriculum vitae of Anton Zeilinger (Austrian Academy of Sciences, IQOQI Vienna, PDF)",
      url: "https://www.oeaw.ac.at/fileadmin/Institute/IQOQI-Vienna/PDF/CV_Anton_Zeilinger_.pdf",
      note: "Matura 1963, PhD 1971 under H. Rauch, all positions and years (Atominstitut, ILL Grenoble, MIT with C. G. Shull, TU Wien, Innsbruck, Vienna, IQOQI, academy presidency), academy memberships, prizes and honours with years, IST Austria and Traunkirchen roles, publication count. Does not state citizenship.",
    },
    {
      title: "Anton Zeilinger biosketch (IQOQI Vienna, PDF)",
      url: "https://www.oeaw.ac.at/fileadmin/Institute/IQOQI-Vienna/PDF/AZ_Biosketch_Webseite.pdf",
      note: "Describes him as ‘an Austrian quantum physicist’ (used for the nationality field); places GHZ work in his 1983–1990 TU Wien years, lists Innsbruck themes, molecule interference starting with buckyballs, first quantum gates, cosmic-randomness Bell tests and satellite work.",
    },
    {
      title: "Nobel Prize for quantum physicist Anton Zeilinger (Rudolphina, University of Vienna)",
      url: "https://rudolphina.univie.ac.at/en/nobel-prize-for-quantum-physicist-anton-zeilinger",
      note: "Birthplace in Upper Austria, Rauch as supervisor, Shull as a 1994 Nobel laureate, GHZ with Greenberger and Horne, team size, Wolf Prize 2010 shared with Aspect and Clauser, Nobel lecture title and 8 December date, 10 December ceremony, prize money and the press-conference quote.",
    },
    {
      title: "Experimental quantum teleportation (Nature 390, 575–579, 1997; DOI record)",
      url: "https://www.doi.org/10.1038/37539",
      note: "Journal record: title, first authors, Nature volume 390, pages 575–579, 1997, and summary of the polarisation-transfer scheme.",
    },
    {
      title: "Experimental quantum teleportation, full text (arXiv:1901.11004)",
      url: "https://www.arxiv.org/pdf/1901.11004",
      note: "Full author list and Innsbruck affiliation, 1993 Bennett et al. proposal cited, pump pulses (200 fs, 76 MHz), 788 nm photons and 520 fs coherence time, ψ⁻ detection and 25% success, visibilities per input state, 70% ± 3% four-fold result, 68% background subtraction, no Alice–Bob distance given.",
    },
    {
      title: "Violation of Bell’s inequality under strict Einstein locality conditions (arXiv:quant-ph/9810080)",
      url: "https://arxiv.org/abs/quant-ph/9810080",
      note: "Abstract and full text: authors, PRL 81 5039 DOI, 400 m separation, 1.3 µs light time, 500 m fibres, random generator speeds, 75 + 25 ns delay budget, 702 nm photons, 14,700 coincidences in 10 s, S = 2.73 ± 0.02 and 30 standard deviations.",
    },
    {
      title: "Experimental test of quantum nonlocality in three-photon GHZ entanglement (Nature 403, 515–519; RePEc record)",
      url: "https://ideas.repec.org/a/nat/nature/v403y2000i6769d10.1038_35000514.html",
      note: "Bibliographic record with abstract: authors (Pan, Bouwmeester, Daniell, Weinfurter, Zeilinger), Nature 403(6769) 515–519, published 2 February 2000, and the three-experiments-predict-a-fourth logic of the test.",
    },
    {
      title: "Free-space distribution of entanglement and single photons over 144 km (arXiv:quant-ph/0607182)",
      url: "https://arxiv.org/abs/quant-ph/0607182v2",
      note: "Abstract and full text: 18 authors, July 2006 posting, La Palma to Tenerife via ESA’s OGS, 2,400 m altitudes, 710 nm pairs at 249 MHz, coincidence rates, S = 2.508 ± 0.037, loss budget, key figures (417 raw bits, 4.8% error, 178 final bits).",
    },
    {
      title: "Significant-loophole-free test of Bell’s theorem with entangled photons (arXiv:1511.03190)",
      url: "https://arxiv.org/abs/1511.03190v2",
      note: "Abstract and full text: 22 authors, PRL 115 250401, Hofburg sub-basement, 58 m separation, TES detectors near 100 mK, heralding efficiencies 78.6% and 76.2%, CH–Eberhard inequality, 26 ns settings, timing margins, p ≤ 3.74 × 10⁻³¹, 11.5 sigma.",
    },
    {
      title: "Satellite-relayed intercontinental quantum network (arXiv:1801.04418)",
      url: "https://arxiv.org/abs/1801.04418",
      note: "Abstract and full text: 36 authors, PRL 120 030501, Micius launch and orbit, ground stations and distances, key rates and error rates, Xinglong pass table, picture and videoconference key use, 29 September 2017 date, and the trusted-satellite limitation.",
    },
  ],
};
