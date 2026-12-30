import type { ResearchPaper } from "../researchTypes";

export const brakerskiCryptographicTestOfQuantumness2018: ResearchPaper = {
  slug: "brakerski-cryptographic-test-of-quantumness-2018",
  title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device",
  authors: "Zvika Brakerski, Paul Christiano, Urmila Mahadev, Umesh Vazirani, Thomas Vidick",
  institution: "Weizmann Institute of Science; UC Berkeley; California Institute of Technology",
  date: "2021 (conference version 2018)",
  category: "theory",
  difficulty: 4,
  plainSummary: "Five theorists showed how an ordinary classical computer can check that one remote device is genuinely quantum, and can collect random bits from it that the device’s maker could not have predicted. The checks rest on a two-to-one function built from the learning with errors lattice problem, which the verifier can invert with a secret key and nobody else can.",
  keyFindings: [
    "A classical verifier and a single untrusted quantum device suffice: no second device, no spacelike separation as in a Bell test, and no quantum memory for the verifier.",
    "Each round asks for either a preimage of a value y or a string d satisfying an equation tied to both preimages; a quantum device can answer either, a classical one not both.",
    "The new ingredient is a trapdoor claw-free function family with an adaptive hardcore bit, built and proved secure from learning with errors.",
    "Repeating rounds and testing a small fraction certifies min-entropy proportional to the number of rounds N, which an extractor turns into Ω(N) nearly uniform bits from a short seed.",
    "The authors estimated about 2,000 qubits for 50 bits of security with standard LWE parameters, and hoped for 200 to 500.",
  ],
  realWorldImpact: "The paper turned “is this machine really quantum?” into a check a laptop can run, assuming only a lattice problem that post-quantum cryptography already relies on. Its function family became the standard tool for single-device verification and for later, simpler tests. Small instances have run on trapped-ion machines, but no run has yet been large enough that a classical computer could not pass the same test.",
  technicalAbstract: "The authors study a setting with one polynomial-time quantum device and a polynomial-time classical verifier who share no trust. They give two protocols. The first lets the verifier check that the device is quantum. The second lets the verifier extract randomness from the device that is certified to be unpredictable, even to whoever built it. Both protocols use a new primitive: a family of trapdoor claw-free functions that remains secure against quantum attackers and has an adaptive hardcore bit property. The authors construct such a family from the learning with errors problem and prove its security under the assumption that learning with errors is hard for quantum computers.",
  venue: "Journal of the ACM, volume 68, issue 5, article 31 (2021); conference version in the 2018 IEEE 59th Annual Symposium on Foundations of Computer Science (FOCS), pages 320–331",
  arxiv: "1804.00640",
  reference: "Brakerski, Z., Christiano, P., Mahadev, U., Vazirani, U., & Vidick, T. (2021). A cryptographic test of quantumness and certifiable randomness from a single quantum device. Journal of the ACM, 68(5), article 31. DOI 10.1145/3441309. Conference version: FOCS 2018, pages 320–331, DOI 10.1109/FOCS.2018.00038. arXiv:1804.00640.",
  lastUpdated: "December 29, 2026",
};
