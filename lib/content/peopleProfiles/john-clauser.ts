import type { Person } from "../people";

export const person: Person = {
  slug: "john-clauser",
  name: "John F. Clauser",
  born: "1942",
  birthplace: "Pasadena, California, USA",
  nationality: "American (Optica’s biography calls him an American experimental and theoretical physicist); born in Pasadena, California",
  field: "Experimental physics: tests of Bell inequalities with atomic-cascade photons, atomic and optical physics, atom and X-ray interferometry",
  affiliations: [
    "J.F. Clauser & Assoc., Walnut Creek, California (affiliation listed by the Nobel Foundation at the time of the 2022 prize)",
    "University of California, Berkeley and Lawrence Berkeley Laboratory (postdoctoral researcher, 1969–1975)",
    "Lawrence Livermore National Laboratory (controlled-fusion plasma physics)",
    "Columbia University, New York (PhD 1969)",
    "California Institute of Technology (BS 1964)",
  ],
  era: "experiments",
  shortBio:
    "Pasadena-born experimentalist who co-wrote the CHSH inequality in 1969 and, with Stuart Freedman, measured its first violation in 1972 at Berkeley.",
  whyTheyMatter:
    "John Bell’s 1964 theorem said that quantum mechanics and local hidden-variable theories disagree, but his inequality assumed perfect instruments. In 1969 Clauser, Michael Horne, Abner Shimony and Richard Holt rewrote it for polarisers and photon counters that a real laboratory could build. In 1972 Clauser and graduate student Stuart Freedman ran that test on photon pairs from calcium atoms and found the local limit broken by about six standard deviations, in agreement with quantum mechanics. He then repeated a contradictory Harvard experiment, which did not hold up, and with Horne spelled out what such tests assume. The 2022 Nobel Prize in Physics, shared with Alain Aspect and Anton Zeilinger, cited this line of work as pioneering quantum information science.",
  life: [
    { year: "1942", event: "Born on 1 December in Pasadena, California." },
    { year: "1964", event: "Graduates from the California Institute of Technology with a BS." },
    { year: "1969", event: "On 14 February, while a Columbia graduate student, writes to John Bell proposing an improved repeat of the Kocher–Commins photon experiment; Bell replies on 5 March in favour of doing it." },
    { year: "1969", event: "Receives his PhD from Columbia University; his thesis work measured the cosmic microwave background, supervised by Patrick Thaddeus." },
    { year: "1969", event: "With Michael Horne, Abner Shimony and Richard Holt, publishes the proposal now called the CHSH inequality in Physical Review Letters 23, 880." },
    { year: "1969", event: "Late in the year, starts as a postdoctoral researcher at UC Berkeley and Lawrence Berkeley Laboratory, working with Charles Townes; he stays until 1975." },
    { year: "1971", event: "With graduate student Stuart Freedman, builds the Bell-test apparatus in a basement room of Birge Hall, partly from borrowed and scavenged equipment." },
    { year: "1972", event: "Physical Review Letters receives the Freedman–Clauser paper on 4 February; it reports a clear violation of a Bell-type inequality. Freedman completes his PhD on the work the same year." },
    { year: "1974", event: "Publishes, with Michael Horne, “Experimental consequences of objective local theories” in Physical Review D 10, 526, and a separate experiment showing that single photons do not split at a half-silvered mirror." },
    { year: "1975", event: "Lawrence Berkeley Laboratory issues his preprint LBL-4518, a 412-hour repeat of the Holt–Pipkin mercury experiment that finds agreement with quantum mechanics." },
    { year: "1978", event: "With Abner Shimony, publishes the review “Bell’s theorem: experimental tests and implications” in Reports on Progress in Physics 41." },
    { year: "1987–1991", event: "Proposes and patents atom interferometers as ultra-sensitive inertial and gravity sensors." },
    { year: "1992", event: "With Matthias Reinsch, invents the Talbot–Lau interferometer; with Shifang Li he builds an atom interferometer on this principle (1990–1997)." },
    { year: "2010", event: "Shares the Wolf Prize in Physics with Alain Aspect and Anton Zeilinger." },
    { year: "2022", event: "On 4 October, is named a Nobel laureate in physics with Aspect and Zeilinger, receiving one third of the prize." },
  ],
  story: [
    {
      heading: "A Caltech family and a Columbia thesis on the microwave background",
      paras: [
        "John F. Clauser was born in Pasadena, California, on 1 December 1942, according to the Nobel Foundation’s facts page. He grew up inside the Caltech community. The Caltech Associates profile notes that his father, Francis H. Clauser, earned a Caltech doctorate in 1937, that his mother, Catharine McMillan Clauser, was Caltech’s humanities librarian, and that his maternal uncle Edwin McMillan was a Nobel laureate of 1951. The historian Olival Freire Jr. adds that his father was an aeronautical engineer.",
        "Clauser took his BS at Caltech in 1964 and moved to Columbia University in New York for graduate work. The Nobel Foundation dates his Columbia PhD to 1969. His doctoral research was not about quantum foundations at all. Freire’s history describes a thesis on measuring the cosmic microwave background under Patrick Thaddeus, and the AIP history article describes the same programme as a doctorate in astrophysics. Freire argues that this microwave training later helped Clauser design optics experiments.",
        "Alongside the thesis, Clauser taught himself the foundations of quantum mechanics. Freire reports that he read the 1935 paper by Einstein, Podolsky and Rosen and the hidden-variable work of David Bohm and Louis de Broglie, and that he was uneasy with the standard interpretation. In the Caltech Associates interview Clauser says he found entanglement so strange that he wanted to see experimental proof before accepting it, and that he privately suspected Einstein’s hidden-variable view might be right."
      ],
    },
    {
      heading: "Reading Bell and asking whether anyone had checked",
      paras: [
        "Bell’s theorem paper appeared in the first volume of the journal Physics. Clauser’s own account, “Early History of Bell’s Theorem: Theory and Experiment”, says that when he read it as a Columbia student he noticed that the paper was ambiguous about whether existing experiments already tested the prediction. So he went looking.",
        "His first stop was in his own department. He asked Chien-Shiung Wu whether her well-known Wu–Shaknov experiment had recorded correlations at intermediate angles. She said it had not, and sent him to her student Len Kasday, who later redid that experiment. His second lead was a 1967 Berkeley experiment by Carl Kocher and Eugene Commins (Physical Review Letters 18, 575) on photon pairs from calcium. It had measured only at 0° and 90°, where quantum mechanics and simple local models agree; the decisive information sits at angles in between.",
        "Clauser then wrote to Bell, Bohm and de Broglie with two questions: did they know of any experiment that tested the theorem, and would an improved repeat of Kocher and Commins, with better polarisers at intermediate angles, be convincing? In his account all three said no to the first question and yes to the second, with Bell especially keen. Freire dates the letter to Bell to 14 February 1969 and Bell’s reply to 5 March 1969.",
        "Clauser also submitted a short abstract describing the test to an American Physical Society meeting, printed in the Bulletin of the American Physical Society. Clauser’s history says that Abner Shimony saw it and telephoned: he and his student Michael Horne had reached the same idea and had already approached Frank Pipkin at Harvard, where the student Richard Holt was preparing an experiment. Freire records that Shimony and Horne felt they had been scooped. Rather than compete, the four agreed to write one paper together.",
        "The AIP history adds that Clauser presented his ideas at MIT, where Kocher was then a postdoc. Asked there whether the 1967 experiment tested Bell’s theorem, Kocher replied, in Clauser’s telling, “Of course, that’s why we did it!” Clauser concluded after reading the paper that it had not.",
      ],
    },
    {
      heading: "What the CHSH paper changed",
      paras: [
        "The joint paper, “Proposed experiment to test local hidden-variable theories”, appeared in Physical Review Letters 23, 880, in 1969. Its contribution was practical. Bell had derived his bound for an idealised case in which the two particles are perfectly anticorrelated when the instruments are aligned. No real source and no real detector reaches that. The CHSH form replaces the ideal with four measured correlations and two settings per side.",
        "In the version set out in the 1978 Clauser–Shimony review, each side has a two-outcome instrument with settings a or a′ on one side and b or b′ on the other. Each run gives +1 or −1, and the correlation E is the average product of the two results. Any local hidden-variable theory obeys |E(a,b) − E(a,b′)| + E(a′,b) + E(a′,b′) ≤ 2. If each pair carries pre-set answers x, x′ and y, y′, each ±1, then x(y − y′) + x′(y + y′) is always ±2, because one bracket is zero and the other ±2, and averages of such numbers cannot exceed 2.",
        "Quantum mechanics gives a larger value. For photons in a maximally entangled polarisation state, the correlation between polarisers at angles α and β is cos 2(α − β), and suitable angles push the combination to 2√2, about 2.83. The worked example below gives the numbers.",
        "The paper also faced the fact that photon counters miss most photons. The review states the extra assumption CHSH needed: given that a pair of photons emerges from the two polarisers, the probability that both are detected does not depend on the polariser orientations. This is often called the fair-sampling assumption. Without it the inequality cannot be applied to data in which only a small fraction of pairs is counted. With it, ratios of coincidence counts measured with and without polarisers can stand in for the ideal correlations.",
        "Finally, the paper pointed to a specific source: the same calcium cascade Kocher and Commins had used, in which an excited atom emits two visible photons in quick succession with correlated polarisations. That choice set the design of the Berkeley experiment that followed.",
      ],
      worked: {
        title: "The ideal CHSH value for entangled photons",
        steps: [
          "Use the quantum correlation for polarisation-entangled photons: E(α, β) = cos 2(α − β).",
          "Choose a = 0°, a′ = 45° on one side and b = 22.5°, b′ = 67.5° on the other.",
          "E(a,b) = cos(−45°) = 0.7071; E(a,b′) = cos(−135°) = −0.7071; E(a′,b) = cos(45°) = 0.7071; E(a′,b′) = cos(−45°) = 0.7071.",
          "Combine: |0.7071 − (−0.7071)| + 0.7071 + 0.7071 = 1.4142 + 1.4142 = 2.8284.",
          "This equals 2√2, compared with the local limit of 2. The excess, about 41 per cent, is the largest quantum mechanics allows for this combination.",
          "The angle difference of 22.5° between neighbouring settings is the same 22.5° that appears in the Freedman–Clauser experiment, which measured at 22.5° and 67.5°.",
        ],
      },
    },
    {
      heading: "Berkeley, Townes and a graduate student named Freedman",
      paras: [
        "Clauser moved to Berkeley late in 1969 as a postdoctoral researcher. The Berkeley Lab news office gives his postdoctoral years at Lawrence Berkeley National Laboratory and UC Berkeley as 1969 to 1975. His supervisor was Charles Townes, and in Clauser’s own account the appointment was in radio astronomy, a natural fit for someone fresh from microwave background measurements.",
        "Clauser proposed reviving the Kocher–Commins apparatus to run the CHSH test. Clauser’s history says Townes allowed him to spend half his time on it. Commins, whose earlier experiment it was, was less keen: the AIP article says he was unenthusiastic, and Freire notes that Commins had called a repeat “worthless”, which prompted Clauser to write to Commins and Townes on 18 February 1969. Freire and the AIP article agree that it was Townes’s backing that led Commins to assign his graduate student Stuart Freedman to the project.",
        "UC Berkeley’s physics department describes the setting. In 1971 Freedman and Clauser set up in a sub-basement room of Birge Hall, borrowing equipment from the Kocher–Commins experiment and scrounging other parts. The Caltech Associates profile says the apparatus was built mostly from leftover physics department scrap. The AIP article adds that the new design ended up replacing nearly all of Kocher’s original hardware. The two polarisers were about 10 feet apart.",
        "The work became Freedman’s PhD dissertation, completed in 1972. The Nobel Foundation lists Freedman’s dates as 1944–2012. He later returned to Berkeley in 1991 as a professor. Nobel Prizes are not given posthumously; the Berkeley articles say the Nobel Committee acknowledged his role, and they quote Dmitry Budker’s view that Freedman would have shared the prize had he lived.",
        "Reception was cool. The Caltech Associates profile reports that his former Columbia faculty told him to stop wasting money and do real physics.",
      ],
    },
    {
      heading: "Inside the 1972 apparatus",
      paras: [
        "The Freedman–Clauser paper, received by Physical Review Letters on 4 February 1972, describes the instrument in detail. Calcium atoms streamed from a tantalum oven. Light from a deuterium arc lamp, filtered near 2275 Å, crossed the beam and lifted atoms to a high excited state. The paper says that about 7 per cent of the atoms that did not fall straight back to the ground state passed through the 4p² ¹S₀ level instead.",
        "From that level the atom decays in two steps, 4p² ¹S₀ to 4s4p ¹P₁ to 4s² ¹S₀, a sequence with angular momentum J = 0 to 1 to 0. It emits a green photon at 5513 Å and then a violet one at 4227 Å, with about 5 ns between them on average. Because the atom starts and ends with zero angular momentum, the two photons carry correlated polarisations. Quantum mechanics treats the pair as entangled in polarisation.",
        "On each side an aspheric lens 8.0 cm across collected light within a half-angle of 30°. Each photon then met a pile-of-plates polariser: ten glass sheets, each 0.3 mm thick, tilted near Brewster’s angle and rotatable in steps of 22½°. Narrow filters selected the right colour on each side, and cooled photomultipliers counted the photons. A coincidence circuit with a window of 8.1 ns registered pairs, while a second channel delayed by 50 ns counted accidental coincidences so they could be subtracted.",
        "The weaknesses show in the numbers. Most photons never reached a detector, and those that did were counted with quantum efficiencies of 0.13 and 0.28. Even with the polarisers removed, true coincidences arrived at only about 0.1 to 0.3 per second. To reach useful statistics the team counted in 100-second periods for a total of about 200 hours, according to both the paper and Freire’s history.",
      ],
      table: {
        caption: "Freedman–Clauser 1972 apparatus, as reported in Physical Review Letters 28",
        head: ["Quantity", "Value"],
        rows: [
          ["Source", "Calcium atomic beam, J = 0 → 1 → 0 cascade"],
          ["Excitation", "Deuterium arc lamp filtered near 2275 Å"],
          ["Photon wavelengths", "5513 Å and 4227 Å"],
          ["Intermediate-state lifetime", "About 5 ns"],
          ["Polariser transmittance, side 1 (parallel, crossed)", "0.97 ± 0.01, 0.038 ± 0.004"],
          ["Polariser transmittance, side 2 (parallel, crossed)", "0.96 ± 0.01, 0.037 ± 0.004"],
          ["Photomultiplier quantum efficiency", "0.13 at 5513 Å, 0.28 at 4227 Å"],
          ["Coincidence window", "8.1 ns"],
          ["Coincidence rate, polarisers removed", "0.3 to 0.1 per second"],
          ["Total counting time", "About 200 hours"],
        ],
      },
    },
    {
      heading: "The measurement: Freedman’s inequality and a 6σ result",
      paras: [
        "The 1972 test did not compute the four-correlation CHSH sum directly. It used a simpler form, Freedman’s inequality, suited to a rotationally symmetric source. Let R(φ) be the coincidence rate with polarisers at relative angle φ and R₀ the rate with both removed. The Clauser–Shimony review gives the test as a bound on |R(22.5°) − R(67.5°)|/R₀: under the CHSH-type assumptions it cannot exceed one quarter. The paper writes the test as Δ ≤ 0, where Δ is the normalised difference minus ¼.",
        "The measured ratios were R(22.5°)/R₀ = 0.400 ± 0.007 and R(67.5°)/R₀ = 0.100 ± 0.003. Their difference is 0.300, so Δ = 0.050 ± 0.008, which the authors called a clear violation. All errors in the paper are conservative one-standard-deviation estimates. Dividing 0.050 by 0.008 gives about 6.3 standard deviations, matching the 6.3-sigma figure Caltech quotes.",
        "Just as important, the measured value matched quantum mechanics. Freire’s history and the 1978 review both give the quantum prediction for this apparatus as 0.301 ± 0.007, against the measured 0.300 ± 0.008. It is below the ideal value because real polarisers leak and a wide collection cone dilutes the correlation. The worked example reproduces 0.301 from the transmittances in the paper.",
        "Clauser had hoped for the opposite outcome. He told Caltech Associates: “I was very sad to see that my own experiment had proven Einstein wrong.” The AIP history describes the result as dashing his hopes, and notes that some physicists considered the agreement with quantum mechanics a reason to regard the work as pointless. Clauser’s phrasing elsewhere is blunter: “Bohr was right, and Einstein was wrong.”",
      ],
      worked: {
        title: "From polariser data to the quantum prediction of 0.301",
        steps: [
          "For a J = 0 → 1 → 0 cascade, standard theory gives R(φ)/R₀ = ¼[(ε₁ + ε₁′)(ε₂ + ε₂′) + (ε₁ − ε₁′)(ε₂ − ε₂′)F cos 2φ], where ε is a polariser’s transmittance for light parallel to its axis, ε′ for crossed light, and F is a factor below 1 for the finite collection angle.",
          "Insert the paper’s values: ε₁ = 0.97, ε₁′ = 0.038, ε₂ = 0.96, ε₂′ = 0.037, and F = 0.99 for the 30° half-angle.",
          "First term: (0.97 + 0.038)(0.96 + 0.037) = 1.008 × 0.997 = 1.005.",
          "Second term: (0.97 − 0.038)(0.96 − 0.037)(0.99) = 0.932 × 0.923 × 0.99 = 0.852.",
          "At φ = 22.5°, cos 45° = 0.7071, so R/R₀ = ¼(1.005 + 0.602) = 0.402. At φ = 67.5°, cos 135° = −0.7071, so R/R₀ = ¼(1.005 − 0.602) = 0.101.",
          "Predicted difference: 0.402 − 0.101 = 0.301. Measured: 0.400 − 0.100 = 0.300 ± 0.008. Local bound: 0.250.",
          "With perfect polarisers and F = 1 the ratios would be 0.427 and 0.073, a difference of 0.354. Imperfect optics cost about 0.053 of the possible 0.104 margin above the bound, which is why polariser quality mattered so much.",
        ],
      },
    },
    {
      heading: "What the 1972 experiment did not settle",
      paras: [
        "The Nobel Foundation’s popular information lists the experiment’s limitations that Clauser and others discussed. It was inefficient at producing and catching photon pairs. The polariser settings were fixed in advance rather than switched during a photon’s flight. And because so few pairs were counted, a sceptic could argue that the detected pairs were an unrepresentative sample of all pairs emitted.",
        "Each objection corresponds to a loophole. The first and third make up the detection or fair-sampling loophole: the inequality was only violated given the assumption that the counted pairs behave like all pairs. The 1978 review puts a number on how far 1972 was from avoiding that assumption, describing an overall experimental efficiency of about 0.004. The second is the locality loophole. The AIP history states it directly: the Clauser–Freedman experiment could not rule out signalling between the two detectors. With settings that stay put for minutes, a slow, light-speed influence from one polariser could in principle reach the other side.",
        "None of this means the experiment was flawed. It means the conclusion is conditional: if the auxiliary assumptions hold, local hidden-variable theories are excluded by about six standard deviations. Clauser’s 1974 work with Horne, his mercury experiment and the 1978 review all aimed at making those assumptions explicit and as weak as possible. The worked example shows why the detection loophole was out of reach for 1970s photon experiments.",
      ],
      worked: {
        title: "How efficient must detectors be to avoid fair sampling?",
        steps: [
          "Suppose each side detects its photon with probability η, independently, and a sceptic’s model records every missed photon as the result +1.",
          "For a maximally entangled pair each side alone sees +1 and −1 equally often, so the observed correlation becomes E_obs = η²E + (1 − η)².",
          "Put this into the CHSH combination E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′). The constant terms add with signs +1, −1, +1, +1, giving S_obs = η² × 2√2 + 2(1 − η)².",
          "Require S_obs > 2: 2√2 η² + 2(1 − 2η + η²) > 2, which simplifies to η[(1 + √2)η − 2] > 0, so η > 2/(1 + √2) = 0.828.",
          "In 1972 the photomultipliers alone had quantum efficiencies of 0.13 and 0.28. Even ignoring lenses and filters, 0.13 × 0.28 ≈ 0.036 of pairs could be caught at best, far below 0.828² ≈ 0.69.",
          "So the 1972 result needed the fair-sampling assumption, and so did every photon test until detector technology changed.",
        ],
      },
    },
    {
      heading: "Clauser and Horne 1974, and the 1978 review",
      paras: [
        "In 1974 Clauser and Michael Horne published “Experimental consequences of objective local theories” in Physical Review D 10, 526. The journal received it on 10 August 1973. The abstract defines a broad class of theories, which the authors call objective local theories, extends the earlier analyses of Bell and of the 1969 paper, and states what an experiment must achieve to test the whole class. It also concludes that objective local theories meeting one plausible but untestable extra assumption already conflict with existing data.",
        "Two changes matter. First, the 1969 derivation was usually read as being about deterministic hidden variables, where each particle carries definite answers. Freire’s history notes that the 1974 paper showed that stochastic local theories, in which hidden variables only fix probabilities, are excluded by the same data. Second, the extra assumption changed. The 1978 review states it as the no-enhancement assumption: for every value of the hidden variable, inserting a polariser never raises the chance of a count. That is weaker in some respects than CHSH fair sampling.",
        "The paper also produced the Clauser–Horne or CH inequality, which is written in terms of probabilities of single and joint detections rather than correlations of ±1 results. Its practical advantage is that it needs only the single and coincidence counts at each setting, not the number of pairs emitted. Clauser’s history notes that Bell refereed the manuscript, felt that some of his own terser points had been overlooked, and that the authors rewrote it and credited him.",
        "The same year, his history records, Clauser extended an earlier photon-splitting test by Ádám, Jánossy and Varga, using cascade photons to prepare single-photon states. The result, in Physical Review D 9, 853 (1974), was that photons did not split at a half-silvered mirror, as a classical wave picture would allow.",
        "In 1978 Clauser and Shimony gathered all this in “Bell’s theorem: experimental tests and implications”, Reports on Progress in Physics 41, page 1881, which the AIP history calls a landmark review. It set out the CHSH and CH versions with the assumptions each needs, explained why determinism is not required, and collected the cascade-photon tests (see the next section) along with positronium-annihilation and proton-pair experiments. Freire’s citation counts show how the attention came late: 742 for CHSH, 343 for Freedman–Clauser, 447 for Clauser–Horne and 571 for the review, only a minority of them before 1982.",
      ],
    },
    {
      heading: "The Harvard anomaly and the mercury repeat",
      paras: [
        "The Harvard group that Shimony had first approached also ran its experiment. Richard Holt and Frank Pipkin used an electron-excited cascade in mercury-198 with calcite-prism polarisers, and their 1973 result, in Holt’s thesis and a preprint, agreed with local theories rather than quantum mechanics. The Clauser–Shimony review gives their normalised difference as 0.216 ± 0.013 against a quantum prediction of 0.266. The Caltech Associates profile says the result was never published, and Clauser’s history says Holt and Pipkin later attributed it to a systematic error.",
        "For a while the scoreboard read one experiment each way. Clauser set out to break the tie by rebuilding the Harvard design. His Lawrence Berkeley Laboratory preprint LBL-4518, dated October 1975 and submitted to Physical Review Letters, describes the apparatus: a sealed Pyrex bulb filled mostly with mercury-202, electron-impact excitation, photons at 5676 Å and 4046 Å, pile-of-plates polarisers with 15 plates each, and a coincidence window of 12.93 ns. The run lasted 412 hours, about twice as long as the 1972 experiment.",
        "The outcome was a violation of the local bound by Δ = 0.0385 ± 0.0093, against a quantum prediction of 0.0341 for his apparatus. The preprint says the Harvard anomaly was not reproduced, and that its cause had not been identified. Clauser’s history adds that he then used the same apparatus to measure circular polarisation correlations.",
        "Independent confirmation came from Fry and Thompson, who used a cascade in mercury-200 at 4358 Å and 2537 Å. Clauser’s history cites their paper, Physical Review Letters 37, 465 (1976), as corroborating his result. The table compares all four cascade experiments as the 1978 review lists them.",
      ],
      table: {
        caption: "The four atomic-cascade Bell tests of 1972–1976, from the Clauser–Shimony review (local bound 0.250 on the normalised difference)",
        head: ["Experiment", "Source", "Measured difference", "Quantum prediction", "Agrees with"],
        rows: [
          ["Freedman and Clauser, 1972", "Calcium, 5513 and 4227 Å", "0.300 ± 0.008", "0.301 ± 0.007", "Quantum mechanics"],
          ["Holt and Pipkin, 1973", "Mercury-198, 5676 and 4047 Å", "0.216 ± 0.013", "0.266", "Local bound"],
          ["Clauser, 1976", "Mercury-202, 5676 and 4046 Å", "0.2885 ± 0.0093", "0.2841", "Quantum mechanics"],
          ["Fry and Thompson, 1976", "Mercury-200, 4358 and 2537 Å", "0.296 ± 0.014", "0.294 ± 0.007", "Quantum mechanics"],
        ],
      },
      worked: {
        title: "How many standard deviations each result sits from the line",
        steps: [
          "Freedman and Clauser: excess over the bound 0.300 − 0.250 = 0.050; 0.050 / 0.008 ≈ 6.3σ above the local limit.",
          "Clauser 1976: 0.2885 − 0.250 = 0.0385; 0.0385 / 0.0093 ≈ 4.1σ above the local limit.",
          "Fry and Thompson: 0.296 − 0.250 = 0.046; 0.046 / 0.014 ≈ 3.3σ above the local limit.",
          "Holt and Pipkin: 0.216 − 0.250 = −0.034, inside the local region; their shortfall from the quantum value is 0.266 − 0.216 = 0.050, and 0.050 / 0.013 ≈ 3.8σ.",
          "Three independent apparatuses gave values within about 0.004 of their quantum predictions; the one outlier missed its prediction by almost 4σ and was not reproduced, which points to a systematic problem in that apparatus.",
        ],
      },
    },
    {
      heading: "Livermore, atom interferometers and Talbot–Lau optics",
      paras: [
        "After Berkeley, the Caltech Associates profile says, Clauser joined Lawrence Livermore National Laboratory to do research on controlled-fusion plasma physics, and it suggests that the experimental skill shown in the Bell tests helped him get that job. The profile does not give dates for the Livermore years, and the other sources opened for this page do not either, so none are given here.",
        "His later physics moved into interferometry with matter and X-rays. Optica’s biography lists the steps. From 1987 to 1991 he proposed and patented atom interferometers as ultra-sensitive inertial and gravity sensors. In 1992, with Matthias Reinsch, he worked out number-theoretic properties of the fractional Talbot effect and invented what is now called the Talbot–Lau interferometer. From 1990 to 1997, with Shifang Li, he used Talbot–Lau interferometry to build an atom interferometer. Dmitry Budker, quoted by UC Berkeley, recalls him working unofficially at Berkeley on an atom interferometer in the 1990s.",
        "The Talbot effect is a self-imaging property of waves. When a plane wave passes through a grating with period d, the pattern just behind it reappears, sharp, at a distance called the Talbot length, z_T = 2d²/λ, where λ is the wavelength. At simple fractions of that distance smaller copies appear; which copies appear where is the number theory Clauser and Reinsch studied. A Talbot–Lau design adds a source grating, so that a broad, incoherent source behaves like many narrow coherent ones. That relaxes the demand for a perfectly coherent beam, which is hard to get for atoms and for laboratory X-rays.",
        "In 1998, Optica records, Clauser invented and patented Talbot–Lau interferometry for ultrahigh-resolution X-ray imaging, which enables X-ray phase-contrast imaging of soft tissue. Ordinary X-ray pictures record how much radiation is absorbed, and soft tissues absorb similarly. Phase-contrast methods record how much the wave is delayed, which can differ more. The worked example shows the scale of the geometry involved.",
      ],
      worked: {
        title: "Talbot lengths for an X-ray grating and the 1972 detector distance",
        steps: [
          "Talbot length: z_T = 2d²/λ. Take a grating period d = 2 μm = 2 × 10⁻⁶ m and X-rays of wavelength λ = 0.05 nm = 5 × 10⁻¹¹ m (illustrative values).",
          "d² = 4 × 10⁻¹² m², so 2d² = 8 × 10⁻¹² m².",
          "z_T = 8 × 10⁻¹² / 5 × 10⁻¹¹ = 0.16 m. Self-images appear at 16 cm and at simple fractions of it, a distance that fits on a laboratory bench.",
          "For comparison, the 1972 Bell test measured polarisation about 10 feet, or 3.05 m, apart. Light crosses 3.05 m in 3.05 / 299,792,458 s ≈ 10 ns, about the same as the 8.1 ns coincidence window, but settings stayed fixed for 100-second counting periods, ten billion times longer.",
        ],
      },
    },
    {
      heading: "From 1972 to loophole-free tests",
      paras: [
        "The next step came from France. The Nobel Foundation’s popular information describes Alain Aspect’s refinement: his apparatus recorded photons that passed the polarisers and those that did not, so more of each pair’s outcomes were used, and a switch redirected photons to one of two differently oriented polarisers after they had left the source. The polarisers were six metres apart, so the switching had to happen within a few billionths of a second. The AIP history says these early-1980s experiments closed the signalling loophole that the Clauser–Freedman test had left open.",
        "Anton Zeilinger’s group, the Nobel page continues, ran further tests that set the measurement directions using random numbers and, in one experiment, light from distant galaxies. The aim is to push any hidden link between how settings are chosen and how the photons were prepared as far back in time as possible.",
        "Closing the locality and detection loopholes in a single experiment took until 2015. A team with B. Hensen as first author and R. Hanson as last, posted its result on arXiv on 24 August 2015: entangled electron spins 1.3 km apart, S = 2.42 ± 0.20 from 245 trials, with a p-value of 0.039. As its title says, the test was loophole-free, needing neither the fair-sampling allowance nor the fixed settings of 1972, and 1.3 km gives each side about 4.3 μs to finish a measurement before light from the other side’s choice can arrive.",
        "The milestone table below puts Clauser’s work in that sequence. One assumption remains in every Bell test, including the loophole-free ones: that the setting choices are not correlated with the hidden variables. The galaxy-light experiments push that question back, but no experiment can remove it entirely.",
      ],
      table: {
        caption: "Selected Bell-test milestones, as described in the sources for this profile",
        head: ["Year", "Who", "What changed"],
        rows: [
          ["1969", "Clauser, Horne, Shimony, Holt", "Inequality and assumptions for a real photon experiment"],
          ["1972", "Freedman and Clauser, Berkeley", "First measured violation, Δ = 0.050 ± 0.008, fixed settings"],
          ["1974", "Clauser and Horne", "Objective local theories; weaker no-enhancement assumption"],
          ["1975–1976", "Clauser; Fry and Thompson", "Mercury tests agree with quantum mechanics; Harvard anomaly not reproduced"],
          ["Early 1980s", "Aspect, France", "Polarisers 6 m apart, switching within a few ns"],
          ["2015", "Hensen et al.", "Electron spins 1.3 km apart, S = 2.42 ± 0.20, 245 trials, p = 0.039"],
        ],
      },
    },
    {
      heading: "Recognition and the 2022 Nobel Prize",
      paras: [
        "Formal recognition came mostly decades later. Optica’s biography lists the Reality Foundation Prize in 1982 and a Citation Laureate in Physics listing from Thomson Reuters in 2011. In 2010 Clauser shared the Wolf Prize in Physics with Alain Aspect and Anton Zeilinger, the same three who would later share the Nobel Prize.",
        "On 4 October 2022 the three were named Nobel laureates in physics, each with a one-third share, “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”. The Nobel Foundation lists his affiliation then as J.F. Clauser & Assoc., Walnut Creek, California. Berkeley Lab’s announcement the same day quoted him, from a Nobel Media interview, as saying that he thought the work was important at the time “even though everybody told me I was crazy”.",
        "Clauser did not set out to build quantum technology; he set out to see whether Einstein’s local picture could survive. Berkeley Lab’s director, Mike Witherell, is quoted observing that it was ten years before physicists began to realise how entanglement could be exploited. The experiments supplied confidence that entanglement has no local classical explanation, which later protocols treat as a resource.",
        "The Nobel page notes where that has gone experimentally: entangled states have since been demonstrated over tens of kilometres of optical fibre and between a satellite and the ground. Device-independent key distribution, designed around a Bell test as its security check, starts from the same inequality Clauser helped turn into a measurement.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Co-author of the CHSH inequality",
      year: "1969",
      description:
        "With Michael Horne, Abner Shimony and Richard Holt, Clauser rewrote Bell’s inequality for an experiment with real polarisers and photon counters. The CHSH form uses four measured correlations and two settings per side, needs no perfect anticorrelation, and states the extra fair-sampling assumption required when most photons go undetected. It also named a concrete source, the calcium cascade.",
    },
    {
      title: "First measured violation of a Bell-type inequality",
      year: "1972",
      description:
        "With graduate student Stuart Freedman, Clauser built an apparatus in a Birge Hall basement at Berkeley and counted photon pairs from calcium atoms for about 200 hours. The normalised difference 0.300 ± 0.008 exceeded the local bound of 0.250 by about six standard deviations and matched the quantum prediction of 0.301. Settings were fixed and detection efficiency low, so the result relied on auxiliary assumptions.",
    },
    {
      title: "Objective local theories and the CH inequality",
      year: "1974",
      description:
        "With Horne, Clauser defined objective local theories, showed that stochastic as well as deterministic local models conflict with the data, and replaced fair sampling with the weaker no-enhancement assumption: inserting a polariser never raises the chance of a count. The resulting Clauser–Horne inequality uses single and coincidence count probabilities and does not need to know how many pairs were emitted.",
    },
    {
      title: "Resolving the Harvard mercury anomaly",
      year: "1975–1976",
      description:
        "When Holt and Pipkin’s mercury experiment appeared to favour local theories, Clauser rebuilt its design with mercury-202 and ran for 412 hours. He measured a violation of Δ = 0.0385 ± 0.0093, close to the quantum prediction of 0.0341, and did not reproduce the anomaly. With Fry and Thompson’s independent mercury result, this turned a split decision into three experiments against one.",
    },
    {
      title: "Bell-test review with Shimony",
      year: "1978",
      description:
        "The Clauser–Shimony review in Reports on Progress in Physics gathered the theory and all experiments to date, separated what the theorem proves from what tests assume, and stated what a decisive experiment would need. It became a standard reference: by Olival Freire’s count it had been cited 571 times, mostly after Aspect’s experiments drew wide attention to the field.",
    },
    {
      title: "Talbot–Lau atom and X-ray interferometry",
      year: "1987–1998",
      description:
        "Clauser patented atom interferometers as inertial and gravity sensors (1987–1991), invented the Talbot–Lau interferometer with Matthias Reinsch (1992), built an atom interferometer with Shifang Li (1990–1997), and patented Talbot–Lau X-ray interferometry for high-resolution imaging (1998). Optica notes that the X-ray method enables phase-contrast imaging of soft tissue, which ordinary absorption X-rays show poorly.",
    },
  ],
  honors: [
    { year: "1982", name: "Reality Foundation Prize" },
    { year: "2010", name: "Wolf Prize in Physics, shared with Alain Aspect and Anton Zeilinger" },
    { year: "2011", name: "Citation Laureate in Physics (Thomson Reuters), as listed by Optica" },
    { year: "2022", name: "Nobel Prize in Physics, one third share, with Alain Aspect and Anton Zeilinger" },
  ],
  publications: [
    {
      title: "Proposed experiment to test local hidden-variable theories (with M. A. Horne, A. Shimony and R. A. Holt)",
      year: "1969",
      venue: "Physical Review Letters 23, 880",
    },
    {
      title: "Experimental test of local hidden-variable theories (with S. J. Freedman)",
      year: "1972",
      venue: "Physical Review Letters 28, 938",
      url: "https://dx.doi.org/10.1103/physrevlett.28.938",
    },
    {
      title: "Experimental consequences of objective local theories (with M. A. Horne)",
      year: "1974",
      venue: "Physical Review D 10, 526",
      url: "https://www.doi.org/10.1103/PHYSREVD.10.526",
    },
    {
      title: "Experimental investigation of a polarization correlation anomaly",
      year: "1975",
      venue: "Lawrence Berkeley Laboratory preprint LBL-4518, October 1975, submitted to Physical Review Letters",
      url: "https://escholarship.org/content/qt8v862592/qt8v862592.pdf?t=p2astw",
    },
    {
      title: "Bell’s theorem: experimental tests and implications (with A. Shimony)",
      year: "1978",
      venue: "Reports on Progress in Physics 41, 1881",
      url: "https://sites.science.oregonstate.edu/~ostroveo/COURSES/ph651/Supplements_Phys651/RPP1978_Bell.pdf",
    },
  ],
  legacy: [
    "Clauser’s lasting contribution is methodological. Bell gave a theorem about ideal instruments; Clauser, with Horne, Shimony and Holt, showed how to test it with imperfect ones and was explicit about the extra assumptions that imperfection forces. Later Bell tests, including the 2015 loophole-free experiment, worked by removing assumptions first written down in the 1969 and 1974 papers.",
    "He also showed how to handle a conflicting result. When the Harvard mercury experiment disagreed with quantum mechanics, he did not dismiss it; he rebuilt it, ran it twice as long as his own first experiment, and reported that the anomaly did not reappear. Together with Fry and Thompson’s independent test, this left the 1970s cascade experiments at three in agreement with quantum mechanics and one unreproduced outlier.",
    "For quantum information, the Freedman–Clauser experiment is the first in a line of measurements showing that entangled correlations cannot be reproduced by any local classical mechanism. Device-independent protocols that use a Bell violation to certify secrecy rely on exactly that fact, and their security arguments use the CHSH combination he helped introduce."
  ],
  misconceptions: [
    {
      myth: "The 1972 Freedman–Clauser experiment proved that local hidden variables are impossible, with no assumptions.",
      fact: "It showed a violation of about six standard deviations, but only given auxiliary assumptions. Settings were fixed in advance and only a tiny fraction of pairs was detected, so fair sampling had to be assumed. Experiments closing both main loopholes together came in 2015.",
    },
    {
      myth: "Clauser expected and hoped to confirm quantum mechanics.",
      fact: "In his own accounts he hoped the opposite. He told Caltech Associates he privately suspected Einstein’s hidden-variable view might be right, and that he was very sad to see his experiment prove Einstein wrong.",
    },
    {
      myth: "Clauser invented the inequality by himself.",
      fact: "The CHSH paper had four authors: Clauser, Michael Horne, Abner Shimony and Richard Holt. Shimony and Horne reached the same idea independently, and the four chose to publish jointly rather than compete.",
    },
    {
      myth: "The first Bell experiments all agreed with quantum mechanics.",
      fact: "The 1973 Harvard experiment by Holt and Pipkin agreed with the local bound instead. It was never published, and Clauser’s 412-hour repeat in mercury-202 did not reproduce it.",
    },
  ],
  faq: [
    {
      q: "What does the C in CHSH stand for?",
      a: "It stands for Clauser. The inequality is named after the four authors of the 1969 Physical Review Letters paper: John Clauser, Michael Horne, Abner Shimony and Richard Holt. Clauser had described a test in an American Physical Society abstract; Shimony and Horne, who had the same idea and were working with Holt at Harvard, contacted him, and the four wrote one paper. It is distinct from the CH inequality of Clauser and Horne (1974).",
    },
    {
      q: "What exactly did the 1972 experiment measure?",
      a: "It counted coincidences between 5513 Å and 4227 Å photons from a two-step decay of calcium atoms, with polarisers at relative angles of 22.5° and 67.5°, and with the polarisers removed. The ratios were 0.400 ± 0.007 and 0.100 ± 0.003 of the no-polariser rate. Their difference, 0.300 ± 0.008, exceeds the local bound of 0.250 and matches the quantum prediction of 0.301.",
    },
    {
      q: "Why did the experiment take about 200 hours?",
      a: "Very few pairs were caught. Only a small share of the calcium atoms entered the right cascade, the lenses collected part of the light, filters and polarisers lost more, and the photomultipliers had quantum efficiencies of 0.13 and 0.28. With polarisers removed, true coincidences came at 0.1 to 0.3 per second. Hundreds of hours were needed to bring the error down to about 0.008.",
    },
    {
      q: "Was Stuart Freedman a co-discoverer?",
      a: "Yes. He was first author of the 1972 paper, and the experiment was his PhD dissertation, completed that year. He died in 2012, and Nobel Prizes are not awarded posthumously. UC Berkeley’s accounts say the Nobel Committee acknowledged his role and quote Dmitry Budker as sure that Freedman would have shared the prize had he lived. Freedman later worked on neutrinos and the weak interaction.",
    },
    {
      q: "What is the difference between the CHSH and CH inequalities?",
      a: "Both bound the correlations local theories can produce. CHSH (1969) uses correlations of ±1 outcomes and, with real detectors, needs the fair-sampling assumption that detection probability does not depend on settings. CH (1974) uses probabilities of single and joint counts and the no-enhancement assumption, that a polariser never raises the chance of detection. CH does not require knowing how many pairs were emitted.",
    },
    {
      q: "What did Clauser work on after the Bell tests?",
      a: "Caltech Associates says he moved to Lawrence Livermore National Laboratory to work on controlled-fusion plasma physics. Optica lists atom interferometers patented as inertial and gravity sensors (1987–1991), the Talbot–Lau interferometer invented with Matthias Reinsch (1992), an atom interferometer built with Shifang Li (1990–1997), and a 1998 patent for Talbot–Lau X-ray interferometry, which enables phase-contrast imaging of soft tissue.",
    },
    {
      q: "Did Clauser’s work lead directly to quantum computers?",
      a: "Not directly. His experiments tested a question in the foundations of physics, and none of the papers discussed here concerns computing. Their importance for quantum information is that they established that entangled correlations have no local classical explanation. The Nobel citation calls the work pioneering for quantum information science, and device-independent key distribution is designed around a Bell-test violation.",
    },
    {
      q: "Where was Clauser working when he received the Nobel Prize?",
      a: "The Nobel Foundation lists his affiliation at the time of the 2022 award as J.F. Clauser & Assoc. in Walnut Creek, California, and its popular information describes him as a research physicist there. The prize was announced on 4 October 2022, and he received one third of it, shared with Alain Aspect and Anton Zeilinger, who had also shared the 2010 Wolf Prize with him.",
    },
  ],
  famousQuote: {
    text: "I was very sad to see that my own experiment had proven Einstein wrong.",
    source: "John Clauser, quoted by Caltech Associates in its Q&A on his first experimental proof of entanglement",
  },
  related: [
    { label: "Bell inequality", href: "/dictionary/bell-inequality" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "Local hidden variables", href: "/dictionary/local-hidden-variables" },
    { label: "EPR paradox", href: "/dictionary/epr-paradox" },
    { label: "Quantum nonlocality", href: "/dictionary/quantum-nonlocality" },
    { label: "Entanglement", href: "/learn/entanglement" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Single-photon detector", href: "/dictionary/single-photon-detector" },
    { label: "Entanglement visualiser", href: "/entanglement-visualizer" },
  ],
  relatedPeople: ["john-bell", "alain-aspect", "anton-zeilinger", "daniel-greenberger", "nicolas-gisin"],
  reviewed: "December 2026",
  sources: [
    {
      title: "John Clauser: facts (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2022/clauser/facts/",
      note: "Nobel facts page: full name, birth date and place (1 December 1942, Pasadena), affiliation at the time of the award (J.F. Clauser & Assoc., Walnut Creek), prize motivation and one-third share.",
    },
    {
      title: "The Nobel Prize in Physics 2022: popular information (NobelPrize.org)",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      note: "Columbia PhD 1969, calcium source, fixed polariser angles, limitations of the 1972 test, Stuart Freedman’s dates (1944–2012), Aspect’s six-metre switching experiment, Zeilinger’s random and galaxy-light settings, later fibre and satellite demonstrations.",
    },
    {
      title: "Proving that quantum entanglement is real: a Q&A with Caltech alumnus John Clauser (Caltech Associates)",
      url: "https://associates.caltech.edu/news/proving-that-quantum-entanglement-is-real",
      note: "BS 1964, family Caltech connections, Bell’s encouragement, the 6.3-sigma result about 10 feet apart, the unpublished Harvard result, later Livermore fusion plasma work, 2010 Wolf Prize and the quoted remarks on Einstein and Bohr.",
    },
    {
      title: "A Graduate Student’s Role in the 2022 Nobel Prize in Physics (UC Berkeley Physics, Robert Sanders, 4 October 2022)",
      url: "https://physics.berkeley.edu/news/graduate-students-role-2022-nobel-prize-physics",
      note: "1971 setup in a Birge Hall sub-basement with borrowed Kocher–Commins equipment, Freedman’s 1972 dissertation and later career, Budker’s remarks, Clauser’s 1990s atom interferometer work at Berkeley.",
    },
    {
      title: "Former Berkeley Lab Scientist John Clauser Among Three Awarded the 2022 Nobel for Physics (Berkeley Lab News Center, 4 October 2022)",
      url: "https://newscenter.lbl.gov/2022/10/04/john-clauser-awarded-2022-nobel-physics/",
      note: "Postdoctoral years 1969–1975 at Berkeley Lab and UC Berkeley, Atomic Energy Commission support, quotes from Mike Witherell and from Clauser’s Nobel Media interview.",
    },
    {
      title: "Entanglement and experiment, part 2: Oral history of the first Bell tests (AIP History, William Thomas, 6 March 2026)",
      url: "https://www.aip.org/history/entanglement-experiment-2",
      note: "Astrophysics doctorate at Columbia, MIT presentation and Kocher, late-1969 Berkeley postdoc with Townes, Commins’s reluctance and Freedman’s assignment, replacement of Kocher’s hardware, locality limitation, 1978 review.",
    },
    {
      title: "Olival Freire Jr., “Philosophy Enters the Optics Laboratory: Bell’s Theorem and its First Experimental Tests (1965–1982)”, arXiv:physics/0508180",
      url: "https://www.arxiv.org/pdf/physics/0508180",
      note: "History paper: cosmic microwave background thesis under Patrick Thaddeus, letter to Bell of 14 February 1969 and Bell’s reply of 5 March, Freedman–Clauser 0.300 ± 0.008 against 0.301 ± 0.007, Clauser–Horne on stochastic theories, citation counts.",
    },
    {
      title: "John F. Clauser, “Early History of Bell’s Theorem: Theory and Experiment” (copy on a University of Illinois course page)",
      url: "https://courses.physics.illinois.edu/phys513/sp2019/reading/week8/ClauserBellHistory.pdf",
      note: "Clauser’s own account: Wu and Kasday, Kocher–Commins angles, letters to Bell, Bohm and de Broglie, Shimony’s call, Townes giving half his time, Bell refereeing Clauser–Horne, the 1974 photon-splitting test, Erice 1976.",
    },
    {
      title: "Freedman and Clauser, Physical Review Letters 28, 938 (1972): APS record",
      url: "https://dx.doi.org/10.1103/physrevlett.28.938",
      note: "Journal record: received 4 February 1972; abstract on the linear polarisation correlation of calcium cascade photons and the violation of a generalised Bell inequality.",
    },
    {
      title: "Freedman and Clauser, “Experimental Test of Local Hidden-Variable Theories” (full text, copy on a Temple University course page)",
      url: "https://faculty.cst.temple.edu/~tuf43817/PHYS5701/PhysRevLett.28.938.pdf",
      note: "Apparatus details checked here: calcium cascade levels, 2275 Å excitation, 5513 and 4227 Å photons, polariser transmittances, detector efficiencies, 8.1 ns window, about 200 hours, R ratios and Δ = 0.050 ± 0.008.",
    },
    {
      title: "Clauser and Horne, Physical Review D 10, 526 (1974): APS record",
      url: "https://www.doi.org/10.1103/PHYSREVD.10.526",
      note: "Journal record: received 10 August 1973; abstract defining objective local theories, the experimental requirements to test them, and the conflict with existing data under a supplementary assumption.",
    },
    {
      title: "Clauser and Shimony, “Bell’s theorem: experimental tests and implications”, Reports on Progress in Physics 41 (1978) (copy on an Oregon State University course page)",
      url: "https://sites.science.oregonstate.edu/~ostroveo/COURSES/ph651/Supplements_Phys651/RPP1978_Bell.pdf",
      note: "Review: CHSH form and auxiliary assumption, the no-enhancement assumption, the table of four cascade experiments with measured and predicted values, and the overall efficiency of the 1972 test.",
    },
    {
      title: "John F. Clauser, “Experimental Investigation of a Polarization Correlation Anomaly”, LBL-4518 (eScholarship, University of California)",
      url: "https://escholarship.org/content/qt8v862592/qt8v862592.pdf?t=p2astw",
      note: "October 1975 Berkeley Lab preprint: mercury-202 source, electron-impact excitation, 412-hour run, Δ = 0.0385 ± 0.0093 against 0.0341 predicted, and the Holt–Pipkin anomaly not reproduced.",
    },
    {
      title: "John F. Clauser: biography (Optica)",
      url: "https://www.optica.org/history/biographies/bios/john_f_clauser/",
      note: "Describes him as an American physicist; lists atom interferometer patents (1987–1991), Talbot–Lau work with Reinsch (1992) and Li (1990–1997), the 1998 X-ray patent, and honours from 1982 to 2022.",
    },
    {
      title: "Hensen et al., “Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km”, arXiv:1508.05949",
      url: "https://arxiv.org/abs/1508.05949",
      note: "arXiv abstract: submitted 24 August 2015; 1.3 km separation, 245 trials, S = 2.42 ± 0.20, p = 0.039.",
    },
  ],
};
