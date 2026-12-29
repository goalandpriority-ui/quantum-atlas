import type { ResearchLong } from "../researchTypes";

export const bellEprParadox1964Long: ResearchLong = {
  background: [
    "In 1935 Einstein, Podolsky and Rosen (EPR) argued that quantum mechanics gives an incomplete description of reality. Their reasoning used a pair of particles whose results are perfectly correlated: if measuring one particle lets you predict the other’s result with certainty, and nothing done here can disturb the particle over there, then the distant result must have been fixed all along. Quantum mechanics does not contain such fixed values, so EPR concluded that something was missing. The obvious repair was to add “hidden variables”, extra parameters that the wave function leaves out and that decide each result in advance.",
    "For about three decades the debate stayed mostly verbal. Bohr replied to EPR in 1935, and the version Bell uses, following Bohm and Aharonov, involves two spin-½ particles in the singlet state, where a measurement of spin along any axis on one particle predicts the opposite result along the same axis on the other. Bohm also published, in 1952, a hidden-variable theory that reproduces the predictions of ordinary quantum mechanics. That showed hidden variables were possible in principle, but Bohm’s theory has an explicitly nonlocal feature: what happens to one particle depends on the setting chosen for a distant one.",
    "There were also older “impossibility proofs”, notably by von Neumann in 1932 and by Jauch and Piron in 1963, that claimed to rule out hidden variables altogether. Bell’s own reference list cites both and notes that a separate paper of his (listed as “to be published”) found them wanting. APS News recounts that this other paper, on hidden variables in general, appeared in Reviews of Modern Physics only in 1966, two years after the EPR paper, because of a misfiled manuscript and unreturned mail.",
    "So the open question in 1964 was narrower and sharper than “are hidden variables possible?”. It was: can any hidden-variable theory that respects locality, in which a result depends only on the local setting and on variables carried from the source, reproduce what quantum mechanics predicts for two separated particles? Bell wrote the paper during a leave in the United States. The printed copy gives his address as the University of Wisconsin, Madison, on leave from SLAC and CERN, credits support from the U.S. Atomic Energy Commission, and says the first draft was written at Brandeis University.",
  ],
  whatTheyDid: [
    "Bell first wrote locality as mathematics. A hidden parameter λ (which may be one number, many numbers or functions) is produced at the source with probability density ρ(λ). The result on the first particle is A(a, λ) = ±1, depending only on the first magnet’s direction a and on λ. The result on the second is B(b, λ) = ±1, depending only on b and λ. The average product of the two results, the correlation, is then P(a, b) = ∫ ρ(λ) A(a, λ) B(b, λ) dλ. The quantum prediction for the singlet is P(a, b) = −a·b, which equals −cos θ for two directions at angle θ.",
    "He then spent a section on illustrations that show what the framework can and cannot do. For a single spin-½ particle he built an explicit hidden-variable model, using a random unit vector λ and a result given by the sign of λ dotted with a suitably rotated axis, that reproduces the quantum average ⟨σ·a⟩ = cos θ exactly. For two particles he gave a simple local model, A = sign(a·λ) and B = −sign(b·λ) with λ uniform over all directions, whose correlation is −1 + 2θ/π. This model matches quantum mechanics at 0°, 90° and 180° but follows a straight line in between, not the cosine. He also noted that the Bohm–Aharonov alternative, in which the singlet is replaced by a random mixture of unentangled product states, gives −(1/3) a·b, and that it is easier to tell apart from quantum mechanics than the straight-line model is.",
    "The central step uses perfect anticorrelation. Since quantum mechanics predicts P(a, a) = −1, a local model must have B(a, λ) = −A(a, λ) for almost every λ. Substituting this, Bell wrote the difference P(a, b) − P(a, c) as an integral of A(a, λ)A(b, λ)[A(b, λ)A(c, λ) − 1], took absolute values, and arrived at 1 + P(b, c) ≥ |P(a, b) − P(a, c)|. Every local deterministic model with perfect anticorrelation must obey this for every choice of three directions.",
    "He then went further than “exact reproduction is impossible”. He allowed the local model to differ from the quantum curve by at most ε after averaging the settings over small neighbourhoods (to account for imperfect instruments), with δ measuring how much that averaging changes the quantum value, and derived 4(ε + δ) ≥ |a·c − a·b| + b·c − 1. Section V extends the argument from spin-½ to any pair of systems with larger state spaces, by restricting to a two-dimensional subspace in each.",
  ],
  results: [
    "The headline result is that the quantum singlet correlation cannot be written in the local form at all. Bell’s argument points to a structural reason: for a local model with perfect anticorrelation, 1 + P(b, c) is at most of the order of the angle between b and c when that angle is small, while the left side can stay larger. The quantum curve −cos θ is flat at its minimum, so 1 + P(b, c) = 1 − cos θ shrinks like θ²/2, much faster than the left side. A worked version of this small-angle argument, with numbers computed for this page, is in the deep profile below.",
    "For approximate models, Bell’s own numerical example takes a·c = 0 and a·b = b·c = 1/√2 (directions 45° apart in a plane). The right side of his bound becomes √2 − 1, so ε + δ ≥ (√2 − 1)/4 ≈ 0.104. With δ small, a local model therefore misses the quantum correlation by about 0.1 somewhere, however it is built. For this page we checked that choosing directions 60° apart instead gives a right side of 0.5 and the bound ε + δ ≥ 0.125.",
    "The concluding section states the physical meaning. If a theory adds parameters to fix individual results and still reproduces the quantum statistics, then the setting of one measuring device must influence the reading of the other, however far apart they are, and that influence must act instantly, so the theory cannot be Lorentz invariant. Bell also pointed out the escape route that experiments would have to close: the quantum predictions might hold only when the settings are fixed early enough for the two sides to exchange signals at light speed or slower. He named experiments in which the settings are changed while the particles are in flight, of the kind Bohm and Aharonov had discussed, as the decisive test.",
    "The paper contains no experimental data. Its results are a theorem, a set of example models and a proposal. The inequality in its 1964 form also assumes exactly perfect anticorrelation, which matters for the limitations below.",
  ],
  limitations: [
    "The 1964 inequality relies on P(a, a) = −1 holding exactly, so that the second particle’s result is the mirror image of the first. Real sources never prepare a perfect singlet and real detectors miss particles, so measured correlations along equal axes fall short of −1. The Stanford Encyclopedia entry by Shimony notes that, because of this premise, Bell’s 1964 derivation effectively assumes outcome determinism. The CHSH inequality of 1969 and Bell’s own 1971 proof replaced it with forms that do not need perfect correlation and that allow results to be random given λ, and those are the forms experiments use.",
    "The derivation also assumes, without spelling it out as a separate premise, that the distribution ρ(λ) does not depend on which settings are later chosen. Later work names this measurement independence (or “no conspiracy” or “free choice”). The Stanford entry notes that the 2015 experiments used random number generators to address it, but that this cannot rule out superdeterministic theories in which settings and hidden variables are correlated from the start.",
    "The theorem rules out local hidden variables, not hidden variables in general. Bohm’s 1952 theory reproduces the quantum predictions and is nonlocal, as Bell himself points out. Reading the paper as “hidden variables are impossible” is a misreading.",
    "The paper did not test anything, and the version of the inequality it gives was never the one tested directly. It also gives no estimate of how efficient detectors would need to be, or how far apart the stations must be; those questions were worked out by Clauser, Horne, Shimony, Holt and later authors. Finally, the ε and δ bound shows only that a gap of about 0.1 exists for Bell’s chosen directions. It does not say how close the best local model can come in general.",
  ],
  legacy: [
    "Reception was slow. APS News reports that the paper gathered fewer than a dozen citations in its first six years, and that it appeared in a new journal, Physics Physique Fizika, that closed four years later. Physics World adds that the journal ran from 1964 to 1968, paid authors 10 cents a word, and is now archived and free to read through the American Physical Society.",
    "The first major step after the paper was the CHSH inequality of 1969, which turned the idea into a test that real photon experiments could perform. Freedman and Clauser ran it in 1972; the Stanford entry reports a result 6.5 standard deviations beyond the CHSH limit after about 200 hours of running. In 1982 Aspect and colleagues switched the analyzer settings during the photons’ flight, the type of experiment Bell had asked for, and the Stanford entry gives switching times of 6.7 ns and 13.37 ns against 43 ns for a signal to travel between the switches.",
    "In 2015 three groups reported tests that closed the main loopholes together: Hensen and colleagues with electron spins 1.3 km apart, and Giustina and colleagues and Shalm and colleagues with photons. Storz and colleagues added a loophole-free test with superconducting qubits in 2023. The 2022 Nobel Prize in Physics went to Aspect, Clauser and Zeilinger; the Nobel press release cites their experiments with entangled photons, their role in establishing the violation of Bell inequalities and their pioneering work in quantum information science.",
    "In quantum computing and communication, the paper’s idea became a tool. Ekert’s 1991 key-distribution protocol uses a Bell test to detect an eavesdropper, and device-independent key distribution and certified randomness rest on the fact, first proved here, that certain correlations cannot be produced by any local model. The Stanford entry, revised in 2024, follows this thread from the 1964 paper to the 2015 experiments and to the debates about free choice that remain open.",
  ],
  keyNumbers: [
    { label: "Length of the paper", value: "6 pages (pp. 195–200), six sections (printed copy)" },
    { label: "Date recorded on the paper", value: "Received 4 November 1964 (printed copy)" },
    { label: "Quantum singlet correlation", value: "P(a, b) = −a·b = −cos θ (the paper)" },
    { label: "Bell’s straight-line local model", value: "P = −1 + 2θ/π (the paper); misses −cos θ by up to 0.2105 at θ ≈ 39.5° (computed for this page)" },
    { label: "Product-state mixture (Bohm–Aharonov)", value: "P = −(1/3) a·b (the paper)" },
    { label: "Minimum error of an approximate local model", value: "ε + δ ≥ (√2 − 1)/4 ≈ 0.104 for Bell’s example directions (the paper); 0.125 with directions 60° apart (computed for this page)" },
    { label: "Early citations", value: "Fewer than a dozen in the first six years (APS News)" },
    { label: "First loophole-free test", value: "S = 2.42 ± 0.20 from 245 trials, spins 1.3 km apart (Hensen et al., 2015)" },
    { label: "Nobel Prize in Physics", value: "2022, to Aspect, Clauser and Zeilinger, 10 million Swedish kronor shared equally (Nobel press release)" },
  ],
  howToRead: [
    "The paper is short and can be read in an hour. Read Section II first: it defines A(a, λ), B(b, λ) and the correlation integral, and everything else depends on those three lines. Then read Section IV, where the inequality is derived in a few steps; check each step yourself with pencil and paper, because the trick is a single substitution, B(b, λ) = −A(b, λ), followed by the fact that A² = 1.",
    "Section III is easy to skip but worth reading second. It shows that a hidden-variable model of one particle is straightforward, which makes clear that the problem is specifically about correlations between two separated particles. The notation is ordinary vector notation: a·b is the dot product of unit vectors, σ is the vector of Pauli matrices, and λ can stand for any collection of variables. There are no figures.",
    "Read the last paragraph of Section VI last. It contains Bell’s remark that settings must be changed during the particles’ flight, which explains why Aspect’s 1982 experiment mattered. The paper is free from the American Physical Society. For a version that experiments can actually test, read the CHSH paper of 1969 next, and the site’s Bell’s Theorem lesson for the full derivation with practice questions.",
  ],
  faq: [
    {
      q: "What did Bell actually prove in 1964?",
      a: "That no theory in which each measurement result is fixed by the local setting and by variables carried from the source can reproduce the quantum correlation −a·b for a spin singlet. He did it by deriving the inequality 1 + P(b, c) ≥ |P(a, b) − P(a, c)|, which every such model satisfies and the quantum prediction breaks.",
    },
    {
      q: "Did Bell prove that hidden variables are impossible?",
      a: "No. Bohm’s 1952 hidden-variable theory reproduces quantum mechanics, and Bell cites it. What Bell proved is that any hidden-variable theory that reproduces the quantum statistics must be nonlocal: a distant setting has to affect a local result.",
    },
    {
      q: "Is Bell’s inequality the same as the CHSH inequality?",
      a: "No. Bell’s 1964 inequality uses three directions and needs perfect anticorrelation along equal axes. The CHSH inequality of 1969 uses two settings on each side, gives the bound |S| ≤ 2 and does not need perfect correlation, which is why experiments test CHSH or later forms rather than the 1964 one.",
    },
    {
      q: "Does a Bell violation allow faster-than-light messages?",
      a: "No. Each side on its own sees +1 and −1 with probability one half whatever the other side chooses, so no information is sent. The violation shows up only when the two lists of results are brought together and compared, which needs ordinary communication.",
    },
    {
      q: "Why was the paper ignored at first?",
      a: "APS News points to two reasons: it appeared in a new journal, Physics Physique Fizika, that closed four years later, and work on quantum foundations was widely seen at the time as philosophy rather than physics. It gathered fewer than a dozen citations in its first six years.",
    },
    {
      q: "Where can I read the original paper?",
      a: "The American Physical Society archives the journal and makes it free to read; the DOI is 10.1103/PhysicsPhysiqueFizika.1.195. The paper is six pages long.",
    },
    {
      q: "Why does a 1964 foundations paper matter for quantum computing?",
      a: "A Bell violation is the standard evidence that a device holds real entanglement and not just classical correlation. Ekert’s 1991 key-distribution protocol, device-independent key distribution and certified randomness all use the fact, proved first in this paper, that some correlations have no local explanation. The site’s project lesson runs such a test on real cloud hardware.",
    },
    {
      q: "Who won the Nobel Prize for Bell tests?",
      a: "Alain Aspect, John Clauser and Anton Zeilinger shared the 2022 Nobel Prize in Physics for experiments with entangled photons that established the violation of Bell inequalities. Bell himself was not among the laureates.",
    },
  ],
  relatedAlgorithms: ["e91-protocol", "device-independent-qkd", "certified-randomness"],
  relatedHardware: [],
  relatedTerms: ["bell-inequality", "local-hidden-variables", "epr-paradox", "entanglement", "quantum-nonlocality"],
  relatedIndustries: ["cybersecurity"],
  lessonLinks: [
    { slug: "bells-theorem", title: "Bell’s Theorem" },
    { slug: "bell-states-and-the-chsh-test", title: "Bell States and the CHSH Test" },
    { slug: "project-bell-test-on-real-hardware", title: "Project: A Bell Test on Real Hardware" },
    { slug: "entanglement", title: "Entanglement" },
  ],
  relatedPapers: [
    "einstein-podolsky-rosen-1935",
    "clauser-horne-shimony-holt-1969",
    "aspect-bell-time-varying-analyzers-1982",
    "hensen-loophole-free-bell-test-2015",
    "ekert-quantum-cryptography-bell-1991",
  ],
};
