export const BELL_REVIEWED = "December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "worlds" | "visibility" | "efficiency";
};

export type BellGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "J. S. Bell, “On the Einstein Podolsky Rosen paradox” (1964)", note: "The original inequality and the argument that local hidden variables conflict with quantum predictions. Cited from memory." },
  { label: "J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt, “Proposed experiment to test local hidden-variable theories” (1969)", note: "The CHSH form of the inequality used here. Cited from memory." },
  { label: "B. S. Tsirelson, “Quantum generalizations of Bell’s inequality” (1980)", note: "The bound 2√2 on the quantum CHSH value. Cited from memory." },
  { label: "S. Popescu and D. Rohrlich, “Quantum nonlocality as an axiom” (1994)", note: "The box that reaches 4 without signalling. Cited from memory." },
  { label: "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres,” Nature (2015)", note: "One of the first experiments closing the detection and locality loopholes together. Cited from memory; see the research page on this site." },
  { label: "J.-Å. Larsson, “Loopholes in Bell inequality tests of local realism,” J. Phys. A (2014)", note: "A review of the loopholes. Cited from memory." },
];

const DEMO = `import numpy as np

X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]], dtype=complex)

def direction(deg):
    t = np.radians(deg)
    return np.array([np.sin(t), 0.0, np.cos(t)])

def obs(v):
    return v[0] * X + v[1] * Y + v[2] * Z

bell = np.outer([1, 0, 0, 1], [1, 0, 0, 1]) / 2.0

def corr(rho, a, b):
    return float(np.real(np.trace(rho @ np.kron(obs(a), obs(b)))))

a0, a1, b0, b1 = direction(0), direction(90), direction(45), direction(-45)

def chsh(rho):
    return corr(rho, a0, b0) + corr(rho, a0, b1) + corr(rho, a1, b0) - corr(rho, a1, b1)

# local bound: all 16 deterministic strategies
best = max(x0 * y0 + x0 * y1 + x1 * y0 - x1 * y1
           for x0 in (1, -1) for x1 in (1, -1) for y0 in (1, -1) for y1 in (1, -1))
print("local maximum", best)
print("quantum, Bell state", round(chsh(bell), 4), "2*sqrt(2) =", round(2 * np.sqrt(2), 4))
for v in (0.9, 0.7071, 0.7):
    rho = v * bell + (1 - v) * np.eye(4) / 4
    print("noise weight", v, "S =", round(chsh(rho), 4))

# detection efficiency, a missing click is recorded as +1
eta = 0.9
def e(a, b):
    return eta ** 2 * corr(bell, a, b) + (1 - eta) ** 2
s_eta = e(a0, b0) + e(a0, b1) + e(a1, b0) - e(a1, b1)
print("efficiency 0.9: S =", round(s_eta, 4), " threshold =", round(2 / (1 + np.sqrt(2)), 4))

# finite experiment: 500 rounds per setting pair
rng = np.random.default_rng(7)
def estimate(a, b, n):
    p = np.array([np.real(np.trace(bell @ np.kron((np.eye(2) + s * obs(a)) / 2, (np.eye(2) + t * obs(b)) / 2)))
                  for s in (1, -1) for t in (1, -1)])
    k = rng.choice(4, size=n, p=p / p.sum())
    outcome = np.where(k == 0, 1, np.where(k == 3, 1, -1))
    return outcome.mean()
n = 500
E = [estimate(a0, b0, n), estimate(a0, b1, n), estimate(a1, b0, n), estimate(a1, b1, n)]
S = E[0] + E[1] + E[2] - E[3]
sigma = np.sqrt(sum((1 - x * x) / n for x in E))
print("500 rounds: S =", round(S, 3), "+/-", round(sigma, 3))
`;

export const guides: BellGuide[] = [
  {
    slug: "what-is-a-bell-test",
    title: "What is a Bell test?",
    summary: "A Bell test asks whether the correlations between two distant measurements can be explained by pre-agreed instructions. This guide sets up the question, the two parties and the three possible answers.",
    minutes: 7,
    sections: [
      {
        h: "The setup",
        p: [
          "Two parties, Alice and Bob, are far apart. Each has a device with two settings and each run gives one result, plus or minus 1. In each round Alice picks a setting, Bob picks a setting, and both record a result. After many rounds they compare and compute how often their results agree or disagree for each of the four setting pairs.",
          "The question is whether the pattern could have been produced by instructions fixed in advance and shared by the two devices, which is the idea of a local hidden variable. As I recall, Bell’s 1964 argument showed that quantum mechanics predicts correlations that no such scheme can produce. The experiments that followed are sometimes called Bell tests.",
        ],
      },
      {
        h: "What counts as local",
        list: [
          "Each result depends only on the setting at that side and on a shared variable fixed at the source.",
          "No influence travels between the sides during a round.",
          "The settings are chosen freely, independent of the shared variable.",
        ],
        p: ["A scheme that satisfies these conditions is called a local hidden-variable model. Bell’s result, as I recall it, is that such models obey an inequality that quantum states can break."],
      },
      {
        h: "Three possible answers",
        p: [
          "The lab compares three ceilings for the CHSH value, a particular combination of the four correlations. Local models reach at most 2. Quantum mechanics reaches 2√2, which is about 2.8284. A hypothetical box that allows any correlation without letting Alice signal to Bob reaches 4. Nature, so far as tests show, sits at the middle value.",
        ],
        table: "worlds",
      },
      {
        h: "What the lab does",
        list: [
          "Computes the exact CHSH value for a two-qubit state and any measurement angles in a plane.",
          "Finds the best value over all settings and checks it against a numerical search.",
          "Shows how detector efficiency and finite statistics affect a test.",
        ],
        p: ["It does not model the physics of any real source or detector. The efficiency model is a simple rule that I describe in its own guide."],
        callout: "A Bell test compares measured correlations with a bound set by local hidden variables. Quantum states can exceed that bound.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab", href: "/bell-inequality-lab" },
      { label: "Entanglement Visualizer: Bell inequality and CHSH", href: "/entanglement-visualizer/bell-inequality-and-chsh" },
      { label: "John Bell", href: "/people/john-bell" },
    ],
    faq: [
      { q: "Does a violation prove faster-than-light influence?", a: "No. It rules out local hidden-variable models. It does not allow signalling, which the no-signalling guide explains." },
      { q: "Why plus or minus 1 results?", a: "Because a spin or polarisation measurement has two outcomes. The inequality works for any two-valued results." },
      { q: "Is a Bell test the same as testing for entanglement?", a: "A violation implies entanglement, but entangled states can fail to violate, as the Entanglement Measures Lab shows." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "the-tsirelson-bound-and-the-ideal-angles", "no-signalling-and-the-pr-box"],
  },
  {
    slug: "the-chsh-inequality-and-the-local-bound",
    title: "The CHSH inequality and the local bound",
    summary: "The CHSH value of any local model is at most 2. A short argument and a check of all 16 deterministic strategies show why.",
    minutes: 8,
    sections: [
      {
        h: "The expression",
        p: [
          "Alice has settings a0 and a1, Bob has b0 and b1. Let E(x, y) be the average of the product of their results for settings x and y. The CHSH value is S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1). The minus sign on the last term is what matters.",
        ],
        formula: ["S = E(a0,b0) + E(a0,b1) + E(a1,b0) − E(a1,b1)"],
      },
      {
        h: "Why local models give at most 2",
        p: [
          "Suppose the hidden variable fixes, for one round, the four results A0, A1, B0, B1, each plus or minus 1. Then A0B0 + A0B1 + A1B0 − A1B1 = A0(B0 + B1) + A1(B0 − B1). The two brackets are either 0 and ±2 or ±2 and 0, because B0 and B1 are each plus or minus 1. So one term vanishes and the other is plus or minus 2. The value in every round is therefore between −2 and 2.",
          "A hidden variable that varies from round to round gives an average of such values, which cannot leave the range. So |S| is at most 2 for every local model. This is the standard argument, as I recall it.",
        ],
        formula: ["A0B0 + A0B1 + A1B0 − A1B1 = A0(B0 + B1) + A1(B0 − B1) ∈ {−2, +2}"],
      },
      {
        h: "Checking all strategies",
        p: [
          "There are only 2⁴ = 16 ways to assign the four results. The lab runs through all 16 and finds that the largest value of the combination is 2. Mixing strategies cannot exceed the best of them, since an average never exceeds its largest term. The table shows the local ceiling beside the other two.",
        ],
        table: "worlds",
      },
      {
        h: "Cautions",
        list: [
          "The bound applies to the average over many rounds. A finite experiment can fluctuate above 2 by chance, which the statistics guide covers.",
          "The argument assumes the four results exist in each round even though only two are measured. That is the realism part of local realism.",
          "Other inequalities exist. CHSH is the simplest for two settings per side.",
        ],
        callout: "Per round the CHSH combination is exactly +2 or −2 for any assignment of the four results, so every local model has |S| at most 2.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab: compare the three bars", href: "/bell-inequality-lab" },
      { label: "CHSH and Bell test calculator", href: "/calculators/chsh-bell-test-calculator" },
    ],
    faq: [
      { q: "Why four terms and not three?", a: "Three-term inequalities exist, such as Bell’s original, but they need extra assumptions like perfect correlation. CHSH needs none." },
      { q: "Can S be negative?", a: "Yes, down to −2 locally. Flipping one party’s labels changes the sign, so the absolute value is what counts." },
      { q: "Does 2 hold if the source changes between rounds?", a: "Yes, provided the choice of settings is independent of it." },
    ],
    related: ["what-is-a-bell-test", "the-tsirelson-bound-and-the-ideal-angles", "the-chsh-game"],
  },
  {
    slug: "the-tsirelson-bound-and-the-ideal-angles",
    title: "The Tsirelson bound and the ideal angles",
    summary: "For a Bell state the correlator is cos of the angle difference. The best planar angles give 2√2. Mixing in noise scales S by the mixing weight, so the violation ends at v = 1/√2.",
    minutes: 9,
    sections: [
      {
        h: "Correlations of a Bell state",
        p: [
          "For the Bell state (|00⟩ + |11⟩)/√2 and measurements along directions in the x–z plane at angles α for Alice and β for Bob, the correlator is cos(α − β). The lab computes this from the density matrix, not from the formula, and the two agree.",
        ],
      },
      {
        h: "The ideal angles",
        p: [
          "Take a0 = 0, a1 = 90 degrees, b0 = 45 degrees and b1 = −45 degrees. The correlators are cos 45° = 0.7071 for three pairs, and cos(135°) = −0.7071 for a1 with b1. So S = 0.7071 × 4 = 2.8284 = 2√2. The lab reproduces 2.8284 for this choice.",
          "As I recall, Tsirelson proved that 2√2 is the largest value any quantum state and measurements can give. The lab does not prove that. It supports it numerically: a random search over four directions in three dimensions on the Bell state found nothing above 2.8284, and on a noisy state with weight 0.9 the search matched the Horodecki formula to within 0.002.",
        ],
        formula: ["S = cos 45° + cos 45° + cos 45° − cos 135° = 2√2 ≈ 2.8284"],
      },
      {
        h: "Adding noise",
        p: [
          "Mix the Bell state with white noise: v times the Bell state plus 1 − v times the maximally mixed state. The correlators scale by v, so S = 2√2 v. For v = 0.9 that is 2.5456, and for v = 0.7 it is 1.9799. The violation ends at v = 1/√2 = 0.7071, which is this page’s arithmetic, and the NumPy check gives 2.0 at that weight. The table gives more values and the number of rounds needed to see each.",
        ],
        table: "visibility",
      },
      {
        h: "Why the angles are what they are",
        list: [
          "Alice’s two directions are perpendicular, which makes the two terms A0(B0 + B1) and A1(B0 − B1) as large as possible together.",
          "Bob’s directions sit symmetrically between hers, so B0 + B1 points along a0 and B0 − B1 along a1.",
          "Other choices give less. The State tab lets you check that moving any angle lowers S.",
        ],
        callout: "On the Bell state the best planar settings give 2√2. With white noise of weight v the best value is 2√2 v, which exceeds 2 only above v = 1/√2.",
      },
    ],
    tryIt: [
      { label: "Lab, State and settings tab: press Ideal angles, then lower the weight to 0.7", href: "/bell-inequality-lab" },
      { label: "Entanglement Measures Lab: the Horodecki formula", href: "/entanglement-measures-lab/entanglement-and-bell-inequality-violation" },
    ],
    faq: [
      { q: "Is 2√2 reached only by the Bell state?", a: "As I recall, other maximally entangled states reach it too, with suitable settings. The lab shows the Bell state." },
      { q: "Do the angles have to be in a plane?", a: "No. The search uses all of three-dimensional space. A plane suffices for this state." },
      { q: "What if the source is not perfectly pure?", a: "Then S falls as the table shows. Real sources lose visibility to noise and imperfect alignment." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "the-chsh-game", "statistics-of-a-bell-test"],
  },
  {
    slug: "the-chsh-game",
    title: "The CHSH game",
    summary: "The same inequality becomes a game with a winning chance. Local players win at most 75 percent. Quantum players win about 85.36 percent, which is cos²(π/8).",
    minutes: 7,
    sections: [
      {
        h: "The rules",
        p: [
          "A referee gives Alice a random bit x and Bob a random bit y. They cannot communicate. They answer with bits a and b. They win if a XOR b equals x AND y. In words: they should answer differently when both bits are 1, and the same otherwise.",
        ],
      },
      {
        h: "Winning chance and S",
        p: [
          "The winning chance equals 1/2 + S/8, with S the CHSH value of their strategy, up to relabelling. This page uses that relation as given. Local strategies reach S = 2 and so win with chance 1/2 + 2/8 = 75 percent. Quantum strategies with S = 2√2 win with 1/2 + 2√2/8 = 0.8536, which equals cos²(π/8). The lab checks this equality numerically. A box with S = 4 would win every time.",
        ],
        table: "worlds",
      },
      {
        h: "Why the game is useful",
        list: [
          "It turns the inequality into a number that anyone can understand, the success rate of a team.",
          "It can be played with real devices, so a winning rate above 75 percent demonstrates the effect.",
          "As I recall, it is also the basis of protocols that certify devices without trusting them, which the E91 lab touches on.",
        ],
      },
      {
        h: "Caution",
        p: [
          "The 85.36 percent figure is for ideal states and detectors. With noise weight v the quantum chance is 1/2 + 2√2 v/8, so at v = 0.9 it is 0.8182. This is this page’s arithmetic. Below v = 1/√2 the quantum players do no better than local ones.",
        ],
        callout: "Best local win chance 75 percent, best quantum 85.36 percent (cos²(π/8)), no-signalling box 100 percent.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab: read the game win chances", href: "/bell-inequality-lab" },
      { label: "Entanglement Visualizer: the CHSH game", href: "/entanglement-visualizer/chsh-game" },
      { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    ],
    faq: [
      { q: "Can Alice and Bob agree a strategy in advance?", a: "Yes. Shared randomness is allowed and does not beat 75 percent." },
      { q: "Why XOR and AND?", a: "That choice makes the winning condition match the CHSH combination exactly." },
      { q: "Do they communicate in the quantum strategy?", a: "No. They share an entangled pair and measure it." },
    ],
    related: ["the-chsh-inequality-and-the-local-bound", "no-signalling-and-the-pr-box", "the-tsirelson-bound-and-the-ideal-angles"],
  },
  {
    slug: "no-signalling-and-the-pr-box",
    title: "No-signalling and the PR box",
    summary: "Quantum mechanics stops at 2√2, but the no-signalling rule alone allows 4. This guide separates what the rule forbids from what it allows.",
    minutes: 7,
    sections: [
      {
        h: "What no-signalling means",
        p: [
          "No-signalling says that Bob’s result statistics do not depend on which setting Alice chose. If they did, Alice could send a message by choosing her setting. Quantum mechanics satisfies the rule: the reduced state of Bob’s qubit is the same whatever Alice measures.",
        ],
      },
      {
        h: "The PR box",
        p: [
          "As I recall from Popescu and Rohrlich, a box can be defined that gives each party a random-looking bit, with the rule that the two bits differ exactly when both settings are 1, and agree otherwise. Each party alone sees a fair coin, so no signalling is possible. Together they win the CHSH game every time, which gives S = 4.",
          "No such box is known to exist in nature. It shows that the no-signalling principle alone does not explain why the quantum limit is 2√2. This is a statement from the literature, and I do not simulate the box in the lab.",
        ],
        table: "worlds",
      },
      {
        h: "Why the gap matters",
        list: [
          "It means 2√2 comes from the structure of quantum theory and not only from the impossibility of signalling.",
          "It motivates searching for principles that single out the quantum set. I mention this as I recall it and I do not list the candidates here.",
          "In practice it means a Bell violation cannot be used to send messages, however strong it is.",
        ],
        callout: "Local models stop at 2, quantum mechanics at 2√2 and a no-signalling box at 4. All three forbid signalling.",
      },
    ],
    tryIt: [
      { label: "Lab, Three worlds tab", href: "/bell-inequality-lab" },
    ],
    faq: [
      { q: "Is the PR box a real device?", a: "No. It is a mathematical object used to explore what the rules allow." },
      { q: "Why can Bob’s results not carry a message?", a: "Because on his side alone they look like fair coin flips whatever Alice does." },
      { q: "Does entanglement allow faster-than-light messages?", a: "No. The correlations only show up when the two sides compare results over an ordinary channel." },
    ],
    related: ["the-chsh-game", "what-is-a-bell-test", "loopholes-and-detection-efficiency"],
  },
  {
    slug: "loopholes-and-detection-efficiency",
    title: "Loopholes and detection efficiency",
    summary: "Real detectors miss particles. With a simple rule for the missing clicks the violation disappears below an efficiency of 82.84 percent. This guide shows the calculation and what it leaves out.",
    minutes: 9,
    sections: [
      {
        h: "Three loopholes",
        list: [
          "Detection loophole: if many particles go undetected, a local model can fake the correlations by choosing which ones to show.",
          "Locality loophole: if the two sides are close enough for a signal to travel between them in a round, the results could influence each other.",
          "Freedom-of-choice loophole: if the settings are not independent of the hidden variable, the bound fails.",
        ],
        p: ["As I recall, the first experiments closed these one at a time, and experiments around 2015 closed the detection and locality loopholes together, including one with electron spins 1.3 kilometres apart. See the research page on this site. I do not cover those experiments’ details."],
      },
      {
        h: "A model of missing clicks",
        p: [
          "In the lab each party’s detector fires with probability η, independently. When it does not fire, the party records +1. For the Bell state with the ideal angles every correlator becomes η² E + (1 − η)², because the marginal averages are zero. So S = 2√2 η² + 2(1 − η)². The lab’s exact matrix calculation agrees with this at η = 0.9, giving 2.3110, and a NumPy run gives the same.",
          "S equals 2 when η = 2/(1 + √2) = 0.8284. Below that the model shows no violation. This is this page’s own calculation, for this particular binning rule and the ideal angles.",
        ],
        table: "efficiency",
      },
      {
        h: "What the model leaves out",
        list: [
          "Other ways to treat a missing click, such as discarding the round. That reopens the loophole, since the discarded rounds can hide the cheating.",
          "Other states and angles. As I recall, partially entangled states with different settings can violate at lower efficiency, with a figure of about two thirds often quoted. I do not simulate that here.",
          "Background counts, unequal efficiencies on the two sides and timing issues.",
        ],
        callout: "With this binning rule, S = 2√2 η² + 2(1 − η)² and the violation needs η above 2/(1 + √2) ≈ 0.8284.",
      },
    ],
    tryIt: [
      { label: "Lab, Detection efficiency tab: slide η through 0.8284", href: "/bell-inequality-lab" },
      { label: "Hensen loophole-free Bell test, 2015", href: "/research/hensen-loophole-free-bell-test-2015" },
    ],
    faq: [
      { q: "Why record +1 for a missing click?", a: "It is one fixed rule that does not let the party choose outcomes after the fact. Other rules give other thresholds." },
      { q: "Is 82.84 percent a physical law?", a: "No. It is the threshold for this model with this state and these angles." },
      { q: "Do photon experiments reach this efficiency?", a: "I do not give detector figures here. Check the original papers for the numbers." },
    ],
    related: ["statistics-of-a-bell-test", "no-signalling-and-the-pr-box", "the-tsirelson-bound-and-the-ideal-angles"],
  },
  {
    slug: "statistics-of-a-bell-test",
    title: "Statistics of a Bell test",
    summary: "A finite experiment gives S with an error bar. This guide computes it, checks the formula by repeating a simulated test 1,500 times, and gives the rounds needed to see a violation.",
    minutes: 8,
    sections: [
      {
        h: "Error bar on S",
        p: [
          "Each correlator is the mean of n results of plus or minus 1, so its variance is (1 − E²)/n. The four estimates are independent, so the variance of S is the sum of the four, and the standard error is the square root of that. For the ideal state E² = 1/2 for all four, so the standard error is √(2/n). At n = 500 per setting pair it is 0.0632.",
        ],
        formula: ["σ_S = √( Σ (1 − E²) / n ),        ideal state: σ_S = √(2/n)"],
      },
      {
        h: "Checking the formula",
        p: [
          "I simulated the experiment with n = 500 per pair and repeated it 1,500 times in two blocks with different seeds. The spread of S was 0.0631 and 0.0641 against the predicted 0.0632, and the mean was 2.8292 and 2.8281 against the exact 2.8284. So the formula and the sampler agree. An earlier block of only 200 repeats gave 0.0569, which is a reminder that 200 repeats leave a spread of roughly 5 percent in the estimate itself, though that run was on the low side.",
        ],
      },
      {
        h: "How many rounds",
        p: [
          "To see a violation at z standard errors, solve (S − 2)/σ_S = z for n. The table gives the rounds per setting pair for z = 5. A perfect state needs 73. At weight 0.9 it needs 200, at 0.8 it needs 986 and at 0.75 it needs 4,884. These are this page’s arithmetic. The cost grows quickly as S approaches 2, because the margin shrinks while the error bar does not.",
        ],
        table: "visibility",
      },
      {
        h: "Practical cautions",
        list: [
          "Quoting a number of standard errors assumes independent rounds and fixed settings. Drift in the source can break this.",
          "A single run above 2 by one error bar is not a violation. The lab’s Distance above 2 line says so.",
          "The simulation draws from the exact quantum probabilities. It does not model dead time, dark counts or source fluctuations.",
        ],
        callout: "σ_S is the square root of the sum of (1 − E²)/n. Seeing S above 2 at five standard errors takes about 73 rounds per pair for a perfect state and thousands near the threshold.",
      },
    ],
    tryIt: [
      { label: "Lab, A finite experiment tab: repeat 200 times at 500 rounds", href: "/bell-inequality-lab" },
    ],
    faq: [
      { q: "Why does the spread not depend on the number of repeats?", a: "The spread of a single experiment is a property of n. More repeats only pin down the estimate of that spread." },
      { q: "Is five standard errors required?", a: "It is a convention. Some experiments quote p-values instead, which are a different way to say the same thing." },
      { q: "Does the lab’s seed matter?", a: "It makes a run repeatable. New run changes it." },
    ],
    related: ["loopholes-and-detection-efficiency", "the-tsirelson-bound-and-the-ideal-angles", "run-a-bell-test-in-code"],
  },
  {
    slug: "run-a-bell-test-in-code",
    title: "Run a Bell test in code",
    summary: "A NumPy program computes the CHSH value for a Bell state, checks the local bound by enumeration, adds noise and detector loss, and runs a finite simulated experiment. Numbers match the lab.",
    minutes: 7,
    sections: [
      {
        h: "The program",
        p: [
          "The program defines measurement directions in a plane, computes correlators from the density matrix, enumerates the 16 local strategies, applies white noise and the missing-click rule and samples 500 rounds per setting pair. It needs NumPy.",
        ],
        code: DEMO,
        callout: "This script was run before publishing. Output: local maximum 2; Bell state 2.8284; noise weight 0.9 gives 2.5456, 0.7071 gives 2.0 and 0.7 gives 1.9799; efficiency 0.9 gives 2.311 with threshold 0.8284; and a 500-round run gave S = 2.84 ± 0.063. All agree with the lab. The last line depends on the random seed.",
      },
      {
        h: "Reading the output",
        list: [
          "The local maximum of 2 comes from the enumeration, not from the quantum code.",
          "The noisy values are 2√2 v, so v = 1/√2 sits exactly at the bound.",
          "The efficiency value 2.311 equals 2√2 × 0.81 + 2 × 0.01.",
          "The sampled S differs from 2.8284 by less than one standard error, which is typical.",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change the angles and watch S fall. Try all four equal.",
          "Replace the Bell state by cos θ |00⟩ + sin θ |11⟩ and find S for the same angles.",
          "Change the missing-click rule to a random outcome, and see how the threshold moves. I did not compute that case.",
          "Repeat the sampler many times and compare the spread to the formula.",
        ],
        callout: "A short NumPy program reproduces the lab’s local bound, quantum value, noise scaling, efficiency model and finite-run error bar.",
      },
    ],
    tryIt: [
      { label: "Lab: compare with the State and settings tab", href: "/bell-inequality-lab" },
      { label: "Guide: Statistics of a Bell test", href: "/bell-inequality-lab/statistics-of-a-bell-test" },
    ],
    faq: [
      { q: "Why compute from the density matrix?", a: "It works for any two-qubit state, not just the Bell state, and avoids relying on the cosine formula." },
      { q: "Does the sampler use the right probabilities?", a: "It uses the four joint probabilities from the projectors, and its spread matches the formula." },
      { q: "Is this a loophole-free simulation?", a: "No. It assumes ideal behaviour apart from the missing-click rule." },
    ],
    related: ["statistics-of-a-bell-test", "loopholes-and-detection-efficiency", "the-tsirelson-bound-and-the-ideal-angles"],
  },
];
