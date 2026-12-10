import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumMoney: DictionaryTerm = {
  slug: "quantum-money",
  term: "Quantum Money",
  shortDefinition: "Banknotes or tokens made of quantum states that the no-cloning theorem makes impossible to copy reliably. Stephen Wiesner's scheme, published in 1983, encodes each note in qubits prepared in secret random bases; a counterfeiter who tries to make two notes from one passes the bank's check with probability at most (3/4)ⁿ for n qubits.",
  category: "Cryptography & Communication",
  definition: "Classical money can always be copied in principle; security comes from special paper, holograms and serial numbers that are hard but not impossible to reproduce. Quantum money aims for notes that cannot be copied at all, because an unknown quantum state cannot be cloned. In Wiesner's scheme the bank prints a note as a serial number plus n qubits. Each qubit is in one of four states, |0⟩, |1⟩, |+⟩ or |−⟩, chosen at random, and the bank keeps a secret record of which. To check a note, the bank measures each qubit in the basis it recorded: a genuine note always passes. A counterfeiter holding one note does not know the bases. Any attempt to make two notes from it disturbs the qubits, and Molina, Vidick and Watrous proved that the best possible attempt gives two notes that both pass with probability exactly (3/4)ⁿ. For 100 qubits that is about 3 × 10⁻¹³. Wiesner's paper was published in 1983 under the title 'Conjugate coding'; Aaronson and Christiano, writing in 2012, describe the idea as forty years old. The obstacles are practical: notes must be stored in quantum memories that keep qubits coherent for as long as the money circulates, and in Wiesner's original form only the bank can verify. Later proposals add public verification, using computational assumptions, and classical verification protocols that need only a classical message to the bank.",
  technicalDefinition: "Wiesner's private-key scheme: for each note the bank picks a serial number and secret strings (b, s) ∈ {0,1}ⁿ × {0,1}ⁿ and prepares |ψ⟩ = ⊗ᵢ H^{bᵢ}|sᵢ⟩. Verification measures qubit i in the Z basis if bᵢ = 0 and the X basis if bᵢ = 1 and accepts if all outcomes equal sᵢ. Molina, Vidick and Watrous (arXiv:1202.4010, Theorem 1) show by semidefinite programming that the optimal simple counterfeiting attack, mapping one note to two registers both accepted, succeeds with probability exactly (3/4)ⁿ. For a variant with classical verification, where the holder answers random challenges, the optimal success for passing two independent verifications from one note is (3/4 + √2/8)ⁿ ≈ 0.927ⁿ. Aaronson and Christiano (arXiv:1203.4740) give a public-key scheme from hidden subspaces, secure relative to a classical oracle, where verification uses one test in the standard basis and one in the Hadamard basis.",
  analogy: "A note printed in invisible ink that only shows under one of two lamps, and the bank alone knows which lamp to use for each mark. A forger who shines the wrong lamp on a mark smudges it. With a hundred marks, the chance of copying all of them without smudging any is negligible.",
  useCases: [
    "Unforgeable tokens and credit cards whose security rests on physics rather than on materials",
    "One-time credentials that cannot be duplicated, even by their holder",
    "A teaching example of the no-cloning theorem and conjugate bases",
    "A research driver for quantum memories and public-key quantum cryptography",
  ],
  relatedTerms: [
    { slug: "no-cloning-theorem", term: "No-Cloning Theorem" },
    { slug: "bb84-protocol", term: "BB84 Protocol" },
    { slug: "quantum-memory", term: "Quantum Memory" },
    { slug: "quantum-key-distribution", term: "Quantum Key Distribution" },
    { slug: "hadamard-gate", term: "Hadamard Gate" },
    { slug: "measurement-collapse", term: "Measurement Collapse" },
    { slug: "blind-quantum-computing", term: "Blind Quantum Computing" },
  ],
  misconceptions: [
    "Quantum money is not cryptocurrency. Bitcoin and similar systems are classical ledgers; quantum money stores value in physical quantum states.",
    "Wiesner's scheme is not secure against every attack as originally stated. Molina, Vidick and Watrous point out that if the bank returns notes after checking them, an attacker with no note at all can succeed with probability 2⁻ⁿ per try; Aaronson and Christiano describe patching a major security hole in Wiesner's setting.",
    "No-cloning does not mean a counterfeiter always fails. It means copies cannot be perfect; the optimal attack still succeeds with probability (3/4) per qubit, so security needs many qubits.",
    "Quantum money is not ready for use. Bozzio et al. (2017) note that implementation had remained elusive because of the lack of quantum memories and practical verification techniques.",
  ],
  comparison: [
    "Private-key vs public-key quantum money: in Wiesner's scheme only the bank, which knows the bases, can verify; in public-key schemes such as Aaronson–Christiano, anyone can verify, at the cost of computational assumptions.",
    "Quantum money vs QKD: both use conjugate bases and no-cloning; QKD distributes a key between two parties, quantum money creates a token that one party holds and another verifies.",
    "Quantum verification vs classical verification: Wiesner's bank measures the qubits; in the classical-verification variant the holder measures and reports, and Molina et al. find the counterfeit bound rises to 0.927ⁿ, so more qubits are needed.",
    "Quantum money vs classical banknotes: classical notes are secure only while the technology to reproduce them is unavailable; a quantum note's security against copying comes from no-cloning.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed by", value: "Stephen Wiesner, 'Conjugate coding', SIGACT News 15(1), 1983" },
    { label: "Optimal simple counterfeit", value: "(3/4)ⁿ for n qubits, Molina–Vidick–Watrous 2012" },
    { label: "Classical-verification variant", value: "(3/4 + √2/8)ⁿ ≈ 0.927ⁿ" },
    { label: "Public-key scheme", value: "Hidden subspaces, Aaronson–Christiano, arXiv:1203.4740" },
    { label: "Experiment", value: "Classical-verification quantum money with weak coherent states, Bozzio et al., arXiv:1705.01428" },
  ],
  article: [
    {
      h: "Wiesner's scheme and why copying fails",
      p: [
        "Molina, Vidick and Watrous summarise the protocol: the bank generates a note of n qubits, each prepared uniformly at random in |0⟩, |1⟩, |+⟩ or |−⟩, and keeps that choice secret. To verify, it measures each qubit in the basis it used. An honest note passes every time.",
        "Consider one qubit. If a counterfeiter knew the basis, copying would be trivial: measure in that basis and prepare two copies. Not knowing it, the counterfeiter faces four states that are not all mutually orthogonal, and no physical operation copies all of them. A simple strategy is to guess a basis, measure and prepare two copies of the result. With probability ½ the guess is right and both copies pass; otherwise each copy passes with probability ½, so both pass with probability ¼. The total is ½ + ½ × ¼ = 5/8 per qubit.",
        "Cleverer strategies entangle the note with ancillas and do better, but not much. The semidefinite-programming analysis of Molina et al. shows the best possible per-qubit success is exactly 3/4, and that the best attack on n qubits succeeds with probability (3/4)ⁿ, so attacking qubits jointly does not help.",
      ],
      table: {
        head: ["Qubits per note n", "Optimal attack (3/4)ⁿ", "Measure-and-resend (5/8)ⁿ", "Classical-verification variant 0.927ⁿ"],
        rows: [
          ["10", "5.6 × 10⁻²", "9.1 × 10⁻³", "0.47"],
          ["20", "3.2 × 10⁻³", "8.3 × 10⁻⁵", "0.22"],
          ["50", "5.7 × 10⁻⁷", "6.2 × 10⁻¹¹", "2.2 × 10⁻²"],
          ["100", "3.2 × 10⁻¹³", "3.9 × 10⁻²¹", "5.0 × 10⁻⁴"],
        ],
        caption: "QuantumAtlas calculation. Bounds for the optimal and classical-verification cases are from Molina, Vidick and Watrous (arXiv:1202.4010).",
      },
    },
    {
      h: "Attacks through the bank, and public verification",
      p: [
        "The (3/4)ⁿ bound covers a counterfeiter who works offline with one note. Molina et al. stress that other attacks exist. If the bank verifies notes and hands them back, an attacker with no note can submit half of n Bell pairs: each qubit passes with probability ½, so the whole note passes with probability 2⁻ⁿ, and on success the attacker's other halves form a second valid note. They suggest the bank would charge a fee for verification or flag repeated failures.",
        "Aaronson and Christiano (arXiv:1203.4740) describe how their techniques patch a major hole in Wiesner's setting, giving a private-key scheme that allows unlimited verifications and stays unconditionally secure even against a counterfeiter who interacts adaptively with the bank.",
        "Their main contribution is public-key quantum money: a note anyone can verify, not only the bank. The note is a uniform superposition over a secret subspace of a vector space over GF(2), and verification is two tests, one in the standard basis and one in the Hadamard basis. Security rests on a classical hardness assumption about random multivariate polynomials. In the version where those polynomials are replaced by classical oracles, they prove unconditional security.",
      ],
    },
    {
      h: "From theory to an experiment",
      p: [
        "The main barrier is storage. A Wiesner note is only as durable as the qubits in it, and money must last months or years. Bozzio, Orieux, Trigo Vidarte, Zaquine, Kerenidis and Diamanti (arXiv:1705.01428) note that experimental implementation had remained elusive because of the lack of quantum memories and of practical verification.",
        "They implemented a version with classical verification, using polarisation-encoded weak coherent states and operating, in their words, under conditions compatible with state-of-the-art quantum memories. In this game the holder answers random challenges, and security needs the fraction of correct answers c to exceed a threshold: for the single-photon protocol, c > 7/8 = 0.875, which follows from the 3/4 cloning bound. With weak coherent pulses the threshold rises because multi-photon pulses leak information, and the paper derives working regimes accounting for detector efficiency, dark counts and unambiguous state discrimination attacks.",
        "So quantum money has moved from thought experiment to laboratory test, but a circulating quantum banknote still needs memories that hold a qubit for far longer than current devices. QuantumAtlas note: no deployed quantum money system was found in the sources opened for this entry.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Simulating the measure-and-resend attack",
      setup: "QuantumAtlas simulation: 200,000 single-qubit notes with random basis b and bit s. The counterfeiter guesses a basis g, measures, and prepares two copies of the outcome in basis g. The bank checks each copy in basis b.",
      steps: [
        "When g = b (probability ½), the counterfeiter learns s exactly and both copies pass.",
        "When g ≠ b, the outcome is random and each copy passes with probability ½; both pass with probability ¼.",
        "Theory: ½ × 1 + ½ × ¼ = 0.625.",
        "Simulation result: 0.6247.",
        "The optimal attack of Molina et al. reaches 0.75, so measure-and-resend is not optimal but already shows that copying is unreliable.",
      ],
      result: "Simple attacks succeed 62.5% per qubit; the best possible attack 75%. Over 100 qubits these become 3.9 × 10⁻²¹ and 3.2 × 10⁻¹³. QuantumAtlas simulation.",
    },
    {
      title: "How many qubits for a one-in-a-billion counterfeit chance?",
      setup: "Choose n so that the optimal attack succeeds with probability below 10⁻⁹.",
      steps: [
        "Need (3/4)ⁿ ≤ 10⁻⁹, so n ≥ 9 ln 10 / ln(4/3) = 20.72/0.2877 = 72.0. So n = 73.",
        "For the classical-verification variant, need 0.9268ⁿ ≤ 10⁻⁹: n ≥ 20.72/0.0760 = 272.6, so n = 273.",
        "The bank-interaction attack with Bell pairs succeeds with 2⁻ⁿ per try; at n = 73 that is 1.1 × 10⁻²², so offline cloning is the binding constraint.",
      ],
      result: "About 73 qubits suffice for Wiesner's scheme with quantum verification, about 273 with classical verification. QuantumAtlas calculation.",
    },
    {
      title: "The 7/8 threshold in the classical-verification game",
      setup: "In Bozzio et al.'s game, an honest holder answers each challenge correctly with probability c, and a cheater who tries to answer two independent challenges from one state succeeds per qubit with probability at most ε = 3/4. The paper states security needs c > (1 + ε)/2.",
      steps: [
        "(1 + 3/4)/2 = 7/8 = 0.875.",
        "Intuition: two honest holders would each be right with probability c, so a correct pair of answers on both challenges needs c to stay clearly above the cheater's guaranteed level.",
        "If the measured c is 0.90, the margin over 0.875 is 0.025; more margin allows shorter cards for the same security.",
        "The paper reports that a state purity below about 76% pushes c below the threshold for unambiguous-discrimination attacks in its weak-coherent-state analysis.",
      ],
      result: "Experimental quantum money lives or dies on keeping the honest success rate above 87.5%. QuantumAtlas calculation from the paper's formula.",
    },
  ],
  practice: [
    {
      q: "A Wiesner note has 40 qubits. What is the best counterfeiter's chance of making two notes that both pass?",
      a: "(3/4)⁴⁰ ≈ 1.0 × 10⁻⁵.",
    },
    {
      q: "Why can't the counterfeiter simply measure each qubit and copy the result?",
      a: "They do not know the basis. A wrong-basis measurement gives a random result and destroys the original state, so each copy passes only half the time in that case.",
    },
    {
      q: "What makes Aaronson–Christiano money 'public-key'?",
      a: "Anyone can verify a note using public information (the polynomials defining the hidden subspace), not just the bank that holds a secret.",
    },
    {
      q: "What does the bank keep secret in Wiesner's scheme?",
      a: "For each qubit, which basis (Z or X) it was prepared in and which of the two states in that basis was used.",
    },
    {
      q: "Why does quantum money need quantum memory?",
      a: "The note's value is stored in the qubits themselves. If they decohere before verification, genuine notes fail the bank's test.",
    },
  ],
  tryIt: [
    { label: "BB84 Quantum Key Lab: how Eve is caught", href: "/bb84-quantum-key-lab/how-eve-is-caught" },
    { label: "Dictionary: no-cloning theorem", href: "/dictionary/no-cloning-theorem" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
  ],
  sources: [
    {
      label: "Molina, Vidick and Watrous, Optimal counterfeiting attacks and generalizations for Wiesner's quantum money, arXiv:1202.4010",
      note: "arXiv abstract page and PDF opened 9 December 2026. Protocol summary, Theorem 1 ((3/4)ⁿ), classical-verification bound, Bell-pair attack via the bank, citation of Wiesner 1983.",
      href: "https://arxiv.org/abs/1202.4010",
    },
    {
      label: "Aaronson and Christiano, Quantum money from hidden subspaces, arXiv:1203.4740",
      note: "arXiv abstract page and PDF opened 9 December 2026. Public-key scheme, oracle security, patch for Wiesner's scheme.",
      href: "https://arxiv.org/abs/1203.4740",
    },
    {
      label: "Bozzio, Orieux, Trigo Vidarte, Zaquine, Kerenidis and Diamanti, Experimental investigation of practical unforgeable quantum money, arXiv:1705.01428",
      note: "arXiv abstract page and PDF opened 9 December 2026. Classical verification, 7/8 threshold, weak coherent states, purity limit.",
      href: "https://arxiv.org/abs/1705.01428",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Measure-and-resend simulation (200,000 trials), table of attack probabilities and qubit counts, computed with NumPy on 9 December 2026.",
    },
  ],
};
