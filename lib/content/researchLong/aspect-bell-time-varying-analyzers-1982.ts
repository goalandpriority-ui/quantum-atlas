import type { ResearchLong } from "../researchTypes";

export const aspectBellTimeVaryingAnalyzers1982Long: ResearchLong = {
  background: [
    "By 1982 several photon experiments had already found correlations that break a Bell inequality, including Clauser and Freedman’s calcium experiment of 1972, which the Nobel Foundation’s popular account describes as a clear violation. Aspect, Dalibard and Roger open their letter by naming what all of these had in common: the polarisers were static. Each analyser was set to its angle long before a photon pair was emitted and stayed there for the whole run.",
    "Static settings matter because Bell’s theorem rests on a locality assumption: the result on one side may not depend on the setting chosen on the other. If the settings are fixed for minutes, a hypothetical slow signal, travelling at or below light speed, has ample time to carry information about one polariser’s angle to the source or to the far detector. A local hidden-variable model that used such signals could reproduce the quantum correlations without any action at a distance. The letter calls this the possibility of an exchange of signals between the instruments, and says it would reconcile static experiments with supplementary-parameter theories that obey Einstein causality.",
    "The remedy had been named long before. The letter credits Bohm and Aharonov (1957) and Bell with the proposal to change the settings while the particles are in flight, so that the choice on one side is made too late to influence the other side by any light-speed signal. Aspect had published his own scheme for doing this in 1975 and 1976, and this letter is the result of that programme.",
    "The obstacle was engineering. A polariser cannot be rotated mechanically in nanoseconds, and in the 2022 interview with William Phillips and Jean Dalibard, Aspect recalls that Clauser had judged a fast Kerr-cell switch impractical because the energy needed would exceed that of a big broadcast radio station. Aspect’s answer was to leave the polarisers fixed and switch the light between them, with an acoustic standing wave that, in his words, needed basically no energy.",
  ],
  whatTheyDid: [
    "The source was the one used in the earlier Orsay experiments: calcium atoms excited by two-photon absorption into a J = 0 level, which decay through a J = 1 level, with a lifetime of 5 ns, to a J = 0 ground state, emitting a pair of photons at 551.3 nm and 422.7 nm with correlated polarisations. The two photons fly off in opposite directions towards the two analysers.",
    "Each analyser was a switch followed by two linear polarisers set at different angles, a and a′ on one side and b and b′ on the other, each polariser with its own photomultiplier. The switch was a small water cell in which two transducers, driven in phase at about 25 MHz, set up an ultrasonic standing wave. Light crossing the cell is transmitted straight on at the instants when the standing wave’s amplitude passes through zero, and deflected by Bragg diffraction at other instants. Because the amplitude passes through zero twice per acoustic cycle, the optical switch works at about 50 MHz and moves the light from one polariser to the other about every 10 ns. The two sides were driven by separate generators at different frequencies.",
    "The geometry set the timing. Each switch was 6 m from the source, and the paper states that the switching interval and the 5 ns lifetime of the intermediate level are both small compared with L/c, given as 40 ns. That is the light travel time across 12 m, the distance between the two switches. So the setting met by one photon was fixed only after it had left the source, and no light-speed signal could tell the far side about it before the far photon was analysed.",
    "Coincidences were counted in four double-coincidence circuits, one per pair of polarisers, with 18 ns windows. Delayed coincidences were recorded at the same time to measure accidental counts, and a time-to-amplitude converter feeding a multichannel analyser gave a cross-check from the time-delay spectra; the authors report that the two methods agreed.",
    "Because single-channel polarisers discard the photons they block, the test used an inequality built from coincidence rates in three configurations: all four polarisers in place, all polarisers removed (for normalisation) and one polariser removed on each side. Local theories require the combination S to lie between −1 and 0. The polariser angles were 22.5° for three of the four pairs and 67.5° for the fourth, the angles at which quantum mechanics most exceeds the bound. A run lasted 12,000 s, split equally between the three configurations and alternated every 400 s so that slow drifts would average out. A separate run with other orientations compared the coincidence rate directly with the quantum curve.",
  ],
  results: [
    "Averaging two runs, the authors report S = 0.101 ± 0.020. The local bound is S ≤ 0, so the measured value exceeds it by 0.101 / 0.020 = 5.05 standard deviations, the 5 standard deviations quoted in the abstract.",
    "The quantum prediction, calculated with the measured polariser efficiencies and the actual collection solid angles, is S = 0.112. The measured value lies 0.011 below it, about 0.55 standard deviations, so the data are fully consistent with quantum mechanics. For comparison, ideal polarisers and perfect angular collection would give (√2 − 1)/2 ≈ 0.207 in this normalisation; the real apparatus was predicted to show about half of that.",
    "In the separate orientation run, the normalised coincidence rate measured at a series of relative orientations is plotted against the quantum curve for the actual experiment; the curve is a prediction, not a fit, and the authors describe the agreement as excellent. They add that the data show no sign of the hypothetical departure from quantum mechanics that a time-varying test might have exposed, and that their accuracy would have been enough to reveal one.",
    "Put plainly, changing the settings late changed nothing measurable: within the error bars, correlations with time-varying analysers look like those quantum mechanics predicts for static ones. The authors also note that the experiment cannot be used for faster-than-light communication, since each side’s results on their own stay random.",
  ],
  limitations: [
    "The authors are explicit that the switching was not truly random but quasi-periodic. Each switch followed a regular oscillation, so in principle its future setting was predictable from its past. The authors argue that independence of the two sides is very natural because they used separate generators at different frequencies, but that is an assumption, not a demonstration. Weihs and colleagues in 1998 put the objection sharply: periodic sinusoidal switching is predictable into the future, so the locality loophole stayed open.",
    "Switching was also incomplete. Auxiliary tests with a laser showed complete switching at about 1 W of acoustic power, but the photon beams from the source had a finite divergence, so some light went to the wrong polariser. Incomplete switching mixes settings and lowers the contrast, which is part of why the predicted S was only 0.112.",
    "Narrowing the beams to pass the switches cost signal. The letter says coincidence rates with polarisers removed were only a few per second, with accidental rates of about one per second, and that collection efficiency was lower than in the earlier Orsay experiments. That is why the result is 5 standard deviations, while the static two-channel test published earlier in 1982 reached, as Aspect recalls in the 2022 interview, about 50.",
    "The detection loophole was not addressed at all. Most photons were never detected, so the conclusion still needs the assumption that the detected pairs are a fair sample of all pairs. And the space-like separation is argued from the layout and the timescales, not checked event by event; the 1998 Innsbruck test added fully independent data registration on each side.",
    "The authors draw the conclusion themselves: a more ideal experiment with random and complete switching would be needed for a fully conclusive argument against supplementary-parameter theories obeying Einstein causality.",
  ],
  legacy: [
    "According to Olival Freire’s historical study (2022), this third Orsay experiment was the one that most resonated in the physics community, although its statistical accuracy was the lowest of the three. Freire’s citation table gives 0 citations in 1982, 18 in 1983, 34 in 1984 and 41 in 1985, and 2,185 in total by May 2022.",
    "The random-setting version took sixteen years. Weihs, Jennewein, Simon, Weinfurter and Zeilinger at Innsbruck (1998) put the stations 400 m apart, 1.3 µs of light travel, chose each setting with a physical random number generator and recorded data independently on each side. They report S = 2.73 ± 0.02 in the CHSH form, about 30 standard deviations, with 14,700 coincidences in 10 s, and they describe their design as closely following Aspect’s.",
    "In 2015 the locality and detection loopholes were closed together. The Delft group of Hensen and colleagues used electron spins 1.3 km apart and found S = 2.42 ± 0.20 from 245 trials, p = 0.039; the Vienna group of Giustina and colleagues used photons and reported a p-value of at most 3.74 × 10⁻³¹, an 11.5 standard deviation effect. A 2017 cosmic Bell test by Handsteiner and colleagues chose settings from the light of Milky Way stars, pushing any common cause of settings and particles back by about 600 years.",
    "The Nobel Prize in Physics 2022 went to Aspect, Clauser and Zeilinger. The Nobel Foundation’s popular account singles out this experiment’s key feature: settings switched after the photons left the source, with the filters only six metres away, so the switch had to work within a few billionths of a second.",
  ],
  keyNumbers: [
    { label: "Measured S", value: "0.101 ± 0.020, average of two runs (Aspect, Dalibard and Roger, 1982)" },
    { label: "Local-realist bound", value: "−1 ≤ S ≤ 0 for this single-channel inequality" },
    { label: "Quantum prediction for the real apparatus", value: "S = 0.112 (paper); ideal polarisers would give 0.207 (computed for this page)" },
    { label: "Significance", value: "5 standard deviations (paper); 0.101 / 0.020 = 5.05 (computed for this page)" },
    { label: "Switching", value: "Channel change about every 10 ns; optical switch near 50 MHz, acoustic drive about 25 MHz" },
    { label: "Geometry and timing", value: "Each switch 6 m from source; L/c = 40 ns; cascade lifetime 5 ns" },
    { label: "Coincidence window", value: "18 ns, four double-coincidence circuits" },
    { label: "Counting rates", value: "A few coincidences per second with polarisers removed; about 1 accidental per second" },
    { label: "Run length", value: "12,000 s, configurations alternated every 400 s" },
    { label: "Published", value: "Received 27 September 1982; Physical Review Letters 49, 1804, 20 December 1982" },
  ],
  howToRead: [
    "The letter is four pages. Read the first paragraph for the argument (why static polarisers leave a loophole and why switching closes it), then the description of the optical switch and its figure, which shows transmitted and deflected intensities against time. The timing claim, the comparison of 10 ns and 5 ns with L/c = 40 ns, is a single sentence near the middle and is the heart of the paper.",
    "The inequality is written for single-channel polarisers, so it looks different from the CHSH form with a bound of 2 used in textbooks and in this site’s Bell States and the CHSH Test lesson. Here the bound is S ≤ 0, the counts are normalised by runs with polarisers removed, and the ideal quantum value is about 0.207 rather than 2√2. The deep sections below show how to translate between the two.",
    "The final figure, coincidence rate against relative angle with the quantum curve drawn as a prediction, is the easiest way to see the agreement. Then read the closing paragraph carefully: it is where the authors list what they did not achieve, random and complete switching.",
  ],
  faq: [
    {
      q: "What did Aspect’s 1982 time-varying analyser experiment show?",
      a: "That photon-pair polarisation correlations still violate a Bell inequality when each side’s setting is changed during the photons’ flight, about every 10 ns, with the two switches 40 ns of light travel apart. The measured S = 0.101 ± 0.020 exceeded the local bound of 0 by 5 standard deviations and matched the quantum prediction of 0.112.",
    },
    {
      q: "Why was the 1982 experiment called a test of locality?",
      a: "Bell’s theorem assumes that one side’s result cannot depend on the other side’s setting. With static polarisers a slow signal could in principle carry that setting across. Switching after emission makes such a signal arrive too late, if it moves no faster than light. The experiment applied that idea for the first time.",
    },
    {
      q: "Did Aspect’s experiment close the locality loophole?",
      a: "Not completely, and the authors say so. The switches were quasi-periodic, so their future settings were in principle predictable, and switching was incomplete. The loophole was closed with random settings by Weihs and colleagues at Innsbruck in 1998, and together with the detection loophole in the 2015 tests.",
    },
    {
      q: "How did the optical switch work?",
      a: "Light passed through water carrying an ultrasonic standing wave made by two transducers driven at about 25 MHz. When the wave’s amplitude was zero the light went straight on; otherwise it was deflected by Bragg diffraction. The amplitude passes through zero twice per acoustic cycle, so the light alternated between two polarisers at about 50 MHz.",
    },
    {
      q: "Why is the measured S 0.101 and not about 2.8?",
      a: "The paper uses a single-channel form of the inequality with a local bound of 0, not the CHSH form with a bound of 2. In this form ideal quantum mechanics gives about 0.207. Converted to an effective contrast, 0.101 corresponds roughly to a CHSH value of 2.40 (computed for this page).",
    },
    {
      q: "Why was the violation only 5 standard deviations?",
      a: "The beams had to be narrowed to pass the switches, so coincidence rates fell to a few per second with about one accidental per second. The run lasted 12,000 s. At the same rates, reaching 10 standard deviations would have needed about four times as long.",
    },
    {
      q: "Can this experiment be used to send signals faster than light?",
      a: "No. The authors note this explicitly. Each side alone sees random results; the violation shows up only when the two records are compared, which needs ordinary communication.",
    },
    {
      q: "Who were Dalibard and Roger?",
      a: "According to Freire’s history, Jean Dalibard was a young École Normale Supérieure student who volunteered for the experiment, and Gérard Roger was the research engineer who worked on all three Orsay Bell tests. Aspect recalls in the 2022 interview that Dalibard tested the switches.",
    },
  ],
  relatedAlgorithms: ["device-independent-qkd", "e91-protocol", "certified-randomness"],
  relatedHardware: [],
  relatedTerms: ["bell-inequality", "local-hidden-variables", "quantum-nonlocality", "epr-paradox", "entanglement"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "project-bell-test-on-real-hardware", title: "Project: A Bell Test on Real Hardware" },
  ],
  relatedPapers: [
    "bell-epr-paradox-1964",
    "clauser-horne-shimony-holt-1969",
    "einstein-podolsky-rosen-1935",
    "hensen-loophole-free-bell-test-2015",
    "ekert-quantum-cryptography-bell-1991",
  ],
};
