import type { DeepProfile } from "../deepTypes";

// Numbers checked with /home/claude/tools/work/clauser-horne-shimony-holt-1969/check.py on 29 December 2026.
export const clauserHorneShimonyHolt1969Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim, with every assumption written out",
      body: [
        "Stated plainly, the paper proves this: take any theory in which each pair of particles carries some shared data λ, each measurement result is a fixed function of λ and of the local setting only, and the way λ is distributed does not depend on which settings are chosen. Then four correlations measured on such pairs can never combine to more than 2. Quantum mechanics predicts that suitably chosen polarization measurements on photon pairs from an atomic cascade combine to 2√2 ≈ 2.83. So at least one of the assumptions must fail if quantum mechanics is right.",
        "The paper then adds a second, separate claim: with one more assumption about how detectors behave, the inequality can be checked from counting rates that a 1969 optics laboratory could measure, and the existing Kocher–Commins apparatus would do the job after specific upgrades. The first claim is a theorem. The second is an engineering judgement that rests on an extra hypothesis, and it is the part later experiments spent decades removing.",
      ],
      bullets: [
        "Determinism of the model: A(a, λ) and B(b, λ) each equal +1 or −1. (Random local responses give the same bound: the four-term combination is linear in each side’s response, so its largest value over a mixture is reached at a deterministic choice.)",
        "Locality: A does not depend on the far setting b, and B does not depend on a.",
        "Setting independence: p(λ) is the same whatever settings are chosen.",
        "For the experimental form only: given that both photons pass their polarizers, the probability that both are detected does not depend on the polarizer angles.",
        "For the experimental form only: removing a polarizer counts as a setting in which every photon passes.",
      ],
    },
    {
      heading: "Why dropping perfect correlation produces a four-term inequality",
      body: [
        "Bell’s 1964 argument used three settings a, b, c and the fact that the singlet gives P(b,b) = −1 exactly. That exactness let him replace B(b, λ) by −A(b, λ) everywhere and reach 1 + P(b,c) ≥ |P(a,b) − P(a,c)|. A real source never gives an exact −1 or +1, so the substitution is not available. Clauser, Horne, Shimony and Holt instead introduced a fourth setting b′ on the first side and assumed only that P(b′,b) = 1 − δ for some δ between 0 and 2.",
        "The derivation then runs in three moves. First, P(a,b) − P(a,c) is the average of A(a)·[B(b) − B(c)], and since A(a) is ±1 its size is at most the average of |B(b) − B(c)|. For ±1 values, |B(b) − B(c)| = 1 − B(b)B(c), so |P(a,b) − P(a,c)| ≤ 1 − ⟨B(b)B(c)⟩. That last average is not measurable, because it needs two settings on the same particle. Second, split the values of λ into the set where A(b′) = B(b) and the set where they differ; P(b′,b) = 1 − δ says the second set has total weight δ/2. Third, replace B(b) by A(b′): on the first set B(b)B(c) = A(b′)B(c), on the second it equals −A(b′)B(c), so ⟨B(b)B(c)⟩ ≥ P(b′,c) − 2 × δ/2 = P(b′,c) − δ. Putting the pieces together, |P(a,b) − P(a,c)| ≤ 1 + δ − P(b′,c) = 2 − P(b′,b) − P(b′,c), which is the CHSH inequality.",
        "Nothing in the final line mentions δ any more: the bound holds for every degree of imperfection. That is the step that made the inequality usable. It also explains why the modern form has four settings, two per side: b′ was introduced to stand in for the missing perfect correlation, and once it is in the inequality it behaves like any other setting.",
      ],
    },
    {
      heading: "From ±1 outcomes to coincidence rates",
      body: [
        "A polarizer in front of a photomultiplier gives a click or no click, and most of the no-clicks have nothing to do with polarization: in Freedman and Clauser’s 1972 apparatus the scanned paper gives a counter efficiency on one side of about 1.7 × 10⁻³, a figure that includes the small solid angle the lenses collect. The paper’s fix is to define the outcome at the polarizer, not at the detector: +1 if the photon passes, −1 if it is absorbed. The supplementary assumption then says the detector samples passed photons in a way that does not depend on the setting, so coincidence rates are proportional to the probability that both photons pass.",
        "Writing w(+,+) for that probability, the correlation of ±1 outcomes is P(a,b) = 4w(+,+) − 2w₁(+) − 2w₂(+) + 1, where w₁ and w₂ are the probabilities that one photon passes. Treating a removed polarizer as a setting where every photon passes, each w becomes a ratio of measured rates: P(a,b) = 4R(a,b)/R₀ − 2R₁(a)/R₀ − 2R₂(b)/R₀ + 1. Substituting this into the four-term inequality, the constants cancel and what remains is |R(α) − R(α+β)| + R(γ) + R(β+γ) ≤ R₁ + R₂, when the single-polarizer rates do not depend on angle and the two-polarizer rate depends only on the relative angle.",
        "With the paper’s angles for the 0 → 1 → 0 cascade, α = 22.5°, β = 45° and γ = 157.5°, the four relative angles are 22.5°, 67.5°, 157.5° and 202.5°. The table shows that for a correlation of the form cos 2φ the last two give the same value as the first, so the left side collapses to 3R(22.5°) − R(67.5°). That is why the experiment only needs two relative orientations. For the 0 → 1 → 1 cascade the paper’s angles only reach 2√2 if the correlation has the opposite sign, −cos 2φ; with +cos 2φ the same four angles give exactly 0, which this page checked numerically.",
      ],
      table: {
        caption: "The four relative angles in the CHSH combination and the ideal correlation at each (computed for this page with NumPy; ideal means F = 1 and perfect polarizers)",
        headers: ["Term", "0→1→0 angle", "cos 2φ", "0→1→1 angle", "−cos 2φ"],
        rows: [
          ["P(α)", "22.5°", "+0.7071", "67.5°", "+0.7071"],
          ["P(α + β)", "67.5°", "−0.7071", "202.5°", "−0.7071"],
          ["P(γ)", "157.5°", "+0.7071", "112.5°", "+0.7071"],
          ["P(β + γ)", "202.5°", "+0.7071", "247.5°", "+0.7071"],
          ["|P(α) − P(α+β)| + P(γ) + P(β+γ)", "", "2.8284", "", "2.8284"],
        ],
      },
    },
    {
      heading: "Worked example: how good the polarizers had to be",
      body: [
        "The paper’s Figure 1 is a curve of allowed collection angle against polarizer efficiency. The numbers behind it come from one inequality, and it can be traced by hand. Use the quantum prediction for two identical polarizers that pass a fraction ε of light polarized along their axis and none of the light polarized across it: R(φ)/R₀ = ¼ε²(1 + F cos 2φ), and with one polarizer removed R₁/R₀ = R₂/R₀ = ε/2. Here F is the correlation factor, 1 for an ideal point source and smaller when the detectors collect light over a wide cone.",
        "Step 1, coated calcite with ε = 0.95 and F = 1. Then ε² = 0.9025. At φ = 22.5°, cos 45° = 0.7071, so R(22.5°)/R₀ = ¼ × 0.9025 × 1.7071 = 0.3852. At φ = 67.5°, cos 135° = −0.7071, so R(67.5°)/R₀ = ¼ × 0.9025 × 0.2929 = 0.0661.",
        "Step 2, form the left side: 3 × 0.3852 − 0.0661 = 1.0894. The right side is R₁/R₀ + R₂/R₀ = 0.475 + 0.475 = 0.950. Local models require the left side to be at most the right side; quantum mechanics exceeds it by 0.139, a clear violation.",
        "Step 3, repeat with poor polarizers, ε = 0.80. Now R(22.5°)/R₀ = 0.2731 and R(67.5°)/R₀ = 0.0469, the left side is 0.7726, the right side is 0.800, and the difference is −0.027. Quantum mechanics itself now obeys the local inequality, so the experiment could not tell the two apart even if nature were fully quantum.",
        "Step 4, find the boundary. The left side minus the right side is ε²(1 + √2F)/2 − ε, which is positive only when ε > 2/(1 + √2F). That is the paper’s Equation (4) rearranged. At F = 1 the bar is 2/(1 + √2) = 0.8284. Turned around, a polarizer of efficiency ε tolerates any F above (2/ε − 1)/√2: 0.830 for the uncoated calcite figure of 0.92 the authors quote, and 0.782 for the coated figure of 0.95. Since F drops as the detector cone widens, the coated polarizers allow a wider cone and more counts, which is the trade-off the authors point out.",
      ],
      table: {
        caption: "Polarizer threshold from the CHSH 1969 rate inequality, perfect blocking assumed (ε_m = 0), two identical polarizers (computed for this page)",
        headers: ["Correlation factor F", "Minimum transmission ε", "Margin at ε = 0.95"],
        rows: [
          ["1.00", "0.8284", "+0.139"],
          ["0.95", "0.8534", "+0.108"],
          ["0.90", "0.8800", "+0.076"],
          ["0.85", "0.9082", "+0.044"],
          ["0.80", "0.9384", "+0.012"],
          ["0.75", "0.9706", "−0.020"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. The last two lines of output are the margins for uncoated and coated calcite at F = 1.",
        lines: [
          "import numpy as np",
          "r2 = np.sqrt(2)",
          "def rate(phi, eM, em, F):  # R(phi)/R0, J=0-1-0 cascade",
          "    c = np.cos(np.deg2rad(2 * phi))",
          "    return 0.25 * ((eM + em) ** 2 + (eM - em) ** 2 * F * c)",
          "def chsh1969(eM, em, F):  # 3R(22.5)-R(67.5)-R1-R2 over R0",
          "    return 3 * rate(22.5, eM, em, F) - rate(67.5, eM, em, F) - (eM + em)",
          "for F in [1.0, 0.95, 0.9, 0.8]:",
          "    print(f\"F={F:.2f}  minimum eM (em=0): {2 / (1 + r2 * F):.4f}\")",
          "for eM in [0.92, 0.95]:",
          "    print(f\"eM={eM}  value at F=1: {chsh1969(eM, 0, 1):+.4f}\")",
          "# output:",
          "# F=1.00  minimum eM (em=0): 0.8284",
          "# F=0.95  minimum eM (em=0): 0.8534",
          "# F=0.90  minimum eM (em=0): 0.8800",
          "# F=0.80  minimum eM (em=0): 0.9384",
          "# eM=0.92  value at F=1: +0.1017",
          "# eM=0.95  value at F=1: +0.1394",
        ],
      },
      after: [
        "The margins in the table are small numbers on a scale where R₀ is 1. A margin of 0.012 at F = 0.80 would need far more counts to see than a margin of 0.139, because the statistical error on each rate ratio shrinks only as one over the square root of the number of coincidences. That is the practical reason the paper pushes for both good polarizers and a narrow cone.",
      ],
    },
    {
      heading: "How Freedman and Clauser reduced the test to one number",
      body: [
        "The 1972 experiment did not test the 1969 rate inequality in the form above. It used a shorter version that needs no single-polarizer rates at all. The step is easy to reproduce. Write the rate inequality at φ = 22.5° as 3R(22.5°) − R(67.5°) ≤ R₁ + R₂. The same family of inequalities also has a lower side, which the Clauser–Shimony review writes as −R₀ ≤ 3R(φ) − R(3φ) − R₁ − R₂; at φ = 67.5°, and using R(202.5°) = R(22.5°), it reads 3R(67.5°) − R(22.5°) ≥ R₁ + R₂ − R₀. Subtract the second from the first and R₁ and R₂ cancel, leaving 4[R(22.5°) − R(67.5°)] ≤ R₀.",
        "Freedman and Clauser wrote this as δ = |R(22.5°)/R₀ − R(67.5°)/R₀| − ¼ ≤ 0. Their own assumption for the experiment was worded a little differently from the 1969 one: all photons reaching a detector have a detection probability that does not depend on whether they passed through a polarizer. With leaky polarizers, quantum mechanics predicts R(22.5°)/R₀ − R(67.5°)/R₀ = ¼(ε_M − ε_m)(ε_M′ − ε_m′)·F·√2, so the leak ε_m now enters only through the difference ε_M − ε_m.",
        "Their numbers make a tidy check. The paper gives parallel transmissions of 0.97 and 0.96, perpendicular leaks of 0.038 and 0.037, and F = 0.99 for their 30° half-angle. Then (0.97 − 0.038)(0.96 − 0.037) = 0.8602, and ¼ × 0.8602 × 0.99 × 1.4142 = 0.301. That is the quantum prediction of 0.301 ± 0.007 that the Clauser–Shimony review quotes, recovered from the transmissions alone. The measured difference 0.400 − 0.100 = 0.300 sits 0.050 above the local bound of 0.25, with an error of 0.008, which is about 6.3 standard deviations.",
      ],
      table: {
        caption: "Freedman–Clauser 1972: measured rate ratios against the quantum prediction. Measured values and the 0.301 prediction as reported by Freedman and Clauser (1972) and the Clauser–Shimony review (1978); single-angle predictions and the σ count computed for this page from the reported transmissions and F = 0.99",
        headers: ["Quantity", "Measured", "Quantum prediction", "Local bound"],
        rows: [
          ["R(22.5°)/R₀", "0.400 ± 0.007", "0.402", "—"],
          ["R(67.5°)/R₀", "0.100 ± 0.003", "0.101", "—"],
          ["Difference", "0.300 ± 0.008", "0.301 ± 0.007", "≤ 0.25"],
          ["δ = difference − 0.25", "0.050 ± 0.008", "0.051", "≤ 0"],
          ["Violation in standard deviations", "≈ 6.3", "—", "—"],
        ],
      },
      after: [
        "The δ form is slightly more demanding on the polarizers than the 1969 form. With no leak and F = 1 it needs ε² > 1/√2, so ε > 0.841 rather than 0.828. Freedman and Clauser’s product of 0.8602 × 0.99 = 0.852 cleared the 0.707 bar comfortably; a calculation done for this page with the same transmissions also gives a positive margin, 0.102, on the full 1969 rate form.",
      ],
    },
    {
      heading: "Polarizer losses and detector losses obey the same algebra",
      body: [
        "The threshold 2/(1 + √2) ≈ 0.828 also appears in discussions of the detection loophole, as the detector efficiency needed for a maximally entangled pair when no fair-sampling assumption is made. This is not a coincidence, and seeing why clarifies what the supplementary assumption does. In the 1969 rate form, a photon absorbed by the polarizer is an honest outcome, −1, so polarizer losses are accounted for and only cost margin. A photon that passes and is then missed by the detector is not accounted for; the assumption declares those misses irrelevant.",
        "Remove the assumption and count per emitted pair instead of per R₀. Each detector now behaves like an extra filter of efficiency η that blocks photons whatever their polarization, and the local inequality on probabilities per pair has exactly the shape of the polarizer calculation: the quantum value minus the local bound is η²(1 + √2)/2 − η for ideal polarizers and F = 1. It is positive only when η > 0.8284. The table puts the 1972 detectors on that scale.",
      ],
      table: {
        caption: "Quantum value minus local bound per emitted pair, with no fair-sampling assumption, ideal polarizers and F = 1 (computed for this page; the 1.7 × 10⁻³ row uses the one-side counter efficiency read from the scanned Freedman–Clauser paper for both sides, as an illustration)",
        headers: ["Detector efficiency η", "Quantum minus local bound", "Violation possible?"],
        rows: [
          ["1.7 × 10⁻³", "−0.0017", "No"],
          ["0.50", "−0.198", "No"],
          ["0.80", "−0.027", "No"],
          ["0.8284", "0.000", "Boundary"],
          ["0.90", "+0.078", "Yes"],
          ["1.00", "+0.207", "Yes"],
        ],
      },
      after: [
        "At 1.7 × 10⁻³ per side, both photons of a pair are registered roughly 3 times in a million. Without the supplementary assumption the 1972 data, however precise, could not exclude local models. With it, those losses cancel in the ratios and the experiment needed only good polarizers. This is the gap the 2015 experiments closed by building detection chains efficient enough to drop the assumption.",
      ],
    },
    {
      heading: "Tests that followed, from Berkeley in 1972 to Delft and Boulder in 2015",
      body: [
        "The table lists experiments whose numbers come from sources opened for this page. The early cascade results are quoted in the rate-difference form of Freedman and Clauser, where local models require a value of at most 0.25; Aspect’s 1982 result is a CHSH-like rate combination where local models require S ≤ 0; the Delft result is the CHSH value with bound 2. The values are therefore not on one scale and should be compared only against their own bounds.",
      ],
      table: {
        caption: "Selected tests of CHSH-type inequalities, as reported by each source (values are the authors’ reported figures; σ counts in brackets computed for this page from the reported value and error)",
        headers: ["Year", "Group", "System", "Reported value", "Local bound", "Source"],
        rows: [
          ["1972", "Freedman, Clauser (Berkeley)", "Calcium cascade photons", "0.300 ± 0.008 (6.3σ)", "≤ 0.25", "Freedman and Clauser 1972"],
          ["1973", "Holt, Pipkin (Harvard)", "Mercury-198 cascade", "0.216 ± 0.013, prediction 0.266", "≤ 0.25", "Clauser and Shimony 1978"],
          ["1976", "Clauser", "Mercury-202 cascade", "0.2885 ± 0.0093 (4.1σ)", "≤ 0.25", "Clauser and Shimony 1978"],
          ["1976", "Fry, Thompson", "Mercury-200, laser excited", "0.296 ± 0.014 (3.3σ)", "≤ 0.25", "Clauser and Shimony 1978"],
          ["1982", "Aspect, Dalibard, Roger (Orsay)", "Calcium cascade, switched analyzers", "S = 0.101 ± 0.020 (5σ)", "S ≤ 0", "Aspect et al. 1982"],
          ["2015", "Hensen et al. (Delft)", "Electron spins 1.3 km apart", "S = 2.42 ± 0.20, p = 0.039", "S ≤ 2", "Hensen et al. 2015"],
          ["2015", "Shalm et al. (NIST)", "Entangled photons", "p as small as 5.9 × 10⁻⁹", "hypothesis test", "Shalm et al. 2015"],
        ],
      },
      after: [
        "Two details are easy to miss. Holt and Pipkin’s result went the wrong way for quantum mechanics, and the Clauser–Shimony review attributes it at least partly to stresses in the apparatus; Freire adds that it circulated only as a preprint. And Aspect’s switches ran at incommensurate frequencies near 50 MHz and were quasi-periodic rather than random, which the 1982 paper itself acknowledges. The Delft result has a modest significance, p = 0.039 over 245 trials, because event-ready entanglement over 1.3 km was slow; its importance is that the detection and locality loopholes were closed together.",
      ],
    },
    {
      heading: "What the paper is often said to contain, and what it does contain",
      body: [
        "Short histories compress the 1969 letter into one line, and some of the compressions are wrong. The list below compares common statements with what the paper and the sources opened for this page say.",
      ],
      bullets: [
        "“CHSH showed that quantum mechanics violates local realism.” The paper predicts a violation and proposes an experiment; it reports no data. The first measurement came in 1972.",
        "“CHSH proved that 2√2 is the quantum maximum.” The paper finds angles that give 2√2 for the cascade it considers. The question of whether quantum theory sets its own ceiling above the local one was taken up by Tsirelson in a 1980 paper in Letters in Mathematical Physics; for this combination the ceiling is 2√2, which the site’s Bell’s Theorem lesson derives and checks numerically.",
        "“The CHSH inequality needs a fair-sampling assumption.” The inequality on ±1 outcomes needs none; only the rate version for inefficient detectors does. The Delft 2015 test evaluated the same inequality without it.",
        "“The CHSH and Clauser–Horne assumptions are the same.” The Clauser–Shimony review explains that the later Clauser–Horne assumption (a polarizer can never raise the detection probability) is stronger in one respect and weaker in another, and is more general.",
        "“The 1969 proposal addressed locality.” It used fixed settings. Rapid switching during flight was listed as a separate requirement in the 1978 review and first carried out by Aspect’s group in 1982.",
        "“The 82.8% threshold in the paper is about detectors.” In the paper it is a polarizer transmission at F = 1. The same number reappears for detectors because, as shown above, the algebra is identical once fair sampling is dropped.",
      ],
    },
    {
      heading: "Questions the proposal left open, and where they stand",
      body: [
        "Three loopholes defined the next 46 years. The detection loophole came from the supplementary assumption; the locality loophole came from fixed settings; and the setting-independence assumption, that λ and the setting choices are uncorrelated, sits underneath every version. The 2015 experiments by Hensen and colleagues and by Shalm and colleagues addressed the first two at once, according to their abstracts, and the NIST abstract also reports how predictable its setting choices were and adjusts its p-value for that. Setting independence cannot be tested from inside an experiment; it can only be made less plausible to violate, for example by choosing settings with physically separate random sources.",
        "A second line of work asked what the CHSH value tells a user who does not trust the devices. Brunner and colleagues’ review of Bell nonlocality, posted in 2013 and written for Reviews of Modern Physics, describes a Bell violation as a test of entanglement that does not depend on modelling the apparatus, and notes that this makes device-independent cryptography possible. The site’s pages on device-independent key distribution, the E91 protocol and certified randomness show how a measured S is turned into a bound on an eavesdropper’s knowledge or on the randomness of the outputs.",
        "A third question is historical rather than physical: why a five-page proposal waited three years for a first test and thirteen years for a widely accepted one. Freire’s 2006 study records that Bell’s 1964 paper was barely cited before 1969, that Fry’s first funding request was turned down, and that only 92 of the CHSH paper’s 742 citations, as he counted them, came before 1982. The physics in the letter is simple; what took time was persuading laboratories that the question was worth their apparatus.",
      ],
    },
  ],
  refs: [
    {
      title: "Proposed Experiment to Test Local Hidden-Variable Theories (Clauser, Horne, Shimony, Holt 1969), scanned full text",
      url: "https://quantum.country/assets4/Clauser1969.pdf",
      publisher: "Physical Review Letters 23, 880 (copy hosted by quantum.country)",
      note: "Opened 29 December 2026. Full text opened: checked title, authors and affiliations (Columbia, Boston University, Harvard), received date 4 August 1969, the four-correlation inequality, the δ relaxation of perfect correlation, the detector assumption and footnote 7, the J = 0 → 1 → 0 and 0 → 1 → 1 angle choices, Equation (4), the calcite figures 0.92 and 0.95, Figure 1 caption, and the critique of the Wu–Shaknov and Kocher–Commins experiments. The scan is OCR-garbled in places, so equations were rebuilt and checked numerically.",
    },
    {
      title: "B. Tsirelson, “My bound” (notes on the 1980 paper Quantum generalizations of Bell’s inequality)",
      url: "https://tau.ac.il/~tsirel/Research/mybound/main.html",
      publisher: "Tel Aviv University (author’s page)",
      note: "Opened 29 December 2026. Checked the citation B. S. Cirel’son, Lett. Math. Phys. 4, 93–100 (1980), and his statement that the paper asked whether quantum theory imposes an upper limit on correlations between distant events above the classical Bell bound, a question he credits to A. Vershik. The page does not state the numerical bound; the value 2√2 for the CHSH combination is checked on this page by a scan over angles.",
    },
    {
      title: "Experimental Test of Local Hidden-Variable Theories (Freedman and Clauser 1972)",
      url: "https://faculty.cst.temple.edu/~tuf43817/PHYS5701/PhysRevLett.28.938.pdf",
      publisher: "Physical Review Letters 28, 938 (copy hosted by Temple University)",
      note: "Opened 29 December 2026. Full text opened: checked the calcium cascade (5513 Å and 4227 Å), polarizer transmissions 0.97/0.038 and 0.96/0.037, F = 0.99 at a 30° half-angle, about 200 hours of integration, the detection assumption, a counter efficiency of about 1.7 × 10⁻³ on one side, and the result δ = 0.050 ± 0.008.",
    },
    {
      title: "Bell’s theorem: experimental tests and implications (Clauser and Shimony 1978)",
      url: "https://sites.science.oregonstate.edu/~ostroveo/COURSES/ph651/Supplements_Phys651/RPP1978_Bell.pdf",
      publisher: "Reports on Progress in Physics 41, 1881 (copy hosted by Oregon State University)",
      note: "Opened 29 December 2026. Checked the rate inequality −R₀ ≤ 3R(φ) − R(3φ) − R₁ − R₂ ≤ 0, the comparison of the CHSH and Clauser–Horne assumptions, the requirement of rapid setting changes credited to Bohm and Aharonov, and the cascade results of Freedman–Clauser (0.300 ± 0.008 vs 0.301 ± 0.007), Holt–Pipkin (0.216 ± 0.013 vs 0.266), Clauser 1976 (0.2885 ± 0.0093) and Fry–Thompson (0.296 ± 0.014).",
    },
    {
      title: "Philosophy Enters the Optics Laboratory: Bell’s Theorem and its First Experimental Tests (1965–1982), O. Freire Jr.",
      url: "https://arxiv.org/pdf/physics/0508180",
      publisher: "arXiv (Studies in History and Philosophy of Modern Physics, 2006)",
      note: "Opened 29 December 2026. Full text opened: checked the account of Clauser’s 1969 APS abstract, Shimony and Horne’s parallel work from 1968, Holt’s apparatus at Harvard, the count of 742 citations of CHSH with 92 before 1982, Fry and Thompson’s 80-minute data run, and the rejected funding request.",
    },
    {
      title: "Experimental Tests of Bell’s Inequalities Using Time-Varying Analyzers (Aspect, Dalibard, Roger 1982)",
      url: "https://people.disim.univaq.it/~serva/teaching/Aspect.1982.pdf",
      publisher: "Physical Review Letters 49, 1804 (copy hosted by Università dell’Aquila)",
      note: "Opened 29 December 2026. Full text opened: checked the received date 27 September 1982, the CHSH-like inequality −1 ≤ S ≤ 0, the result S = 0.101 ± 0.020 against a prediction of 0.112 (5 standard deviations), switching near 50 MHz about every 10 ns, L/c = 40 ns, and the quasi-periodic switching caveat.",
    },
    {
      title: "Experimental loophole-free violation of a Bell inequality using entangled electron spins separated by 1.3 km (Hensen et al. 2015)",
      url: "https://arxiv.org/abs/1508.05949",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page only: checked the 1.3 km separation, the CHSH value S = 2.42 ± 0.20, 245 trials and p = 0.039.",
    },
    {
      title: "A strong loophole-free test of local realism (Shalm et al. 2015)",
      url: "https://arxiv.org/abs/1511.03189v2",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page only: checked the author count (34), p-values as small as 5.9 × 10⁻⁹ (2.3 × 10⁻⁷ after the setting-predictability adjustment), and the use of high-efficiency detectors with spacelike separation; the abstract does not name the inequality used.",
    },
    {
      title: "Popular information: The Nobel Prize in Physics 2022",
      url: "https://www.nobelprize.org/prizes/physics/2022/popular-information/",
      publisher: "Nobel Prize Outreach",
      note: "Opened 29 December 2026. Checked the prize citation for Aspect, Clauser and Zeilinger, the description of Clauser’s 1972 calcium experiment with Stuart Freedman, and Aspect’s fast setting changes.",
    },
    {
      title: "Bell nonlocality (Brunner, Cavalcanti, Pironio, Scarani, Wehner)",
      url: "https://www.arxiv.org/abs/1303.2849v2",
      publisher: "arXiv (listed on the abstract page as to appear in Reviews of Modern Physics)",
      note: "Opened 29 December 2026. Checked the authors and the abstract’s framing of nonlocality as a resource for quantum information; the HTML version of the same paper was also opened to check the CHSH form S ≤ 2, the singlet value 2√2 and the remark that a Bell violation detects entanglement independently of the devices.",
    },
  ],
};
