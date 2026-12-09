import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const eprParadox: DictionaryTerm = {
  slug: "epr-paradox",
  term: "EPR Paradox",
  shortDefinition: "The 1935 argument by Einstein, Podolsky and Rosen that, because entangled particles show perfect correlations at a distance, quantum mechanics must be an incomplete description of reality; Bell later turned it into a testable question, and experiments sided with quantum mechanics.",
  category: "Core Principles",
  definition: "The EPR paradox is a thought experiment about two particles that have interacted and then flown apart. Their properties are correlated so strongly that measuring one tells you, with certainty, the result of the same measurement on the other, without touching it. Einstein, Podolsky and Rosen argued that a quantity whose value can be predicted with certainty without disturbing the system must correspond to an “element of reality”. Since the choice of which quantity to measure on the first particle seems free, both position and momentum of the second must be real, which quantum mechanics does not allow. They concluded the theory was incomplete. The argument stood as a philosophical puzzle until Bell showed in 1964 that any local completion of quantum mechanics makes predictions that differ from quantum mechanics, which experiments could test.",
  technicalDefinition: "EPR considered a two-particle state with x₁ − x₂ and p₁ + p₂ both sharply defined (possible because [x₁ − x₂, p₁ + p₂] = 0). Measuring x₁ predicts x₂; measuring p₁ predicts p₂. Under their reality criterion and the assumption of locality, both x₂ and p₂ would have definite values, contradicting [x₂, p₂] = iħ. Bohm (1951) reformulated the argument with the spin singlet (|↑↓⟩ − |↓↑⟩)/√2, which shows perfect anticorrelation along every axis, E(a, b) = −a·b. Reid (1989) gave an operational EPR criterion for continuous variables: the product of inferred variances Δ²_inf(x₂)Δ²_inf(p₂) below the Heisenberg limit (1 in vacuum units) signals an EPR paradox, now understood as EPR steering.",
  analogy: "Two sealed envelopes, one with a red card and one with a blue card, are mailed to opposite ends of the world. Opening one tells you the other's colour instantly, and nothing strange has happened: the colours were fixed when the envelopes were sealed. EPR assumed quantum correlations work like this. Bell's theorem shows that for quantum entangled pairs measured along several different axes, no such “sealed envelope” story fits the statistics.",
  useCases: [
    "Historical starting point for entanglement and Bell tests",
    "Continuous-variable entanglement tests with squeezed light",
    "Foundation of EPR steering and one-sided device-independent cryptography",
    "Teaching the difference between correlation and signalling",
  ],
  relatedTerms: [
    { slug: "entanglement", term: "Entanglement" },
    { slug: "bell-inequality", term: "Bell Inequality" },
    { slug: "local-hidden-variables", term: "Local Hidden Variables" },
    { slug: "quantum-steering", term: "Quantum Steering" },
    { slug: "uncertainty-principle", term: "Uncertainty Principle" },
    { slug: "bell-state", term: "Bell State" },
  ],
  misconceptions: [
    "The EPR argument did not claim that quantum mechanics is wrong. It claimed the theory is incomplete, and that hidden information would make the correlations ordinary.",
    "EPR correlations cannot be used to send messages faster than light. Each side alone sees random results; the correlation only appears when results are compared over an ordinary channel.",
    "Perfect correlation in one basis is not proof of entanglement. Classically correlated sources can give perfect correlation in a single basis; EPR needs correlation in incompatible bases.",
  ],
  comparison: [
    "EPR argument versus Bell's theorem: EPR assumed locality and reality and concluded incompleteness; Bell showed those same assumptions imply an inequality that quantum mechanics violates, so they cannot all hold.",
    "Original EPR (position–momentum) versus Bohm's version (spin): the original uses continuous variables and an idealised, unnormalisable state; Bohm's uses two spin-½ particles and is the form used in most experiments and textbooks.",
    "EPR paradox versus EPR steering: the paradox is the argument; steering is its modern, quantitative version, with inequalities that certify the effect from data.",
    "Correlation versus causation: EPR correlations are not caused by one measurement acting on the other; no-signalling holds, and the order of distant measurements does not matter.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Paper", value: "Einstein, Podolsky and Rosen, Physical Review 47 (1935)" },
    { label: "Key assumption", value: "Locality plus a criterion of reality" },
    { label: "Bohm's version", value: "Spin singlet, E(a, b) = −a·b" },
    { label: "Resolution", value: "Bell's theorem (1964) and loophole-free tests (2015)" },
  ],
  article: [
    {
      h: "The argument in four steps",
      p: [
        "First, prepare two particles in a state where their relative position and total momentum are both sharp. Second, measure the position of particle 1; then the position of particle 2 is known exactly, though particle 2 was not touched. Third, the experimenter could instead have measured momentum, and then particle 2's momentum would be known exactly. Fourth, if what happens far away cannot influence particle 2 (locality), particle 2 must have had both a definite position and a definite momentum all along. Quantum mechanics assigns it neither, so, EPR argued, the theory leaves something out.",
        "Bohr's reply emphasised that the whole experimental arrangement defines which quantities can be spoken of, and so rejected the step where both possible measurements are treated as revealing pre-existing facts. For about 30 years the disagreement looked like a matter of interpretation with no experimental consequence.",
      ],
      formula: [
        "[x₁ − x₂, p₁ + p₂] = 0",
        "singlet:  |ψ⁻⟩ = (|↑↓⟩ − |↓↑⟩)/√2,   E(a, b) = −a·b = −cos θ",
        "Reid criterion:  Δ²_inf(x₂) Δ²_inf(p₂) < 1  (vacuum units)",
      ],
    },
    {
      h: "From paradox to experiment",
      p: [
        "Bell's 1964 paper took EPR's assumptions seriously and asked what correlations a local hidden-variable completion could produce. The answer is bounded by Bell inequalities, and the singlet violates them. Experiments by Freedman and Clauser (1972), Aspect and colleagues (1982) and many others found violations, and in 2015 three groups closed the main loopholes simultaneously. The EPR premise, that local elements of reality underlie the correlations, is therefore not tenable. What remains true from EPR is the observation that started it all: entangled systems have correlations in several incompatible bases at once.",
        "Today EPR-type correlations are a resource. Continuous-variable experiments with two-mode squeezed light demonstrate the original position–momentum version directly. Quantum key distribution protocols such as E91 use the singlet's anticorrelations, and steering-based protocols trust one party's device but not the other's.",
      ],
    },
    {
      h: "Correlations of the singlet",
      table: {
        head: ["Angle between Alice's and Bob's axes", "Correlation E = −cos θ", "P(same result)"],
        rows: [
          ["0°", "−1", "0"],
          ["60°", "−0.5", "0.25"],
          ["90°", "0", "0.5"],
          ["120°", "+0.5", "0.75"],
          ["180°", "+1", "1"],
        ],
        caption: "P(same) = (1 + E)/2.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Bohm's version with numbers",
      setup: "Alice and Bob share the singlet. Alice measures along z or x; Bob measures along the same axis.",
      steps: [
        "Along z: outcomes always opposite, E = −1",
        "Along x: also always opposite, E = −1, because the singlet is the same in every basis",
        "Alice alone: P(↑) = ½ in both cases; Bob alone: also ½",
        "Alice can predict Bob's z result, or his x result, with certainty, depending on her choice",
      ],
      result: "This is the EPR situation for spins. EPR would say Bob's spin has definite z and x values. Bell's analysis shows that if it did, the correlations at intermediate angles, such as −0.5 at 60°, could not all be reproduced.",
    },
    {
      title: "EPR with squeezed light",
      setup: "A two-mode squeezed vacuum with squeezing r = 1. In vacuum units, each mode alone has variance cosh 2r, and Bob's quadratures inferred from Alice's have variance 1/cosh 2r.",
      steps: [
        "Var((x₁ − x₂)/√2) = e^(−2r) = 0.135, far below the value 1 for two independent vacuum modes",
        "Inferred variances: Δ²_inf(x₂) = Δ²_inf(p₂) = 1/cosh 2 = 0.266",
        "Product: 0.266² = 0.0707, well below the Reid bound of 1",
      ],
      result: "Alice can predict both of Bob's conjugate quadratures far better than Heisenberg's limit would allow for a single system. This is the original EPR paradox, realised in optics labs since Ou, Pereira, Kimble and Peng in 1992 (cited from memory).",
    },
    {
      title: "No signal in the correlations",
      setup: "Bob holds half of a singlet and measures z every time. Alice chooses to measure z or x. Does Bob's data change?",
      steps: [
        "Bob's reduced state is I/2 whatever Alice does",
        "So Bob's z results are 50/50 in both cases",
        "Only when Alice's and Bob's records are compared does the perfect anticorrelation (z, z) or the lack of correlation (x, z) appear",
      ],
      result: "EPR correlations are strong but cannot carry a message on their own. A classical channel is needed to reveal them, which is why teleportation and QKD need ordinary communication as well.",
    },
  ],
  practice: [
    { q: "What did EPR conclude about quantum mechanics?", a: "That it is incomplete, not that it is wrong." },
    { q: "Correlation of the singlet for axes 90° apart?", a: "0." },
    { q: "Why can x₁ − x₂ and p₁ + p₂ both be sharp?", a: "They commute." },
    { q: "Can Alice send a bit to Bob by choosing her measurement axis?", a: "No. Bob's statistics do not depend on her choice." },
    { q: "Who turned the EPR question into a testable inequality?", a: "John Bell, in 1964." },
  ],
  tryIt: [
    { label: "Bell Inequality Lab", href: "/bell-inequality-lab" },
    { label: "E91 QKD Lab", href: "/e91-qkd-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Lesson: entanglement", href: "/learn/entanglement" },
    { label: "Lesson: quantum interpretations", href: "/learn/quantum-interpretations" },
  ],
  sources: [
    { label: "A. Einstein, B. Podolsky and N. Rosen, “Can quantum-mechanical description of physical reality be considered complete?”, Physical Review 47 (1935)", note: "Cited from memory." },
    { label: "J. S. Bell, “On the Einstein Podolsky Rosen paradox”, Physics 1 (1964)", note: "Cited from memory." },
    { label: "M. D. Reid, “Demonstration of the Einstein–Podolsky–Rosen paradox using nondegenerate parametric amplification”, Physical Review A 40 (1989)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
