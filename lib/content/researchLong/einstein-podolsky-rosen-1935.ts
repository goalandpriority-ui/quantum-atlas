import type { ResearchLong } from "../researchTypes";

export const einsteinPodolskyRosen1935Long: ResearchLong = {
  background: [
    "By 1935 quantum mechanics had passed every experimental test put to it, and the question Einstein kept pressing was no longer whether its predictions were right. It was whether the wavefunction told the whole story about a single system. The uncertainty relations say that a state with a sharp momentum has a completely spread-out position, and the standard reading, associated with Bohr and Heisenberg, was that the position then simply has no definite value. Einstein suspected instead that the spread reflected missing information, the way a weather forecast’s probabilities reflect what the forecaster does not know.",
    "Earlier debates between Einstein and Bohr had turned on whether a clever apparatus could measure two incompatible quantities at once, and Bohr had answered each proposal by showing how the measurement itself disturbed the system. The 1935 paper changed the line of attack. It did not try to beat the uncertainty relations on one particle. It used a second, distant particle as a way to learn about the first without touching it, so that the disturbance reply would have nothing to act on.",
    "The three authors were at the Institute for Advanced Study in Princeton. According to the Institute’s own history article (Kelly Devine Thomas, 2013), Einstein had recruited Podolsky and Rosen as Institute members in 1934. The Stanford Encyclopedia of Philosophy entry by Arthur Fine reports that the paper grew out of discussions among the three, that Podolsky wrote the text, and that Einstein did not check the draft before it went to Physical Review. The journal’s page gives the received date as 25 March 1935 and the publication date as 15 May 1935.",
    "The paper is short, about four journal pages, with no reference list and no proposed experiment. It is a logical argument with two premises (a definition of completeness and a criterion for reality), one worked single-particle example, and one two-particle example built from an explicit wavefunction. Everything that followed, from Bohr’s reply to Bell’s theorem to modern quantum key distribution, argues with one of those premises or uses that two-particle state.",
  ],
  whatTheyDid: [
    "First they fixed their terms. A theory is complete, in their sense, if every element of physical reality has a counterpart in it. To decide what counts as an element of reality they offered a sufficient condition, not a full definition: if, without in any way disturbing a system, one can predict a quantity with certainty (probability one), then there is an element of reality corresponding to that quantity. The authors stress that the condition is sufficient only; something might be real without passing it.",
    "Next they showed how the criterion works on one particle. A plane wave with fixed momentum p₀ is an eigenfunction of the momentum operator, so its momentum passes the test and is real. The same wave gives a flat probability for position: the chance of finding the particle between a and b is proportional to b − a, wherever the interval is. Position therefore fails the test. Because momentum and position operators do not commute, the authors framed a choice: either the wavefunction is incomplete, or two non-commuting quantities cannot both be real at the same time.",
    "The core of the paper, its section 2, sets up two systems that interact for a while and then separate. The joint wavefunction can be expanded in eigenfunctions of any quantity measured on the first system, and each choice of measurement leaves the second system in a different wavefunction. The authors then gave a concrete state, an integral over plane waves that, in modern notation, is proportional to a delta function of x₁ − x₂ + x₀. Measuring the momentum of particle 1 and getting p leaves particle 2 with momentum −p; measuring the position of particle 1 and getting x leaves particle 2 at x + x₀.",
    "The step that does the work is a no-disturbance assumption. Once the particles no longer interact, nothing done to particle 1 can change the real state of particle 2. The experimenter could choose either measurement on particle 1, so particle 2 must carry definite values for both its momentum and its position. The paper writes the commutator of these two operators, PQ − QP = h/2πi, to show they are exactly the non-commuting pair that quantum mechanics says cannot both be sharp.",
  ],
  results: [
    "The conclusion is stated as a logical result. If the wavefunction were complete, then non-commuting quantities could not be real together; but the two-particle argument shows they are real together; so the wavefunction is not complete. The final paragraph says the authors believe a complete description is possible, but they do not offer one.",
    "The authors also anticipated one objection. A critic could say two quantities count as simultaneously real only if they can be simultaneously measured or predicted. The paper replies that this would make the reality of particle 2’s position and momentum depend on which measurement is made on particle 1, which does not disturb particle 2 in any way, and states that no reasonable definition of reality could be expected to permit this.",
    "There are no data in the paper, and no numbers beyond the symbols in its eighteen equations. Its lasting results are three pieces of structure. The first is the criterion of reality, which made “element of reality” a technical term. The second is the observation that one entangled state can be expanded in more than one basis, so a distant measurement choice decides which kind of state the far particle is left in. The third is the explicit state with sharp relative position and sharp total momentum, which became the template for continuous-variable entanglement.",
    "The worked example in the deep sections below replaces the paper’s delta function with a normalisable Gaussian pair (an illustration computed for this page). There, particle 2 alone obeys the Heisenberg bound by a wide margin, while the two spreads inferred from particle 1 multiply to about one twelfth of it. That gap is the EPR situation stated quantitatively.",
  ],
  limitations: [
    "The state the paper writes down cannot be normalised. A delta function in x₁ − x₂ has infinite norm, and a perfectly sharp total momentum means the pair is spread over all of space. The argument still makes sense as a limit of increasingly sharp states, but any real experiment works with finite spreads and has to show the correlations are strong enough, which is why later criteria such as Reid’s (1989) compare inferred uncertainties against a bound rather than asking for certainty.",
    "The reality criterion is doing heavy lifting, and Bohr attacked exactly there. In his reply in the same journal (received 13 July 1935, published 15 October 1935), Bohr argued that the phrase “without in any way disturbing a system” hides an essential ambiguity: there is no mechanical disturbance of particle 2, but the measurement on particle 1 changes the conditions that define what kinds of prediction about particle 2 are possible. On Bohr’s view the two possible measurements are mutually exclusive arrangements, and one may not combine their results into simultaneous reality.",
    "The paper assumes locality and separability without isolating them. Fine’s encyclopedia entry separates the two ideas: separability, that spatially separated systems each have their own real state, and locality, that acting on one cannot change the real state of the other. The 1935 text folds both into the single phrase about not disturbing the second system. Later work showed these assumptions, not the reality criterion, are where experiments put the pressure.",
    "The paper did not propose any test, and nothing in it distinguishes its view from Bohr’s by experiment. For almost thirty years the disagreement looked like a matter of interpretation. Only when Bell asked what predictions a local hidden-variable completion would actually make did the EPR picture become falsifiable, and the answer was that it disagrees with quantum mechanics.",
  ],
  legacy: [
    "Schrödinger answered within months. Fine’s entry and the Reid et al. review both credit him with naming the phenomenon entanglement and with calling the apparent effect of one measurement on the distant state steering, in his 1935 and 1936 papers. In 1951 David Bohm recast the argument for two spin-½ particles from a molecule of zero total spin, and Bohm and Aharonov returned to it in 1957. That spin version is what John Bell used in 1964 (Physics 1, 195), citing the EPR paper as his reference 1 and showing that any local hidden-variable model obeys an inequality the singlet state violates.",
    "Experiments then turned the question around. The 2022 Nobel Prize in Physics went to John Clauser, Alain Aspect and Anton Zeilinger for entangled-photon experiments establishing the violation of Bell inequalities, and in 2015 Hensen and colleagues at Delft reported a loophole-free test with electron spins 1.3 km apart (S = 2.42 ± 0.20 against a local bound of 2). The local elements of reality EPR inferred are not compatible with these results.",
    "The original position-momentum version came back as experimental physics. Ou, Pereira, Kimble and Peng at Caltech reported in 1992 an EPR demonstration with the optical quadratures of two light beams from a nondegenerate parametric amplifier, with an inferred uncertainty product of 0.70 ± 0.01 against a bound of 1. Reid and co-authors’ 2009 Reviews of Modern Physics colloquium tabulates later results down to about 0.42, and links the EPR criterion to steering as Wiseman and colleagues defined it in 2007.",
    "Today the EPR pair is a component. Teleportation, superdense coding and entanglement-based key distribution such as Ekert’s 1991 protocol all start from a shared maximally entangled pair, and continuous-variable quantum key distribution uses the quadrature version. The Institute’s 2013 history article describes the paper as quickly becoming a centerpiece of the debate over how to interpret quantum mechanics. That debate about completeness is still open in the foundations literature, because Bell’s result rules out local completions, not nonlocal ones of the kind Bohm proposed in 1952.",
  ],
  keyNumbers: [
    { label: "Received by Physical Review", value: "25 March 1935 (APS journal page)" },
    { label: "Published", value: "15 May 1935, Physical Review 47, pages 777–780" },
    { label: "Length", value: "4 pages, 18 numbered equations, no reference list (full text opened)" },
    { label: "Key commutator in the paper", value: "PQ − QP = h/2πi for particle 2’s momentum and position" },
    { label: "Bohr’s reply", value: "Received 13 July 1935, published 15 October 1935, Physical Review 48, 696 (APS page)" },
    { label: "Bell’s theorem", value: "Physics 1, 195 (received 4 November 1964), 29 years after EPR" },
    { label: "First continuous-variable EPR test", value: "Inferred uncertainty product 0.70 ± 0.01 against a bound of 1 (Ou et al., 1992)" },
    { label: "Loophole-free Bell test", value: "S = 2.42 ± 0.20 over 245 trials, 1.3 km apart (Hensen et al., 2015)" },
    { label: "Gaussian illustration", value: "Inferred spread product 0.0399 ħ versus the bound ħ/2 = 0.5 ħ, a factor of 12.5 below (computed for this page)" },
  ],
  howToRead: [
    "Read the abstract and then jump to section 2, which begins with two systems that interact from time 0 to time T. Equations (7) and (8) are the general point (one joint state, two different expansions); equations (9) to (18) are the concrete example. Section 1 is short and mainly sets up the criterion of reality and the plane-wave example; its closing lines state the either-or that section 2 is built to resolve.",
    "Notation is 1930s style. The paper writes h, not ħ, so the momentum operator is (h/2πi)∂/∂x and the commutator is h/2πi. Wavefunctions are functions of coordinates x₁ and x₂, not kets. The phrase “reduction of the wave packet” is what we now call the collapse or update after measurement. There are no figures.",
    "Then read Bohr’s reply; as Fine’s entry explains, its central move is to question the phrase “without in any way disturbing”. After that, Bell’s 1964 paper reads naturally as a response to both, and the Reid et al. colloquium is the best single bridge from the 1935 argument to modern experiments.",
  ],
  faq: [
    {
      q: "What exactly is the EPR paradox?",
      a: "It is an argument rather than a contradiction. Two particles share a state where measuring position on one fixes the other’s position, and measuring momentum fixes the other’s momentum. If the far particle is undisturbed, EPR argued, it must have both values, which quantum mechanics does not allow, so the theory must be incomplete. The paradox is that both premises seem reasonable yet the conclusion clashes with the uncertainty principle.",
    },
    {
      q: "Did Einstein, Podolsky and Rosen say quantum mechanics is wrong?",
      a: "No. They accepted its predictions and argued only that the wavefunction is not a complete description of reality. The final sentence of the paper says they believe a complete theory is possible.",
    },
    {
      q: "Who actually wrote the paper?",
      a: "Boris Podolsky wrote the text after discussions among the three authors, according to Fine’s Stanford Encyclopedia entry. Einstein wrote to Schrödinger on 19 June 1935 that he was not satisfied with how the main point came out.",
    },
    {
      q: "Did the EPR paper use spin or photons?",
      a: "Neither. It used positions and momenta of two particles. The spin version comes from David Bohm’s 1951 textbook, and photon polarisation tests came later. The original continuous-variable version was demonstrated with light beams by Ou, Pereira, Kimble and Peng in 1992.",
    },
    {
      q: "Does EPR allow faster-than-light signalling?",
      a: "No, and the paper does not claim it does. Measuring particle 1 changes what one can predict about particle 2, but the outcomes at particle 2 alone look the same whichever measurement was chosen at particle 1. The correlations only show up when the two records are compared over an ordinary channel.",
    },
    {
      q: "How did Bohr answer?",
      a: "In Physical Review 48, 696 (October 1935), Bohr said the criterion of reality contains an essential ambiguity: measuring particle 1 does not push particle 2 mechanically, but it does change the conditions that define which predictions about particle 2 are meaningful. He used his idea of complementarity to argue the quantum description is complete within its domain.",
    },
    {
      q: "Was Einstein proved wrong?",
      a: "The specific picture of local pre-existing values that EPR relied on is ruled out by Bell’s theorem and the loophole-free experiments of 2015, under the usual assumptions such as free choice of settings. Whether quantum mechanics is complete is still argued; nonlocal hidden-variable theories such as Bohm’s are not excluded by these tests.",
    },
    {
      q: "Why does a 1935 philosophy paper matter for quantum computing?",
      a: "Its two-particle state is the first written example of entanglement, which quantum computers and networks use as a resource. Teleportation, entanglement-based key distribution and the quadrature-entangled light used in continuous-variable systems all rely on the correlations the paper described.",
    },
  ],
  relatedAlgorithms: ["e91-protocol", "quantum-teleportation-protocol", "continuous-variable-qkd", "device-independent-qkd"],
  relatedHardware: [],
  relatedTerms: ["epr-paradox", "entanglement", "local-hidden-variables", "bell-inequality", "quantum-steering"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "entanglement", title: "Entanglement" },
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
  ],
  relatedPapers: ["bell-epr-paradox-1964", "hensen-loophole-free-bell-test-2015", "ekert-quantum-cryptography-bell-1991", "bennett-quantum-teleportation-1993", "clauser-horne-shimony-holt-1969"],
};
