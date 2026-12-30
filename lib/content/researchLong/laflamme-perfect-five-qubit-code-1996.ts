import type { ResearchLong } from "../researchTypes";

export const laflammePerfectFiveQubitCode1996Long: ResearchLong = {
  background: [
    "In 1995 it was not obvious that a quantum computer could be protected from noise at all. Classical error correction copies bits and compares them, but an unknown quantum state cannot be copied, and measuring a qubit to check it destroys the superposition being protected. Errors are also continuous: a qubit can drift by a small angle rather than flip cleanly. The paper’s first references show the setting it was written in: Shor’s factoring algorithm, Unruh’s 1995 paper in Physical Review A, and a 1995 Science paper by Chuang, Laflamme, Shor and Zurek.",
    "Peter Shor’s nine-qubit code of 1995 answered the main worry. It spread one qubit over nine in a way that let any error on a single qubit be found and undone without learning the stored state. Around the turn of 1996 Steane, and separately Calderbank and Shor, posted seven-qubit codes. Laflamme and colleagues cite all three and make a pointed remark about them: they use more qubits than a single-error code strictly needs, so in the authors’ word they are not perfect.",
    "That raised a counting question. If you want to correct any error on one of n qubits, how small can n be? Each qubit can suffer a bit flip, a sign flip or both, so there are 3n single-qubit errors plus the case of no error. A decoder must be able to tell these apart for both logical states. The question had a definite answer only if someone could build a code that hit the count exactly, and that is what the paper set out to do.",
    "The authors came at it from a physics angle rather than a coding-theory one. Their reference list leans on decoherence and on quantum computing hardware, citing Zurek’s 1991 Physics Today article, the Cirac–Zoller ion-trap proposal of 1995 and a January 1996 preprint by Miquel, Paz and Perazzo, rather than on coding theory beyond the MacWilliams–Sloane textbook. The paper models the environment as touching one qubit at a time and asks what conditions the two encoded states must satisfy for every such touch to be reversible.",
  ],
  whatTheyDid: [
    "First they wrote down the effect of a general interaction between one qubit and its surroundings. Whatever the environment does, its action on qubit k can be split into four parts: nothing, a sign flip (σz), a bit flip (σx), or both (−iσy). The paper labels these S_k, B_k and BS_k. If the decoder can undo each of the four for every qubit, it can undo any mixture of them, because the error is a linear combination of the four.",
    "Next they set the requirement: the no-error state and all 3n damaged versions must land in mutually orthogonal two-dimensional subspaces, one subspace per case, each holding a copy of the logical qubit. That needs 2(3n + 1) dimensions inside the 2ⁿ available, which is the paper’s Eq. (4). The authors check that Shor’s nine and Steane’s seven qubits satisfy it and note that five is the smallest n for which it holds, with no room to spare: 2 × 16 = 32 = 2⁵.",
    "Then they searched for codewords. They wrote each logical state as a sum over eight five-qubit basis states, grouped as three-qubit pieces such as |000⟩ ± |111⟩ attached to two-qubit tails, and solved for the signs that make all the orthogonality conditions hold. The paper reports that once the set of basis states is fixed, the pattern of signs is the only freedom left, and that no solution exists with all amplitudes positive. The resulting codewords are its Eq. (6).",
    "Finally they built a circuit. An encoding network of controlled-NOT gates, a Hadamard-type rotation and conditional phase gates takes the input qubit α|0⟩ + β|1⟩ and four qubits in |0⟩ to the encoded state. The decoder is the same network run in reverse. After decoding, the four extra qubits hold a four-bit pattern that names the error, and the first qubit holds the original state up to a bit flip, a sign flip or both, which a final gate removes.",
  ],
  results: [
    "The main result is the code itself: two orthogonal five-qubit states that protect one qubit against any error on any one of the five qubits. This page checked the claim numerically from Eq. (6). Applying the identity and the 15 single-qubit Pauli errors to both codewords gives 32 vectors, and they form an orthonormal basis of the whole 32-dimensional space, which is exactly what perfect means here.",
    "The second result is the bound. The counting condition 2(3n + 1) ≤ 2ⁿ fails at n = 3 (20 against 8) and n = 4 (26 against 16) and first holds at n = 5, where it is an equality. The paper states that five is the minimum. Its footnote is careful about what the counting covers: orthogonality is sufficient for a code to work but not necessary, and the authors say that letting different errors share a subspace does not, as far as they could see, allow fewer than five qubits.",
    "The third result is the decoding table. Each of the 16 four-bit outcomes of the measured qubits matches one case, for example 1010 for a sign flip on qubit 3 and 1011 for a bit flip on qubit 4, and the table lists what state the first qubit is left in. The caption states that five different operations made of bit and sign flips restore the input, and a footnote adds that the last gate can be skipped by redefining which states count as logical 0 and 1.",
    "The paper also gives a short estimate of the benefit. If p is the probability of an error on one qubit and the restriction to at most one error is lifted, the fidelity of the encoded qubit becomes 1 − cp² plus higher terms for some constant c, compared with 1 − p for a bare qubit. The paper does not compute c. On this page a worked example with amplitude damping, and a table for damping on all five qubits, put numbers on that comparison.",
  ],
  limitations: [
    "The paper assumes the encoder, the decoder and the final correction are perfect. Every gate in a real network can fail, and a fault in the decoding circuit can spread one error into several. The paper does not discuss this, and making error correction itself tolerant of faults was the subject of later work, beginning in the same year with DiVincenzo and Shor’s fault-tolerant procedure for the five-qubit code.",
    "The decoder in the paper undoes the encoding to read the syndrome. That returns the information to one bare qubit at the end of each round, where it is unprotected, so the scheme is a demonstration of a code rather than a recipe for a memory that keeps running. Later stabilizer methods measure the checks with extra qubits while the data stay encoded.",
    "The minimality argument covers codes in which every error goes to its own orthogonal subspace. For codes where different errors may act the same way on the code, called degenerate codes, the paper offers only a footnote. A proof that five qubits is the minimum for every single-error-correcting code came two months later, in Knill and Laflamme’s theory of codes. The paper also gives no general way to find codewords; the authors say the structure behind the signs lay beyond their understanding.",
    "The code corrects one error and no more. Any two simultaneous errors are misread, because a perfect code has no spare syndromes left over. The fidelity estimate 1 − cp² is stated without a value for c or a full noise model, so the paper does not say at what physical error rate the code starts to help.",
  ],
  legacy: [
    "The five-qubit code was found twice in the same spring. Bennett, DiVincenzo, Smolin and Wootters posted a five-qubit single-error-correcting code on 23 April 1996 as part of a paper linking error correction to entanglement purification, and Ekert and Macchiavello had posted the quantum Hamming bound on 29 February, two days after this paper. Within two months Knill and Laflamme gave general conditions for any code and proved the five-qubit minimum, and Gottesman built an infinite family of single-error codes that reach the Hamming bound’s limit on the number of encoded qubits.",
    "In the stabilizer language that Gottesman and others developed in 1996 and 1997, the code is the [[5, 1, 3]] code: five qubits, one logical qubit, distance 3. The version usually printed today has four checks that are cyclic shifts of XZZXI, which does not appear in this paper. The codewords of Eq. (6) are fixed by a different set of checks, worked out on this page, but they have the same counts: 15 checks of weight 4 and logical operators of minimum weight 3.",
    "Experiments followed once small processors existed. Knill, Laflamme, Martinez and Negrevergne ran the encoding, decoding and correction on five nuclear spins in 2001. Gong and colleagues reported a superconducting five-qubit implementation in a 2019 preprint, and Abobeih and colleagues ran the code fault-tolerantly on spins in diamond, with seven qubits in all, in work posted in 2021. Large-scale plans now favour the surface code and newer low-density codes, and the five-qubit code is mainly a teaching example and a test case for small devices.",
  ],
  keyNumbers: [
    { label: "Qubits used", value: "5 physical qubits for 1 logical qubit (the paper)" },
    { label: "Counting condition", value: "2(3n + 1) ≤ 2ⁿ, Eq. (4) of the paper" },
    { label: "Saturation at n = 5", value: "2 × 16 = 32 = 2⁵ (the paper)" },
    { label: "Cases the decoder separates", value: "16: no error plus 15 single-qubit errors (the paper)" },
    { label: "Basis states in each codeword", value: "8, each with amplitude ±1/(2√2) (Eq. 6; normalisation computed for this page)" },
    { label: "Distinct fixing operations", value: "5, made of bit and sign flips (Table 1 caption)" },
    { label: "Fidelity with correction", value: "1 − cp² + … against 1 − p bare, c not given (the paper)" },
    { label: "Damping break-even", value: "γ ≈ 0.264 for damping on all five qubits with perfect checks (computed for this page)" },
    { label: "arXiv submission", value: "27 February 1996, 4 pages (arXiv listing)" },
  ],
  howToRead: [
    "The paper is four pages and can be read in one sitting. Start with Eq. (2) and (3), which turn an arbitrary interaction with the environment into the four outcomes I, σx, σz and σy on one qubit, and then Eq. (4), the counting condition. Those three equations carry the main idea. Then read Eq. (6) slowly with a pencil: write out the eight basis states of each codeword and check by hand that the two are orthogonal.",
    "The notation is older than today’s. Errors are named B_k (bit flip on qubit k), S_k (sign flip) and BS_k (both), not X_k, Z_k and Y_k, and there are no stabilizers or [[n, k, d]] labels. The three-qubit pieces |b₁⟩ to |b₈⟩ are left unnormalised. Figure 1 shows the encoding and decoding networks, with open and filled circles meaning control on 0 and on 1, and Table 1 lists the syndromes, though several of its state entries could not be read in the arXiv text used for this page.",
    "After the paper, read Knill and Laflamme’s theory of codes for the general conditions and the proof of minimality, and Gottesman’s thesis or Terhal’s 2015 review for the stabilizer view of the same code. The Bennett, DiVincenzo, Smolin and Wootters paper is worth reading alongside for a second route to five qubits.",
  ],
  faq: [
    {
      q: "Why is it called a perfect code?",
      a: "Because it uses every dimension available. Five qubits give 32 dimensions; one logical qubit needs 2 of them for each of 16 cases (no error and 15 single-qubit errors), which is also 32. Nothing is left over, just as in a perfect classical code every possible received word is within one error of exactly one codeword.",
    },
    {
      q: "Who discovered the five-qubit code first?",
      a: "Laflamme, Miquel, Paz and Zurek posted this paper on 27 February 1996. Bennett, DiVincenzo, Smolin and Wootters posted a five-qubit single-error-correcting code independently on 23 April 1996 inside a longer paper on entanglement purification. Both are usually credited.",
    },
    {
      q: "Is this the same as the code with checks XZZXI?",
      a: "It is a code with the same parameters, [[5, 1, 3]], but the paper writes it as explicit codewords, not as cyclic checks. This page found the checks that fix the paper’s codewords: IZZZZ, IXXYY, XXIXZ and ZZXXI, all with sign +1. Like the cyclic form, they generate 15 non-trivial checks, all of weight 4.",
    },
    {
      q: "Did the paper prove that five qubits is the minimum for every code?",
      a: "It proved it for codes where each error maps the code to its own orthogonal subspace. A footnote says degenerate codes did not seem to beat five. Knill and Laflamme’s paper of April 1996 gave a separate argument that five is the minimum for any code correcting one error.",
    },
    {
      q: "Can the five-qubit code correct two errors?",
      a: "No. It has distance 3, so it corrects one error. Because it is perfect, every syndrome is already assigned to a single error, and two errors produce a syndrome that points to the wrong correction.",
    },
    {
      q: "Does it work for errors that are not clean bit or sign flips?",
      a: "Yes, as long as the error touches one qubit. Any single-qubit error is a combination of I, X, Y and Z, and the syndrome measurement picks one of them. In the worked example on this page, amplitude damping of strength 0.2 on one qubit is corrected with fidelity exactly 1.",
    },
    {
      q: "Has the five-qubit code been run on real hardware?",
      a: "Yes. Knill and colleagues used five nuclear spins in crotonic acid (NMR) in 2001, Gong and colleagues used superconducting qubits in a 2019 preprint, and Abobeih and colleagues ran a fault-tolerant version on spins in diamond in work posted in 2021.",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "entanglement-purification"],
  relatedHardware: [],
  relatedTerms: ["five-qubit-code", "quantum-hamming-bound", "stabilizer-code", "code-distance", "syndrome-measurement"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "repetition-code-and-steane-code", title: "The Repetition Code and the Steane Code" },
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
  ],
  relatedPapers: [
    "shor-error-correcting-code-1995",
    "steane-error-correcting-codes-1996",
    "bennett-divincenzo-smolin-wootters-mixed-state-entanglement-1996",
    "knill-laflamme-theory-of-codes-1997",
    "gottesman-stabilizer-codes-thesis-1997",
  ],
};
