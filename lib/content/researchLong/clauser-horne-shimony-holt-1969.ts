import type { ResearchLong } from "../researchTypes";

export const clauserHorneShimonyHolt1969Long: ResearchLong = {
  background: [
    "Einstein, Podolsky and Rosen argued in 1935 that quantum mechanics might be an incomplete description, and that extra variables carried by each particle could fix the results of later measurements. Bell’s 1964 paper turned that suggestion into a sharp claim: if outcomes depend only on such variables and on the local measurement setting, then the correlations between two distant particles must obey an inequality that the quantum spin singlet breaks. Bell’s paper settled a question of principle, but it said nothing about how to check it in a laboratory.",
    "Bell’s derivation leaned on an idealisation. It assumed that for one choice of settings the two results are perfectly anticorrelated, and that every particle is detected and gives a clean ±1 answer. No real source, polarizer or photon counter behaves like that. A sceptic could therefore accept Bell’s theorem and still say that it does not apply to any experiment that can actually be built.",
    "Two older experiments touched the subject. Wu and Shaknov had measured correlations between the 0.5 MeV gamma rays from positronium annihilation, and Kocher and Commins had measured the polarization correlation of visible photon pairs from a calcium atomic cascade. The 1969 paper explains why neither could decide anything. The gamma-ray work had to use Compton scattering as a polarimeter, which the authors call a statistically weak index of polarization. The calcium work used polarizers of modest efficiency and only compared parallel and perpendicular orientations, 0° and 90°, where local models have no trouble matching quantum mechanics.",
    "The proposal came from two directions at once. According to the historian Olival Freire, writing in 2006, Clauser announced a Bell-test idea in an abstract for the spring 1969 American Physical Society meeting, while Abner Shimony and his doctoral student Michael Horne at Boston University had been working on the same problem since 1968. Shimony contacted Clauser, and the Harvard student Richard Holt, who was preparing a cascade experiment in Pipkin’s group, joined them. The paper itself carries a footnote saying that Shimony and Horne reached the same conclusions independently.",
  ],
  whatTheyDid: [
    "The authors kept Bell’s framework: a hidden variable λ with a distribution p(λ) that does not depend on the settings, and deterministic outcomes A(a, λ) and B(b, λ) equal to ±1, with A independent of the far setting b and B independent of a. The correlation is P(a,b), the average of A·B over λ. The new step was to stop assuming perfect correlation. Instead of Bell’s P(b,b) = ±1, they allowed P(b′,b) = 1 − δ for some setting b′ and small δ, and carried δ through the bound. The result is an inequality on four correlations that holds for any δ.",
    "Next they made the inequality match what a photon experiment records. A linear polarizer either passes a photon or not, so passage can be read as +1 and absorption as −1. Removing a polarizer is treated as a special setting in which every photon counts as passing. With one added assumption about detectors, the correlation P(a,b) becomes a fixed combination of four counting rates: the coincidence rate R(a,b) with both polarizers in place, the rates R₁(a) and R₂(b) with one polarizer removed, and the rate R₀ with both removed.",
    "That added assumption reads, in the paper’s words in paraphrase: if a pair of photons emerges from both polarizers, the probability that both are then detected does not depend on the polarizer orientations. It lets the experiment ignore the fact that the photomultipliers of the day caught only a tiny fraction of photons. In footnote 7 the authors concede that a hidden-variable advocate could challenge it, and reply that only highly pathological detectors could turn hidden-variable passage rates into the quantum counting rates.",
    "Finally they computed what quantum mechanics predicts for a J = 0 → 1 → 0 atomic cascade seen by two detectors that each collect light within a cone of half-angle θ. The prediction depends on the parallel and perpendicular transmissions of the two polarizers (written ε_M and ε_m) and on a factor F(θ) that measures how much of the ideal correlation survives at that collection angle. They chose the angles that give the largest violation and plotted, in their Figure 1, the widest collection cone allowed for each polarizer efficiency.",
  ],
  results: [
    "The central result is the inequality now called CHSH: for any local hidden-variable model, |P(a,b) − P(a,c)| + P(b′,b) + P(b′,c) ≤ 2. The modern form, with settings a, a′ on one side and b, b′ on the other, is S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′) with |S| ≤ 2. For ideal photon pairs with correlation cos 2φ, the paper’s angles give a value of 2√2 ≈ 2.828, which this page recomputes in NumPy.",
    "For the 0 → 1 → 0 cascade the best angles are α = 22.5°, β = 45° and γ = 157.5°; for a 0 → 1 → 1 cascade they are 67.5°, 135° and 112.5°. In both cases only two relative polarizer orientations, 22.5° and 67.5°, need to be measured. Written in rates and specialised to these angles, the inequality becomes 3R(φ) − R(3φ) ≤ R₁ + R₂ at φ = 22.5°, a form that the Clauser–Shimony review of 1978 also quotes.",
    "The paper’s Equation (4) gives the condition for quantum mechanics to violate the rate inequality: √2·F(θ) + 1 > 2/ε_M, for two equal polarizers. With a perfect correlation factor F = 1 this needs ε_M above 2/(1 + √2) ≈ 0.828. Because F falls as the collection cone widens, better polarizers buy a wider cone and therefore more counts. The authors note that uncoated calcite polarizers, with ε_M about 0.92, would already work, and antireflection-coated ones, about 0.95, would allow a larger θ.",
    "The practical recommendation was specific: repeat the Kocher–Commins calcium measurement with efficient polarizers, add runs at 22.5° and 67.5°, and add runs with first one polarizer and then the other removed so that R₁ and R₂ are measured. That is the experiment Freedman and Clauser carried out at Berkeley and published in 1972.",
  ],
  limitations: [
    "The paper is a proposal. It contains no data, and its prediction that quantum mechanics would win was a prediction, not a measurement. Whether nature followed quantum mechanics in this regime was still open when it was published.",
    "The detector assumption is a real gap. Any experiment that relies on it leaves open what later became known as the detection or fair-sampling loophole: a local model in which the hidden variable also decides whether a photon is detected can mimic the quantum rates. Clauser and Shimony’s 1978 review compares this assumption with the one Clauser and Horne later used, which only requires that inserting a polarizer can never raise the chance of detection, and notes that neither follows from what is observed on average.",
    "The proposal uses fixed polarizer settings during each run. The Clauser–Shimony review lists, as a separate requirement, that the settings be changed rapidly while the photons are in flight, so that the choice at one side cannot reach the other side in time; it credits that idea to Bohm and Aharonov in 1957. The 1969 design does not address it, which leaves the locality loophole open.",
    "The derivation assumes that p(λ) does not depend on the settings, so the choice of settings must be independent of whatever fixed the outcomes. The paper takes this for granted. Later work calls it measurement independence or freedom of choice, and no experiment can remove it completely.",
    "The paper also does not ask how large quantum correlations can be in general. It shows that one quantum value exceeds the local bound; whether quantum theory has its own, higher ceiling was the question Tsirelson took up in 1980, and for this combination that ceiling is 2√2.",
  ],
  legacy: [
    "Freedman and Clauser reported the first test in Physical Review Letters in 1972, using a calcium cascade, pile-of-plates polarizers with parallel transmissions of 0.97 and 0.96, and about 200 hours of counting. They measured R(22.5°)/R₀ − R(67.5°)/R₀ = 0.300 ± 0.008 against a quantum prediction of 0.301 ± 0.007 and a local bound of 0.25, which they wrote as δ = 0.050 ± 0.008.",
    "The next results did not all agree. The Clauser–Shimony review lists Holt and Pipkin’s mercury experiment, which found 0.216 ± 0.013 against a quantum prediction of 0.266 and so sided with local models, followed by Clauser’s 1976 repeat (0.2885 ± 0.0093) and Fry and Thompson’s laser-excited measurement (0.296 ± 0.014), both in line with quantum mechanics. The review traces the Holt–Pipkin discrepancy partly to stresses in the apparatus; Freire reports that Fry and Thompson collected their data in 80 minutes rather than hundreds of hours.",
    "Aspect, Dalibard and Roger in 1982 switched the analyzers about every 10 ns while the photons were in flight, with a light travel time of 40 ns between the two sides, and reported a violation of a CHSH-like rate inequality by 5 standard deviations. In 2015 the Delft group of Hensen and colleagues measured the CHSH quantity itself on electron spins 1.3 km apart and reported S = 2.42 ± 0.20, and the NIST group of Shalm and colleagues reported photon results with p-values down to 5.9 × 10⁻⁹; both teams closed the detection and locality loopholes in the same run.",
    "The Nobel Committee awarded the 2022 Nobel Prize in Physics to Alain Aspect, John Clauser and Anton Zeilinger “for experiments with entangled photons, establishing the violation of Bell inequalities”. Freire’s 2006 count gives 742 citations of the CHSH paper, only 92 of them before 1982, which matches his account that the subject was treated as marginal for over a decade.",
  ],
  keyNumbers: [
    { label: "Local hidden-variable bound on the four-correlation combination", value: "2 (CHSH 1969)" },
    { label: "Quantum value at the paper’s angles", value: "2√2 ≈ 2.828 (computed for this page)" },
    { label: "Polarizer angles to measure", value: "22.5° and 67.5° (CHSH 1969)" },
    { label: "Minimum polarizer transmission at F = 1", value: "2/(1 + √2) ≈ 0.828 (from the paper’s Eq. 4, computed for this page)" },
    { label: "Calcite polarizer transmissions the authors assumed", value: "about 0.92 uncoated, 0.95 antireflection-coated (CHSH 1969)" },
    { label: "Freedman–Clauser 1972 measured difference of rate ratios", value: "0.300 ± 0.008 against the bound 0.25 (Freedman and Clauser 1972)" },
    { label: "Significance of the 1972 violation", value: "0.050 / 0.008 ≈ 6.3 standard deviations (computed for this page)" },
    { label: "Delft 2015 loophole-free CHSH value", value: "S = 2.42 ± 0.20 over 245 trials (Hensen et al. 2015)" },
    { label: "Received and published", value: "Received 4 August 1969; issue of 13 October 1969 (Physical Review Letters)" },
  ],
  howToRead: [
    "The paper is five pages long. Read the first two paragraphs for the claim, then the derivation that follows Bell’s notation and introduces δ; it is short and uses only the facts that A and B equal ±1 and that p(λ) integrates to 1. The paragraph that introduces the detector assumption, together with footnote 7, is the part most often discussed later, so read it slowly.",
    "The notation differs from modern textbooks. The paper writes the inequality with settings a, b, c and b′, uses P for the correlation where most texts now write E, and expresses angles as α = b − a, β = c − b and γ = b′ − b. Polarizer transmissions are ε_M for light polarized along the axis and ε_m for light polarized across it, with primes for the second polarizer. F₁(θ) and F₂(θ) are the correlation factors for the two cascade types.",
    "Figure 1 is the figure that matters for experimenters: it shows, for each polarizer efficiency between about 0.84 and 1.00, the widest detector half-angle that still allows a violation, with one curve for each cascade type. The site’s Bell States and the CHSH Test lesson covers the modern S = 2√2 calculation for qubits; this page’s deep sections instead rebuild the rate inequality and the polarizer threshold.",
  ],
  faq: [
    {
      q: "What does CHSH stand for?",
      a: "The initials of the four authors: John Clauser, Michael Horne, Abner Shimony and Richard Holt. The CHSH inequality is the four-correlation Bell inequality from their 1969 Physical Review Letters paper.",
    },
    {
      q: "How is the CHSH inequality different from Bell’s 1964 inequality?",
      a: "Bell’s version needed one pair of settings with perfect correlation and used three settings. CHSH uses four correlations, needs no perfect correlation, and was rewritten in terms of photon counting rates, which made it testable with real polarizers and detectors.",
    },
    {
      q: "Did the CHSH paper prove that quantum mechanics is right?",
      a: "No. It proposed an experiment and showed that quantum mechanics predicts a violation. The first measurement was Freedman and Clauser’s in 1972, and experiments without the main loopholes came only in 2015.",
    },
    {
      q: "Where does the value 2√2 come from?",
      a: "Each of the three positive terms equals cos 45° = 1/√2 ≈ 0.707 at the chosen angles and the subtracted term equals −0.707, so the total is 4 × 0.707 ≈ 2.828. Tsirelson’s 1980 paper took up the question of a quantum ceiling on such correlations; for this combination it is 2√2, so no quantum state or measurement does better.",
    },
    {
      q: "What was the supplementary assumption, and why did it matter?",
      a: "It said that once a photon pair has passed both polarizers, the chance that both are detected does not depend on the polarizer angles. It let experiments with detectors that caught well under 1 percent of photons use rate ratios, but it leaves open the detection loophole.",
    },
    {
      q: "Why 22.5° and 67.5°?",
      a: "For photon pairs whose correlation varies as cos 2φ, those relative angles make the three added correlations as large and the subtracted one as negative as possible at the same time. A scan over φ done for this page puts the maximum of 3cos 2φ − cos 6φ at exactly 22.5°.",
    },
    {
      q: "Is the CHSH inequality still used?",
      a: "Yes. The 2015 Delft loophole-free test reported its result as a CHSH value, S = 2.42 ± 0.20, and device-independent key distribution and certified randomness protocols use the CHSH value to bound what an eavesdropper can know.",
    },
  ],
  relatedAlgorithms: ["device-independent-qkd", "e91-protocol", "certified-randomness"],
  relatedHardware: [],
  relatedTerms: ["bell-inequality", "local-hidden-variables", "entanglement", "no-signalling-theorem"],
  relatedIndustries: ["cybersecurity"],
  lessonLinks: [
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "project-bell-test-on-real-hardware", title: "Project: A Bell Test on Real Hardware" },
  ],
  relatedPapers: [
    "bell-epr-paradox-1964",
    "einstein-podolsky-rosen-1935",
    "aspect-bell-time-varying-analyzers-1982",
    "hensen-loophole-free-bell-test-2015",
    "ekert-quantum-cryptography-bell-1991",
  ],
};
