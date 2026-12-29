import type { DeepProfile } from "../deepTypes";

export const aspectBellTimeVaryingAnalyzers1982Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, stated as a condition on events in space and time",
      body: [
        "The paper’s central claim is narrow and precise. For each detected pair, the setting met by one photon should be fixed at a moment from which no signal moving at light speed could reach the other analyser before the other photon is analysed. In relativity’s language the two events, “setting fixed on side I” and “photon analysed on side II”, should be space-like separated. If that holds and the correlations still break a Bell inequality, then no local model that relies on signals between the instruments can explain the data.",
        "Aspect, Dalibard and Roger make the case with three timescales from their own apparatus: the switch changes channel about every 10 ns, the intermediate level of the calcium cascade lives 5 ns, and L/c, the light travel time between the switches, is 40 ns. Both short times are small compared with the long one. The worked example below traces a single pair through those numbers to show how much room is left. It uses the paper’s figures plus one simplifying choice, flagged as such: the most recent change of the switch before the photon arrives is treated as the moment the setting is chosen.",
      ],
      bullets: [
        "t = 0: the atom emits the first photon of the cascade towards switch I, 6 m away.",
        "t ≈ 20 ns: that photon reaches switch I (6 m divided by the speed of light is 20.0 ns, computed for this page). The switch last changed channel no more than about 10 ns earlier, so at t ≥ 10 ns, after the emission.",
        "A light-speed signal leaving switch I at t = 10 ns would reach switch II, 12 m away, at t ≈ 50 ns.",
        "The second photon leaves after a delay that, assuming the usual exponential decay, has a mean of 5 ns, so it reaches switch II at about 20 ns plus that delay. For 63% of pairs the delay is under 5 ns; for 95% it is under 15 ns (1 − e⁻³, computed for this page).",
        "Coincidences were only counted within an 18 ns window, so for every counted pair the second photon was analysed by about 38 ns, still some 12 ns before the earliest possible signal from side I (computed for this page from the paper’s distances and window).",
      ],
      after: [
        "So the geometry leaves a margin of tens of nanoseconds even in the worst counted case. The weakness of the experiment is not in this arithmetic. It is in the assumption, built into the first bullet, that the switch’s state is fixed when it changes. For a switch that oscillates regularly, the state at t = 20 ns is already determined by its state long before, and that is where the later criticism bites.",
      ],
    },
    {
      heading: "Making a switch out of sound: the acousto-optic Bragg cell",
      body: [
        "An electro-optic switch rotates polarisation with a strong electric field, and in the 2022 interview Aspect recalls that Clauser had ruled out a Kerr-cell version because the energy needed would exceed that of a big broadcast radio station. Aspect’s alternative, which he had proposed in 1975 and 1976, leaves the light’s polarisation alone and changes its direction instead.",
        "The letter describes the device. Two transducers on opposite sides of a water cell are driven in phase at about 25 MHz and set up an ultrasonic standing wave. The sound wave makes a periodic pattern in the water’s refractive index, which acts like a diffraction grating. Light arriving at the Bragg angle is deflected when the grating is present and passes straight through at the instants when the standing-wave amplitude is zero. A standing wave passes through zero amplitude twice in each acoustic cycle, so the optical switching happens at twice the drive frequency, about 50 MHz, with each channel open for about 10 ns at a time. The two exits, straight and deflected, each lead to a polariser at a different angle, with a photomultiplier behind it.",
        "Aspect notes in the interview that the transmission of a Bragg cell follows Bessel functions and is much more square than a cosine, which helped, and that Jean Dalibard tested the switches. The letter gives a further practical figure: with an auxiliary laser beam, about 1 W of acoustic power gave complete switching. With light from the atomic source the beams diverged more, so switching was incomplete and some photons reached the polariser that the switch was not pointing at.",
        "Two design choices concern the independence of the two sides. The switches were run by different generators at different frequencies, which the abstract calls incommensurate frequencies near 50 MHz. The letter does not print the exact frequencies, so the illustrations on this page use chosen values and say so.",
      ],
    },
    {
      heading: "Reading the single-channel inequality, and translating it to CHSH",
      body: [
        "Most readers know the Bell test in its CHSH form, in which each side has two outputs, every detected photon gives +1 or −1, and local theories require |S| ≤ 2. This paper uses single-channel polarisers: a photon is either transmitted and counted or blocked and lost. For that case the inequality is written as a combination of coincidence rates normalised by the rate with all polarisers removed, with two extra terms from runs with one polariser removed on each side. Local theories then require −1 ≤ S ≤ 0. The letter calls it a Clauser–Horne–Shimony–Holt inequality; it belongs to the family built for single-channel counts.",
        "For a quantum calculation, write ε₊ for a polariser’s transmission of the wanted polarisation, ε₋ for its leakage of the unwanted one, and F for a contrast factor below 1 that collects everything that blurs the correlation, such as the finite collection angle and incomplete switching. Each normalised coincidence rate is then one quarter of (ε₊ + ε₋)² + (ε₊ − ε₋)² F cos 2θ, and each one-polariser rate is (ε₊ + ε₋)/2. With three pairs at θ = 22.5° and one at 67.5°, and identical polarisers on both sides, the combination simplifies to S = (ε₊ + ε₋)²/2 − (ε₊ + ε₋) + (ε₊ − ε₋)² F √2/2. For ideal polarisers (ε₊ = 1, ε₋ = 0) and F = 1 this is 1/2 − 1 + 0.7071 = 0.2071, which is (√2 − 1)/2. This page checked the simplification against the direct sum numerically.",
        "That formula gives a quick way to read the paper’s numbers. With ideal polarisers, S depends only on F, and S = 0 exactly when F = 1/√2 = 0.7071. The same F is the familiar CHSH threshold: a CHSH value of 2√2 F equals 2 when F = 1/√2. So both forms test the same contrast, just on different scales.",
      ],
      bullets: [
        "Worked example, step 1: the quantum prediction for the real apparatus is S = 0.112. Setting 0.112 = −0.5 + 0.7071 F gives an effective contrast F = 0.612 / 0.7071 = 0.866.",
        "Step 2: the measured S = 0.101 gives F = 0.601 / 0.7071 = 0.850.",
        "Step 3: on the CHSH scale these contrasts correspond to 2√2 × 0.866 = 2.45 and 2√2 × 0.850 = 2.40, against a local limit of 2.",
        "Step 4: the measured violation is therefore modest in size but not in kind. The 5 standard deviations come from the small statistical error, not from a value near the quantum maximum.",
        "Caveat: real polarisers have ε₊ below 1 and ε₋ above 0, so the true F of the apparatus was higher than this effective value; the conversion lumps every imperfection into one number and is an illustration computed for this page, not a figure from the paper.",
      ],
      table: {
        caption: "Quantum prediction for the single-channel S at the paper’s angles, for chosen values of the contrast F. Middle column: ideal polarisers. Right-hand columns: illustrative polarisers with ε₊ = 0.97 and ε₋ = 0.02, and the CHSH equivalent 2√2 F. All values computed for this page; the bound is S ≤ 0 (single-channel) or 2 (CHSH).",
        headers: ["Contrast F", "S, ideal polarisers", "S, ε₊ = 0.97 and ε₋ = 0.02", "CHSH equivalent 2√2 F"],
        rows: [
          ["1.000", "0.207", "0.138", "2.83"],
          ["0.950", "0.172", "0.106", "2.69"],
          ["0.900", "0.136", "0.074", "2.55"],
          ["0.866", "0.112", "0.052", "2.45"],
          ["0.800", "0.066", "0.011", "2.26"],
          ["0.707", "0.000", "−0.049", "2.00"],
        ],
      },
      after: [
        "The right-hand column of S values shows how unforgiving the single-channel form is. Leakage of just 2% and transmission of 97% cut the ideal 0.207 to 0.138, because the correlation term scales with (ε₊ − ε₋)², while the normalisation terms barely change. With those illustrative polarisers the violation would vanish already at F ≈ 0.78, well before the ideal-polariser threshold of 0.707. This is one reason the measured efficiencies had to go into the paper’s prediction of 0.112.",
      ],
    },
    {
      heading: "Worked example: how much a predictable switch gives away",
      body: [
        "Weihs and colleagues wrote in 1998 that Aspect’s periodic sinusoidal switching was predictable into the future. The paper itself uses the word quasi-periodic. To see what predictability costs, this page builds a toy model. Each side’s switch is a square wave: setting a for half a period, then a′ for the other half. The illustrative optical switching frequencies are 48.0 MHz on side I and 50.0 MHz on side II, close to the paper’s “near 50 MHz” but chosen here, so each channel stays open for about 10.4 ns and 10.0 ns respectively.",
        "Over a long run, the four joint settings occur almost exactly 25% of the time each, which is what an experimenter wants. But the pattern of joint settings repeats on the beat period 1/(50.0 − 48.0 MHz) = 500 ns, and on each side the setting at any moment is an exact function of the switch phase at any earlier moment. A hypothetical local mechanism at the source that could read each switch’s phase 20 ns before the photon arrives would know the setting the photon will meet. With a switch that draws a fresh random bit every 10 ns, the best such a mechanism can do is guess, and guessing the last-seen setting is right only half the time.",
      ],
      code: {
        caption: "Toy model of periodic and random switching (illustrative frequencies, not the paper’s). Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "fI, fII = 48.0e6, 50.0e6        # illustrative switching rates",
          "t = np.arange(0, 2e-3, 0.1e-9)   # 2 ms sampled every 0.1 ns",
          "setting = lambda f, t: (np.floor(2 * f * t) % 2).astype(int)",
          "sI, sII = setting(fI, t), setting(fII, t)",
          "for i in (0, 1):",
          "    for j in (0, 1):",
          "        print(\"joint setting\", i, j, \"time fraction\", round(np.mean((sI == i) & (sII == j)), 3))",
          "lag = 20e-9                       # signal leaves 20 ns before the photon arrives",
          "phase_then = 2 * fI * (t - lag)   # switch phase read 20 ns early",
          "guess = (np.floor(phase_then + 2 * fI * lag) % 2).astype(int)",
          "print(\"periodic switch, prediction right:\", np.mean(guess == sI))",
          "rng = np.random.default_rng(1)",
          "slots = rng.integers(0, 2, size=200_002)   # fresh random bit every 10 ns",
          "sR = slots[(t // 10e-9).astype(int)]",
          "old = slots[((t - lag) // 10e-9).astype(int).clip(0)]",
          "print(\"random switch, last-seen setting right:\", round(np.mean(sR == old), 3))",
          "# output:",
          "# joint setting 0 0 time fraction 0.25   (and 0.25 for 0 1, 1 0, 1 1)",
          "# periodic switch, prediction right: 0.99983",
          "# random switch, last-seen setting right: 0.501",
        ],
      },
      after: [
        "The periodic prediction falls short of 1 only in the fifth decimal place, from floating-point rounding exactly at the switching edges; in exact arithmetic it is always right. The random case comes out at 0.501, chance level.",
        "Why does knowing the settings matter so much? In the CHSH form, a local model that does not know the settings is limited to |S| ≤ 2; checking all 16 deterministic strategies confirms the maximum is 2. A model that knows both settings in advance can output whatever it likes for each combination and reach S = 4, for example by answering +1 everywhere except −1 on side II for the pair (a, b′). If the model knows the settings on a fraction q of trials, the best it can do is S = 2 + 2q. Faking the ideal quantum value 2√2 needs only q = √2 − 1 ≈ 0.41, and faking the CHSH-equivalent 2.40 found above needs q ≈ 0.20 (computed for this page).",
        "This is the precise sense in which the 1982 test left the locality loophole open. It did not show that such a model exists, and nobody has proposed a credible physical one. It showed that the experiment could not exclude one, because a periodic switch makes q = 1 available in principle. Random settings push q to 0, which is what later experiments did.",
      ],
    },
    {
      heading: "How later experiments tightened the timing",
      body: [
        "The table follows the locality question from Orsay to the cosmic tests, with each experiment’s numbers as its own authors reported them. Standard deviations and p-values are the authors’ own measures and are not computed the same way in every paper, so the rows are a snapshot of reported significance, not a ranking.",
        "Weihs and colleagues in Innsbruck (1998) made each choice with a physical random number generator: light from an LED on a beam splitter, monitored by photomultipliers, toggling at up to 500 MHz with a mean interval of about 10 ns and sampled at 10 MHz. Their electronic and optical delays totalled 75 ns, and with a further 25 ns allowed, the whole measurement took about 100 ns, less than a tenth of the 1.3 µs light travel time between stations 400 m apart. Their detection efficiency was 5%, so like Aspect they still relied on fair sampling.",
      ],
      table: {
        caption: "Bell tests that addressed the timing of the settings, as reported by each group",
        headers: ["Year", "Group", "Separation or light time", "How settings were chosen", "Reported result"],
        rows: [
          ["1982", "Aspect, Dalibard, Roger (Orsay)", "Switches 6 m from source; L/c = 40 ns", "Quasi-periodic acousto-optic switches near 50 MHz", "S = 0.101 ± 0.020 (bound 0), 5 standard deviations"],
          ["1998", "Weihs et al. (Innsbruck)", "400 m; 1.3 µs", "Physical random number generator, electro-optic modulators", "S = 2.73 ± 0.02 (bound 2), about 30 standard deviations"],
          ["2015", "Hensen et al. (Delft)", "1.3 km", "Fast random number generators; electron spins in diamond", "S = 2.42 ± 0.20 from 245 trials, p = 0.039"],
          ["2015", "Giustina et al. (Vienna)", "Not given in abstract", "Random settings; photons with high-efficiency detection", "p ≤ 3.74 × 10⁻³¹, 11.5 standard deviations"],
          ["2017", "Handsteiner et al. (Vienna)", "Settings from Milky Way starlight", "Colour of photons from two stars", "At least 7.31 and 11.93 standard deviations; common cause pushed back about 600 years"],
        ],
      },
      after: [
        "Two things changed along this line. The settings became unpredictable, which addresses the toy model above, and in 2015 detection efficiency became high enough to drop fair sampling, which addresses a loophole the 1982 experiment did not touch. The Delft row has the weakest statistics but closed both loopholes with stations 1.3 km apart; this site’s summary of that paper covers its event-ready scheme.",
      ],
    },
    {
      heading: "What 12,000 seconds of counting buys",
      body: [
        "The letter reports a few coincidences per second with polarisers removed and about one accidental coincidence per second. Freire’s history gives the run length as 200 minutes, matching the letter’s 12,000 s. With rates that low, the statistical error is what limits the result.",
        "A simple rule helps to read the number. For a fixed set-up, the standard error on S shrinks as one over the square root of the counting time. The paper’s 5.05 standard deviations came from 12,000 s, so doubling the significance to 10 standard deviations would have needed (10 / 5.05)² × 12,000 s ≈ 47,000 s, about 13 hours of stable running, with drifts to control throughout (computed for this page). The alternation of configurations every 400 s was the authors’ defence against those drifts.",
        "Compare Innsbruck in 1998: 14,700 coincidences in a 10 s run, or 1,470 per second, hundreds of times the Orsay rate, from a crystal source pumped by a laser. That is why Weihs and colleagues could quote about 30 standard deviations from seconds of data. Delft in 2015 sits at the other extreme: 245 trials in total, because each trial needed a heralded entangled pair of spins 1.3 km apart, and a p-value of 0.039.",
        "The lesson for readers is that “5 standard deviations” in 1982 and “11.5 standard deviations” in 2015 are not a contest of better and worse physics. They reflect very different sources, detectors and loopholes addressed, and each paper’s statistical method is its own.",
      ],
    },
    {
      heading: "What the paper is often said to show",
      body: [
        "Because this experiment is the one featured in textbooks and in the Nobel Foundation’s popular account, its claims tend to grow in retelling. Each point below is checked against the letter itself.",
      ],
      bullets: [
        "“It was the first Bell test.” No. The letter itself cites earlier experiments that clearly favoured quantum mechanics, all with static set-ups. It was the first with settings changed during flight.",
        "“It closed the locality loophole.” The authors say a more ideal experiment with random and complete switching was needed for a fully conclusive argument. Weihs and colleagues describe their 1998 Innsbruck test as the first to fully enforce the locality condition.",
        "“The settings were chosen at random.” They were quasi-periodic, from two independent generators at different frequencies. The independence of the two sides was argued as natural, not demonstrated.",
        "“It proved that signals travel faster than light.” The authors explicitly say the results cannot be used for faster-than-light communication. What is excluded is a class of local models, not relativity.",
        "“It measured a CHSH value well above 2.” A CHSH value with a local bound of 2 belongs to the static two-channel Orsay experiment published earlier in 1982. This letter reports 0.101 on a scale whose local bound is 0.",
        "“It also handled the detection loophole.” It did not. Collection efficiency was lower than in the earlier Orsay tests, and the conclusion still assumes the detected pairs are a fair sample.",
      ],
      after: [
        "One wording difference is worth knowing. Weihs and colleagues describe the 1982 switching as periodic and sinusoidal; the 1982 letter calls it quasi-periodic. Both agree on the consequence: a switch whose future state follows from its past cannot by itself guarantee that a setting was fixed after the photons left the source.",
      ],
    },
    {
      heading: "How Aspect and the community weighed the result",
      body: [
        "Olival Freire’s historical study (2022) records that this was the Orsay result that most resonated with physicists, despite its lower accuracy, and that Aspect’s own thesis conclusion listed the not strictly random nature of the changing polarisers as a main limitation. Freire describes Dalibard as a young École Normale Supérieure student who joined because he wanted to turn the knobs of an experiment that would remain in the books, and Roger as the research engineer on all three Orsay tests.",
        "In the 2022 interview Aspect resists calling the timing question a loophole at all: he says it is the essence of Einstein’s reasoning, and that space-like separation of the settings is fundamental. He also says he would not personally have chosen to do experiments only to close the detection-efficiency loophole, while supporting the work. On the remaining freedom-of-choice question, whether the settings could share a common past with the particles, he quotes Bell saying it is logically possible but that he would not want to be a physicist in such a world.",
        "Freire’s citation table shows how the paper was taken up: 18 citations in 1983, 34 in 1984 and 41 in 1985, and 2,185 in total by May 2022. He calls the Orsay experiments the most direct precursors of quantum information research, which grew about a decade later.",
      ],
    },
    {
      heading: "What remains open, and why it matters for quantum technology",
      body: [
        "After 2015 the detection and locality loopholes have been closed together, but no experiment can rule out every possible correlation between the setting choices and the hidden variables. The cosmic Bell test of Handsteiner and colleagues (2017) did not remove that assumption; it moved any common cause back about 600 years by letting starlight choose the settings. Further steps of that kind can push the date back, but cannot reach zero.",
        "The review by Brunner, Cavalcanti, Pironio, Scarani and Wehner in Reviews of Modern Physics (2014) frames the result’s modern role: quantum nonlocality is now a working resource of quantum information science, and in the two decades before the review much of the research on it was driven from that direction. A Bell violation measured with settings that the devices could not predict is the test behind device-independent key distribution and certified randomness, both covered on this site’s algorithm pages.",
        "That is the thread from 1982 to today. Aspect’s switches showed that late settings did not change the correlations; the open problem his letter named, making the settings truly unpredictable, is the same property a device-independent protocol needs before it can trust its own random choices.",
      ],
    },
  ],
  refs: [
    {
      title: "A. Aspect, J. Dalibard, G. Roger, “Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers”, Physical Review Letters 49, 1804 (1982), copy hosted by the University of L’Aquila",
      url: "https://people.disim.univaq.it/~serva/teaching/Aspect.1982.pdf",
      publisher: "American Physical Society (scanned copy on a university teaching page)",
      note: "Opened 29 December 2026. Full text read: affiliation, received date, calcium cascade wavelengths and 5 ns lifetime, acousto-optic switch at about 25 MHz drive and about 50 MHz switching, 10 ns switching, switches 6 m from source, L/c = 40 ns, 1 W for complete switching, 18 ns coincidence windows, rates of a few per second and about 1 accidental per second, 12,000 s runs alternated every 400 s, S = 0.101 ± 0.020 against S ≤ 0, prediction 0.112, and the stated limits (quasi-periodic, incomplete switching, no faster-than-light signalling). Some equations are garbled in the scan, so the exact printed form of S was not reproduced here.",
    },
    {
      title: "Experimental Test of Bell’s Inequalities Using Time-Varying Analyzers, DOI record",
      url: "https://www.doi.org/10.1103/PHYSREVLETT.49.1804",
      publisher: "American Physical Society, Physical Review Letters",
      note: "Opened 29 December 2026. Checked the DOI, the received date of 27 September 1982 and the abstract: switches at incommensurate frequencies near 50 MHz, analysers equivalent to polarisers jumping between two orientations faster than the photons’ transit, and a 5 standard deviation violation.",
    },
    {
      title: "O. Freire Junior, “Alain Aspect’s experiments on Bell’s theorem: A turning point in the history of the research on the foundations of quantum mechanics”, arXiv:2212.05535",
      url: "https://arxiv.org/pdf/2212.05535",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read: roles of Dalibard and Roger, the 200 min run, the periodic-switching limitation in Aspect’s thesis, the reception of the third experiment, the citation counts (0, 18, 34, 41 in 1982–1985; 2,185 by May 2022) and the link to quantum information.",
    },
    {
      title: "W. D. Phillips and J. Dalibard, “Experimental tests of Bell’s inequalities: A first-hand account by Alain Aspect”, arXiv:2212.04737",
      url: "https://arxiv.org/pdf/2212.04737",
      publisher: "arXiv (published in EPJ D)",
      note: "Opened 29 December 2026. Full text read: acoustic standing-wave switch needing little energy, Clauser’s view of a Kerr cell, switching every 10 ns with 20 ns from source to polariser, Bessel-shaped Bragg transmission, Dalibard testing the switches, Aspect’s view that space-like separation is not a loophole, his view on detection-efficiency work and Bell’s remark on freedom of choice.",
    },
    {
      title: "The Nobel Prize in Physics 2022: Popular information",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      publisher: "Nobel Prize Outreach / Royal Swedish Academy of Sciences",
      note: "Opened 29 December 2026. Checked the description of Aspect’s switching after emission with filters six metres away and switching within a few billionths of a second, Clauser and Freedman’s 1972 violation, and Zeilinger’s random and galaxy-based settings.",
    },
    {
      title: "G. Weihs, T. Jennewein, C. Simon, H. Weinfurter, A. Zeilinger, “Violation of Bell’s inequality under strict Einstein locality conditions”, arXiv:quant-ph/9810080",
      url: "https://arxiv.org/pdf/quant-ph/9810080",
      publisher: "arXiv (Physical Review Letters 81, 5039, 1998)",
      note: "Opened 29 December 2026. Full text read: 400 m separation and 1.3 µs light time, LED and beam-splitter random number generator (500 MHz toggle, about 10 ns mean interval, sampled at 10 MHz), 75 ns plus 25 ns timing budget, 14,700 coincidences in 10 s, S = 2.73 ± 0.02 (about 30 standard deviations), 5% detection efficiency, and the description of Aspect’s switching as periodic and predictable.",
    },
    {
      title: "B. Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949",
      url: "https://arxiv.org/abs/1508.05949",
      publisher: "arXiv (Nature, 2015)",
      note: "Opened 29 December 2026. Abstract page: 1.3 km separation, S = 2.42 ± 0.20, 245 trials, p = 0.039, Nature DOI.",
    },
    {
      title: "M. Giustina et al., “Significant-loophole-free test of Bell’s theorem with entangled photons”, arXiv:1511.03190",
      url: "https://arxiv.org/abs/1511.03190",
      publisher: "arXiv (Physical Review Letters 115, 250401, 2015)",
      note: "Opened 29 December 2026. Abstract page: p-value of at most 3.74 × 10⁻³¹, an 11.5 standard deviation effect, and the journal DOI.",
    },
    {
      title: "J. Handsteiner et al., “Cosmic Bell Test: Measurement Settings from Milky Way Stars”, arXiv:1611.06985",
      url: "https://arxiv.org/abs/1611.06985",
      publisher: "arXiv (Physical Review Letters 118, 060401, 2017)",
      note: "Opened 29 December 2026. Abstract page: settings from starlight, any common cause pushed back about 600 years, violations of at least 7.31 and 11.93 standard deviations.",
    },
    {
      title: "N. Brunner, D. Cavalcanti, S. Pironio, V. Scarani, S. Wehner, “Bell nonlocality”, arXiv:1303.2849",
      url: "https://arxiv.org/abs/1303.2849",
      publisher: "arXiv (Reviews of Modern Physics 86, 419, 2014)",
      note: "Opened 29 December 2026. Abstract page: review of Bell nonlocality, its development driven largely by quantum information science over two decades, and the journal DOI.",
    },
  ],
};
