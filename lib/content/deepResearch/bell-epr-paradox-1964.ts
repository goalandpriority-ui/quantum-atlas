import type { DeepProfile } from "../deepTypes";

export const bellEprParadox1964Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The theorem in one sentence, and the four premises behind it",
      body: [
        "Stated plainly, Bell’s 1964 theorem says: if the result at each wing of a two-particle experiment is fixed by that wing’s own setting together with variables shared at the source, and if the two results are perfectly opposite whenever the settings are equal, then the correlations along any three directions satisfy 1 + P(b, c) ≥ |P(a, b) − P(a, c)|; the singlet state of quantum mechanics predicts correlations that do not.",
        "It helps to separate what the paper assumes, because later arguments about “what Bell ruled out” are really arguments about which premise to give up. Reading the paper closely, there are four.",
      ],
      bullets: [
        "Local outcome functions. The first result is A(a, λ) = ±1 and the second is B(b, λ) = ±1. A does not depend on b and B does not depend on a. This is where locality enters.",
        "One fixed distribution of hidden variables. The density ρ(λ) is the same whatever settings are chosen. The paper uses this without naming it; later authors call it measurement independence.",
        "Perfect anticorrelation. P(a, a) = −1 exactly, which forces B(a, λ) = −A(a, λ) for almost every λ. In the 1964 paper this is what makes the results deterministic functions of λ rather than random.",
        "The quantum target. For the singlet, quantum mechanics predicts P(a, b) = −a·b, which is −cos θ for unit vectors at angle θ.",
      ],
      after: [
        "The first three premises together define what the paper means by a local hidden-variable theory. The fourth is what quantum mechanics says. The theorem is that the first three are incompatible with the fourth. Nothing in the argument depends on what λ physically is, how many numbers it contains, or whether it evolves in time, which is why the result is so general. The Bell’s Theorem lesson on this site derives the inequality line by line; this page uses different numbers to show why it works and how far a local model has to fall short.",
      ],
    },
    {
      heading: "Why the flat bottom of −cos θ is the whole problem: a small-angle worked example",
      body: [
        "Bell remarks that his straight-line model is “not stationary” at its minimum, while the quantum curve is, and he says this is typical of every local model. That remark contains the core idea, and it can be seen with one family of directions. Put b and c in a plane, a small angle φ apart, and put a in the same plane at 90° to the line that bisects b and c. Then a is at 90° − φ/2 from b and at 90° + φ/2 from c.",
        "Trace it at φ = 10°, an illustration chosen for this page. The angles are a–b = 85°, a–c = 95° and b–c = 10°.",
      ],
      bullets: [
        "Quantum correlations: P(a, b) = −cos 85° = −0.0872, P(a, c) = −cos 95° = +0.0872, P(b, c) = −cos 10° = −0.9848.",
        "Left side: |P(a, b) − P(a, c)| = |−0.0872 − 0.0872| = 0.1743. In general this is 2 sin(φ/2), which for small φ is about φ in radians (0.1745 for 10°).",
        "Right side: 1 + P(b, c) = 1 − 0.9848 = 0.0152. In general this is 1 − cos φ = 2 sin²(φ/2), which for small φ is about φ²/2 (0.0152 for 10°).",
        "Comparison: the inequality would need 0.0152 ≥ 0.1743. It fails, and the left side is 11.47 times the right side.",
      ],
      table: {
        caption: "Quantum predictions in the configuration above (a at 90° to the bisector of b and c). The left side shrinks like φ, the right side like φ²/2, so their ratio 1/sin(φ/2) grows without limit as φ → 0. Computed for this page in NumPy.",
        headers: ["Angle φ between b and c", "Left |P(a,b) − P(a,c)|", "Right 1 + P(b,c)", "Left ÷ right", "Left − right"],
        rows: [
          ["1°", "0.0175", "0.0002", "114.59", "0.0173"],
          ["2°", "0.0349", "0.0006", "57.30", "0.0343"],
          ["5°", "0.0872", "0.0038", "22.93", "0.0834"],
          ["10°", "0.1743", "0.0152", "11.47", "0.1591"],
          ["20°", "0.3473", "0.0603", "5.76", "0.2870"],
          ["30°", "0.5176", "0.1340", "3.86", "0.3837"],
          ["60°", "1.0000", "0.5000", "2.00", "0.5000"],
          ["90°", "1.4142", "1.0000", "1.41", "0.4142"],
          ["120°", "1.7321", "1.5000", "1.15", "0.2321"],
        ],
      },
      after: [
        "Read the table from the top. When b and c are close, a local model with perfect anticorrelation must make 1 + P(b, c) at least as large as the left side, so its correlation curve has to rise away from −1 at least linearly in the angle, like a V. The quantum curve rises only quadratically, like a U. However a local model is built, it cannot have the U shape near the bottom, and that alone is enough to rule out exact agreement. This is the content of Bell’s remark about stationarity.",
        "In this family of directions the inequality fails for every φ between 0° and 180°, because 2 sin(φ/2) exceeds 2 sin²(φ/2) whenever sin(φ/2) < 1. The largest gap, 0.5, occurs at φ = 60°, where a–b = 60°, b–c = 60° and a–c = 120°. That is the same configuration as the largest violation in the Bell’s Theorem lesson, reached here from a different direction: the lesson scans equal steps, while this table starts from the small-angle end.",
      ],
    },
    {
      heading: "Three correlation curves from the paper, tested on the same directions",
      body: [
        "The paper contains three different correlation functions for two spin-½ particles, and it is instructive to put all three through the inequality. The quantum one is −cos θ. Bell’s local model takes λ to be a unit vector spread evenly over all directions, with A = sign(a·λ) and B = −sign(b·λ); its correlation is −1 + 2θ/π, a straight line. The Bohm–Aharonov alternative replaces the entangled singlet by a random mixture of unentangled pairs pointing in opposite directions, which the paper gives as −(1/3) a·b.",
        "For this page we checked the two model curves by simulation as well as by formula: 400,000 random unit vectors λ (seed 1964) give the straight-line values to within about 0.002, and averaging the product-state correlation over the same vectors gives one third of the quantum value to within about 0.0003.",
      ],
      table: {
        caption: "The three correlation functions in Bell’s paper. Formula values; the sign-model and mixture columns were also reproduced by a 400,000-sample simulation for this page in NumPy.",
        headers: ["Angle θ", "Quantum −cos θ", "Bell’s sign model −1 + 2θ/π", "Product mixture −(1/3) cos θ", "Sign model minus quantum"],
        rows: [
          ["0°", "−1.0000", "−1.0000", "−0.3333", "0.0000"],
          ["30°", "−0.8660", "−0.6667", "−0.2887", "+0.1993"],
          ["45°", "−0.7071", "−0.5000", "−0.2357", "+0.2071"],
          ["60°", "−0.5000", "−0.3333", "−0.1667", "+0.1667"],
          ["90°", "0.0000", "0.0000", "0.0000", "0.0000"],
          ["120°", "+0.5000", "+0.3333", "+0.1667", "−0.1667"],
          ["180°", "+1.0000", "+1.0000", "+0.3333", "0.0000"],
        ],
      },
      after: [
        "Now run the φ = 10° directions from the previous section through each model. Bell’s sign model gives P(a, b) = −1 + 2(85°)/180° = −0.0556 and P(a, c) = +0.0556, so the left side is 0.1111. Its P(b, c) is −1 + 20/180 = −0.8889, so the right side is also 0.1111. The inequality holds with equality. That is not a coincidence: for this model the left side is 2|θ(a,b) − θ(a,c)|/π and the right side is 2θ(b,c)/π, so the inequality is just the triangle inequality for angles between directions, and it is tight whenever the three directions lie in one plane and a does not lie between b and c.",
        "The product mixture gives P(a, b) = −0.0291 and P(a, c) = +0.0291, a left side of 0.0581, against a right side of 1 − 0.9848/3 = 0.6717. It satisfies the inequality by a wide margin, and always will, because its right side never drops below 2/3 while its left side never exceeds 2/3. This is why Bell says the mixture is easier to distinguish from quantum mechanics than the straight-line model: the mixture gives only one third of the perfect anticorrelation at equal angles, which no experiment with a good singlet source would see.",
        "The sign model is the more interesting failure. It matches quantum mechanics exactly at 0°, 90° and 180°, including the perfect anticorrelation EPR relied on, and differs most, by 0.2105, near θ = 39.5° (where sin θ = 2/π). EPR’s argument used only the 0° case, so a model like this would have satisfied EPR completely. Bell’s contribution was to look at the angles in between.",
      ],
    },
    {
      heading: "A check with directions that do not lie in one plane",
      body: [
        "Every example so far keeps a, b and c in one plane. The theorem does not need that, and the quantum value −a·b can be confirmed directly from the singlet state rather than taken from a formula. The short program below builds the singlet (|01⟩ − |10⟩)/√2, forms the operators σ·a ⊗ σ·b from Pauli matrices, and evaluates the correlation for three directions chosen for this page: b along the z-axis, c tilted 20° from z towards x, and a tilted 80° from z with azimuth 150°, so that a has a component out of the plane of b and c.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: P(a,b)=-0.1736 P(a,c)=+0.1285 P(b,c)=-0.9397, then left=0.3022 right=0.0603 holds=False.",
        lines: [
          "import numpy as np",
          "X = np.array([[0, 1], [1, 0]]); Y = np.array([[0, -1j], [1j, 0]]); Z = np.diag([1, -1])",
          "psi = np.array([0, 1, -1, 0]) / np.sqrt(2)          # singlet (|01> - |10>)/sqrt2",
          "def unit(polar, azim):",
          "    p, f = np.deg2rad([polar, azim])",
          "    return np.array([np.sin(p)*np.cos(f), np.sin(p)*np.sin(f), np.cos(p)])",
          "def P(a, b):                                          # <psi| sigma.a (x) sigma.b |psi>",
          "    sa = a[0]*X + a[1]*Y + a[2]*Z; sb = b[0]*X + b[1]*Y + b[2]*Z",
          "    return np.real(psi.conj() @ np.kron(sa, sb) @ psi)",
          "a, b, c = unit(80, 150), unit(0, 0), unit(20, 0)",
          "left, right = abs(P(a, b) - P(a, c)), 1 + P(b, c)",
          "print(f'P(a,b)={P(a,b):+.4f} P(a,c)={P(a,c):+.4f} P(b,c)={P(b,c):+.4f}')",
          "print(f'left={left:.4f} right={right:.4f} holds={right >= left}')",
        ],
      },
      after: [
        "Step by step: the angles are a–b = 80°, a–c = 97.38° and b–c = 20°. The program gives P(a, b) = −0.1736 (which is −cos 80°), P(a, c) = +0.1285 (which is −cos 97.38°) and P(b, c) = −0.9397 (−cos 20°). The left side is 0.1736 + 0.1285 = 0.3022 and the right side is 1 − 0.9397 = 0.0603, so the inequality fails by a factor of about five. If a is rotated back into the plane (azimuth 180° instead of 150°), the a–c angle becomes 100° and the left side rises to 0.3473, the 20° row of the earlier table. Leaving the plane weakens the violation here but does not remove it.",
        "The same matrices also show why no message is sent. Tracing out the second particle leaves the first in the state I/2, so each side on its own sees +1 and −1 with probability 0.5 for every setting, whatever the other side does. The correlations exist only in the joint record.",
      ],
    },
    {
      heading: "How far a local model must miss: Bell’s ε and δ bound with other angles",
      body: [
        "Section IV of the paper does more than show that exact agreement is impossible. Bell lets a local model differ from the quantum curve by at most ε, after the settings are averaged over small neighbourhoods to allow for imperfect instruments, with δ measuring how much that averaging moves the quantum value itself. His result is 4(ε + δ) ≥ |a·c − a·b| + b·c − 1. Any choice of directions that makes the right side positive gives a lower limit on how badly every local model must do somewhere.",
        "Bell’s own example uses directions 45° apart. For this page we evaluated the same expression for other equal steps, and also a sharper bound that holds for a model that keeps exact perfect anticorrelation, as Bell’s sign model does. For such a model the inequality applies to its own correlations; if each of them is within ε of the quantum value, then in the 60° configuration the left side is at least 1 − 2ε and the right side at most 0.5 + ε, which forces ε ≥ 1/6. A search over coplanar directions for this page found no configuration that pushes this bound higher.",
      ],
      table: {
        caption: "Lower limits on the error of a local model. The first row is the paper’s example; the others are computed for this page in NumPy. The last row is the actual largest error of Bell’s straight-line model, for comparison.",
        headers: ["Directions (angles a–b, b–c, a–c)", "Right side |a·c − a·b| + b·c − 1", "Implied limit", "Source"],
        rows: [
          ["45°, 45°, 90° (a·c = 0, a·b = b·c = 1/√2)", "0.4142 (√2 − 1)", "ε + δ ≥ 0.1036", "The paper"],
          ["30°, 30°, 60°", "0.2321", "ε + δ ≥ 0.0580", "Computed for this page"],
          ["60°, 60°, 120°", "0.5000", "ε + δ ≥ 0.1250", "Computed for this page"],
          ["90°, 90°, 180°", "0.0000", "no limit", "Computed for this page"],
          ["60°, 60°, 120°, model with exact anticorrelation", "1 − 2ε ≤ 0.5 + ε", "ε ≥ 0.1667", "Computed for this page"],
          ["Bell’s sign model, worst angle 39.54°", "not applicable", "actual error 0.2105", "Computed for this page"],
        ],
      },
      after: [
        "Two cautions in reading this table. First, these are lower limits obtained from particular choices of directions; they do not say that a local model reaching 0.104 or 0.167 exists. Finding the best local approximation to the singlet curve is a separate question that the paper does not address, and this page makes no claim about it. Second, Bell’s factor of 4 comes from handling the averaging and δ in full generality; the sharper 1/6 applies only to models with exactly perfect anticorrelation and no averaging.",
        "The practical meaning is still clear: an error of about one tenth in a correlation is large compared with what experiments can resolve, so the gap between local models and quantum mechanics is not a subtle effect hidden in the last decimal place.",
      ],
    },
    {
      heading: "Bell’s timing loophole and the experiments that answered it",
      body: [
        "The last paragraph of the paper anticipates the main objection to any early test. If the instrument settings are fixed well before the particles arrive, the two stations have time to exchange signals at light speed or slower, and a local theory could in principle use those signals to produce quantum-looking correlations. Bell wrote that experiments in which the settings are changed while the particles are in flight would therefore be crucial. Much of the experimental history that followed is the story of closing that gap, together with the detection gap created by missed particles.",
        "The table lists the tests discussed on this page, with each figure as the cited source reports it. The light-travel times in the text below are simple divisions computed for this page.",
      ],
      table: {
        caption: "Selected Bell tests after the 1964 paper, with figures as reported by the source in the last column. A p-value is the reported probability of results at least this extreme under local realism.",
        headers: ["Year", "Experiment", "System", "Reported figure", "Source"],
        rows: [
          ["1972", "Freedman and Clauser", "Photon pairs", "6.5 standard deviations beyond the CHSH limit, about 200 hours of running", "Stanford Encyclopedia entry (Shimony)"],
          ["1982", "Aspect, Grangier and Roger", "Photons, two-channel polarizers", "About 40 standard deviations from the limit", "Stanford Encyclopedia entry (Shimony)"],
          ["1982", "Aspect, Dalibard and Roger", "Photons, switched analyzers", "Switching in 6.7 ns and 13.37 ns against a 43 ns signal time between switches", "Stanford Encyclopedia entry (Shimony)"],
          ["2015", "Hensen and colleagues", "Electron spins 1.3 km apart", "S = 2.42 ± 0.20 from 245 trials, p = 0.039", "arXiv 1508.05949"],
          ["2015", "Giustina and colleagues", "Photons, superconducting detectors", "p ≤ 3.74 × 10⁻³¹, an 11.5 standard deviation effect", "arXiv 1511.03190"],
          ["2015", "Shalm and colleagues", "Photons, high-efficiency detectors", "p as small as 5.9 × 10⁻⁹; 2.3 × 10⁻⁷ after allowing for predictable setting choices", "arXiv 1511.03189"],
          ["2023", "Storz and colleagues", "Superconducting qubits 30 m apart", "S = 2.0747 ± 0.0033 from more than 1 million trials, p below 10⁻¹⁰⁸", "Nature 617, 265 (PMC full text)"],
        ],
      },
      after: [
        "A few divisions put the timing in perspective. Light covers about 12.9 m in 43 ns, so the 1982 switches had to act within a time comparable to that distance. Across 1.3 km light takes about 4.34 μs, which gave the Hensen group microseconds rather than nanoseconds for choosing and recording each setting. Across 30 m light takes about 100.1 ns, and the superconducting test’s full text reports a time budget of 109.489 ns and a trial duration of 107.40 ns, so each trial had to finish in roughly the time light needs to cross the set-up. The Stanford entry also records two weaknesses of the 1982 switching experiment that the 2015 tests addressed: the switching was quasi-periodic rather than random, and the coincidence electronics could in principle have linked the two sides.",
        "Note what the 2015 numbers do and do not mean. The Delft result has few trials and a modest p-value of 0.039 because entangling distant spins was slow; the Stanford entry describes it as about two standard deviations. The photon tests have many more events and much smaller p-values. All three report violations; none claims more than ruling out local realism under its stated assumptions.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "Because the result is famous and the paper is rarely read, several claims get attached to it that it does not make. Each of the points below can be checked against the six pages of the original.",
      ],
      bullets: [
        "“Bell proved hidden variables are impossible.” He proved local hidden variables cannot reproduce quantum statistics. He cites Bohm’s 1952 theory, which is a working hidden-variable theory, and notes that it is nonlocal.",
        "“Bell proved quantum mechanics is nonlocal.” The paper proves a conditional: a hidden-variable completion that reproduces quantum statistics must be nonlocal. Whether quantum mechanics itself is nonlocal depends on further interpretive choices, which is still debated, as the Stanford entry discusses.",
        "“Bell’s theorem refutes realism.” The Stanford entry calls the common phrase “local realism” misleading when realism is taken to mean that the world exists independently of observers; what the 1964 argument uses is outcome determinism, which it derives from perfect anticorrelation, together with locality.",
        "“Bell’s inequality is |S| ≤ 2.” That is the CHSH inequality of 1969. The 1964 inequality uses three directions and needs perfect anticorrelation.",
        "“Bell did the experiment.” The paper is purely theoretical. The first test was Freedman and Clauser’s in 1972.",
        "“Entanglement lets you signal faster than light.” As computed above, each side alone sees a 50:50 split for every setting. Bell’s conclusion concerns hidden-variable mechanisms, not usable signals.",
      ],
    },
    {
      heading: "From a neglected six-page paper to a working tool",
      body: [
        "The paper’s publication history is part of why its influence came late. Physics World’s 2026 article by Iulia Georgescu describes the journal, Physics Physique Fizika, as an experiment founded by Bernd Matthias and Philip Anderson with Robert Maxwell’s help, in which the editors judged every submission themselves and paid authors 10 cents a word. It ran from 1964 to 1968. According to the same article, Anderson accepted Bell’s paper partly in the hope that it would count against Bohm’s theory. APS News reports that the paper received fewer than a dozen citations in its first six years.",
        "Three later developments changed how the 1964 assumptions are viewed. The determinism that the paper derives from perfect anticorrelation turned out to be unnecessary: the Stanford entry describes Bell’s 1971 proof of the CHSH inequality, which needs neither perfect correlation nor deterministic outcomes. The unstated premise that ρ(λ) is independent of the settings became an explicit assumption with its own literature. And the inequality family grew from one form to many, with the 2015 and 2023 experiments testing CHSH-type forms.",
        "In quantum information the theorem changed from a statement about the world into a test that a device can pass or fail. Ekert’s 1991 protocol uses a Bell test to check whether shared keys are secure. Device-independent key distribution and certified randomness go further: they treat the hardware as untrusted and rely only on the observed violation. On this site those ideas are covered on the E91, device-independent QKD and certified randomness algorithm pages, and the CHSH lesson computes the quantum maximum 2√2 ≈ 2.828 that bounds how strong such a violation can be.",
      ],
      after: [
        "Open questions remain at the edges rather than at the centre. Experiments cannot exclude theories in which settings and hidden variables are correlated from the start (superdeterminism), and the Stanford entry notes that the 2015 tests addressed free choice with random number generators but cannot rule this out. How to interpret the violation, as nonlocal influence, as a failure of some other premise, or as something else, is still argued. What is not in doubt is the mathematical result of 1964 and its experimental consequence.",
      ],
    },
  ],
  refs: [
    {
      title: "J. S. Bell, “On the Einstein Podolsky Rosen Paradox”, Physics 1, 195–200 (1964), scanned copy",
      url: "https://people.disim.univaq.it/~serva/teaching/Bell.1964.pdf",
      publisher: "University of L’Aquila, teaching copy of the 1964 paper",
      note: "Opened 29 December 2026. Read the full text of this scanned copy (the APS journal page did not open for us): title, author, University of Wisconsin address with leave from SLAC and CERN, U.S. Atomic Energy Commission support, received date 4 November 1964, pages 195–200, the six section headings, the outcome functions and correlation integral, the sign model with correlation −1 + 2θ/π, the inequality 1 + P(b,c) ≥ |P(a,b) − P(a,c)|, the bound 4(ε + δ) ≥ |a·c − a·b| + b·c − 1 with the example giving 0.104, the in-flight switching remark, the Brandeis acknowledgment and the reference list.",
    },
    {
      title: "Bell 1964, “On the Einstein Podolsky Rosen paradox”, HTML transcription",
      url: "https://sengerm.github.io/html-academic-publishing/examples/1964_Bell/Bell_1964_On%20the%20Einstein%20Podolsky%20Rosen%20paradox.html",
      publisher: "html-academic-publishing examples (GitHub Pages)",
      note: "Opened 29 December 2026. Used to read the equations that are blurred in the scan: P(a,b) = ∫ρ(λ)A(a,λ)B(b,λ)dλ, the quantum value −a·b, the product-mixture correlation −(1/3) a·b, the steps to the three-direction inequality, the ε and δ inequalities, and the numerical example a·c = 0, a·b = b·c = 1/√2 giving ε + δ ≥ (√2 − 1)/4.",
    },
    {
      title: "November 1964: John Stewart Bell Quietly Rings in New Era of Quantum Theory",
      url: "https://www.aps.org/apsnews/2022/10/john-stewart-bell-quantum-theory",
      publisher: "APS News (American Physical Society), 2022",
      note: "Opened 29 December 2026. Checked: Bell’s move to CERN in 1960 and 1963 sabbatical in America, the journal closing four years after the paper, the 1966 Reviews of Modern Physics paper delayed by a misfiled manuscript, fewer than a dozen citations in the first six years, and the 2022 Nobel Prize for Bell-test experiments.",
    },
    {
      title: "John Bell and the most obscure journal in physics",
      url: "https://physicsworld.com/a/john-bell-and-the-most-obscure-journal-in-physics/",
      publisher: "Physics World (Iulia Georgescu), 2026",
      note: "Opened 29 December 2026. Checked: the journal ran 1964–1968 over three volumes, was founded by Bernd Matthias and Philip Anderson with Robert Maxwell, editors judged submissions themselves, authors were paid 10 cents a word, APS archives it free online, and Anderson’s reason for accepting Bell’s paper.",
    },
    {
      title: "Bell’s Theorem (Stanford Encyclopedia of Philosophy)",
      url: "https://plato.stanford.edu/entries/bell-theorem/",
      publisher: "Stanford Encyclopedia of Philosophy (Abner Shimony; revised 25 January 2024)",
      note: "Opened 29 December 2026. Used as the current review. Checked: 1964 derivation implies outcome determinism through perfect anticorrelation; Bell’s 1971 stochastic proof of CHSH; Freedman–Clauser 1972 at 6.5 standard deviations after about 200 hours; Aspect–Grangier–Roger 1982 at about 40 standard deviations; Aspect–Dalibard–Roger switching times 6.7 ns and 13.37 ns against 43 ns and the quasi-periodic switching caveat; the 2015 results; measurement independence and superdeterminism; the critique of “local realism”.",
    },
    {
      title: "The Nobel Prize in Physics 2022, press release",
      url: "https://nobelprize.org/prizes/physics/2022/press-release/",
      publisher: "The Royal Swedish Academy of Sciences (nobelprize.org)",
      note: "Opened 29 December 2026. Checked: laureates Alain Aspect, John F. Clauser and Anton Zeilinger with affiliations, announcement on 4 October 2022, the motivation (experiments with entangled photons, establishing the violation of Bell inequalities, pioneering quantum information science), and the prize of 10 million Swedish kronor shared equally.",
    },
    {
      title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km",
      url: "https://arxiv.org/abs/1508.05949",
      publisher: "arXiv (Hensen et al.; Nature, 2015)",
      note: "Opened 29 December 2026. Abstract page only: 19 authors, 1.3 km separation, S = 2.42 ± 0.20 against the local bound of 2, 245 trials, p = 0.039, DOI 10.1038/nature15759.",
    },
    {
      title: "Significant-loophole-free test of Bell’s theorem with entangled photons",
      url: "https://arxiv.org/abs/1511.03190",
      publisher: "arXiv (Giustina et al.; Physical Review Letters 115, 250401, 2015)",
      note: "Opened 29 December 2026. Abstract page only: 22 authors, superconducting detectors, probability under local realism at most 3.74 × 10⁻³¹, an 11.5 standard deviation effect.",
    },
    {
      title: "A strong loophole-free test of local realism",
      url: "https://arxiv.org/abs/1511.03189",
      publisher: "arXiv (Shalm et al.; Physical Review Letters 115, 250402, 2015)",
      note: "Opened 29 December 2026. Abstract page only: 34 authors, p-value as small as 5.9 × 10⁻⁹ with spacelike-separated events, and 2.3 × 10⁻⁷ after accounting for predictable measurement choices.",
    },
    {
      title: "Loophole-free Bell inequality violation with superconducting circuits",
      url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10172133/",
      publisher: "Nature 617, 265–270 (2023), Storz et al., full text on PubMed Central",
      note: "Opened 29 December 2026. Full text page: 24 authors, qubits 30 m apart, S = 2.0747 ± 0.0033, more than 1 million trials, p below 10⁻¹⁰⁸, local bound 2 and quantum maximum 2√2, and a time budget of 109.489 ns with a trial duration of 107.40 ns given in the main text.",
    },
  ],
};
