import type { DeepProfile } from "../deepTypes";

export const shorsAlgorithm: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What Shor actually proved in the original paper",
      body: [
        "Peter Shor's 1994 result is often summarised as 'quantum computers break encryption'. The paper itself is more precise. Its title is 'Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer', and the arXiv record (quant-ph/9508027) lists the journal DOI 10.1137/S0097539795293172. The abstract states that efficient randomized algorithms are given for these two problems on a hypothetical quantum computer, and that the number of steps is polynomial in the input size, for example the number of digits of the integer to be factored.",
        "Two words in that description matter. 'Randomized' means the algorithm can fail on a given run and has to be repeated, which is why the classical post-processing step has a retry loop. 'Hypothetical' is the 1990s wording for a machine nobody had built. The paper is a proof about what such a machine could do, not a description of something that existed.",
        "The page does not state a precise big-O bound in its summary, so this site does not quote one from the abstract. The commonly taught cost is roughly cubic in the number of bits of the number being factored, but if you need an exact figure for a particular implementation, read the paper or a recent resource-estimation paper rather than relying on a textbook shorthand.",
      ],
    },
    {
      heading: "The two halves: a classical reduction and a quantum period finder",
      body: [
        "Shor's algorithm is a hybrid. The hard part of factoring a number N is turned, by classical number theory, into a different problem: finding the period r of the function f(x) = a^x mod N for a randomly chosen a that shares no factor with N. If r turns out to be even and a^(r/2) is not congruent to -1 mod N, then taking the greatest common divisor of a^(r/2) - 1 and N gives a non-trivial factor. If those conditions fail, you pick a new a and try again.",
        "Only the period-finding step is quantum. The machine prepares a superposition over many values of x, computes f(x) into a second register, and then applies the quantum Fourier transform to the first register. Measuring it gives a value that, with good probability, is close to a multiple of 2^n / r, from which a classical continued-fraction calculation recovers r.",
        "This split explains why the algorithm is not 'magic factoring'. The quantum computer does one specific job, extracting a hidden period through interference, and everything else runs on an ordinary computer. It also explains why the same idea generalises: Kitaev's paper 'Quantum measurements and the Abelian Stabilizer Problem' describes a polynomial-time quantum algorithm for the Abelian stabilizer problem, which includes factoring and the discrete logarithm, using a procedure for measuring an eigenvalue of a unitary operator.",
      ],
      bullets: [
        "Classical step 1: pick a, check gcd(a, N). A lucky common factor ends the run immediately.",
        "Quantum step: find the period r of a^x mod N using superposition, modular exponentiation and the quantum Fourier transform.",
        "Classical step 2: turn the measured value into r with continued fractions, then compute gcds to extract a factor.",
        "Failure cases (odd r, trivial square root) are handled by repeating with a different a.",
      ],
    },
    {
      heading: "Why the speedup is real, and why it is narrow",
      body: [
        "The best known classical factoring methods are sub-exponential but super-polynomial. Shor's algorithm is polynomial. That gap is why the algorithm matters for cryptography: RSA and finite-field Diffie-Hellman rely on factoring or discrete logarithms being hard, and elliptic-curve schemes rely on a related discrete-logarithm problem. A large, error-corrected quantum computer running Shor-type algorithms would break these schemes.",
        "The speedup is narrow because it depends on hidden structure. Factoring has a periodic structure that interference can expose. Most problems do not, which is why Shor's result did not turn into a general rule that quantum computers are exponentially faster. Symmetric ciphers such as AES are not attacked by Shor's algorithm, and hash functions are not either. The relevant quantum attack on those is Grover-style search, which gives a quadratic rather than exponential gain.",
      ],
    },
    {
      heading: "How many qubits does breaking RSA-2048 need?",
      body: [
        "This is the question with the most misleading answers online. The number depends entirely on assumptions about error rates, error-correcting codes and runtime, so published estimates have moved a lot. In May 2025 Craig Gidney of Google Quantum AI published a paper (arXiv 2505.15917) estimating that RSA-2048 could be factored with fewer than a million noisy qubits in under a week, a large reduction from his own 2019 estimate. The paper's headline is a statement about estimated resources on an assumed hardware model, not about a machine that exists.",
        "Today's largest devices have hundreds to low thousands of physical qubits and, as far as this site's sources show, no machine has run Shor's algorithm on a number of cryptographic size. The small demonstrations that exist factor tiny numbers such as 15 or 21, and several of them rely on circuit simplifications that use knowledge of the answer, so they should not be read as scalable factoring. When you see a headline about 'breaking RSA', check whether it is a resource estimate, a toy demonstration, or a claim that a real 2048-bit key was factored. The last of these has not happened.",
      ],
      bullets: [
        "Resource estimate (paper): fewer than 1 million noisy qubits, under a week, for RSA-2048, under stated hardware assumptions.",
        "Demonstrations (experiment): very small numbers, often with simplified circuits.",
        "Cryptographically relevant factoring (real key): not demonstrated as of the date this page was checked.",
      ],
    },
    {
      heading: "What this means for security planning",
      body: [
        "Because encrypted data can be recorded now and decrypted later, the practical response has been to migrate to post-quantum cryptography, meaning classical algorithms believed to resist quantum attack, rather than to wait for a working machine. This is a standards and engineering problem and does not require a quantum computer at all. If you are building something that must stay secret for many years, the migration timeline matters more than any single qubit-count headline.",
        "For learners, the best way to understand Shor is to separate three things that are often blurred together: the algorithm (a proven mathematical result), the resource estimate (an engineering projection that keeps changing), and the hardware (still far from the required scale). Each has a different level of certainty.",
      ],
    },
  ],
  refs: [
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv (P. W. Shor)", note: "Opened. Source for the title, DOI and the polynomial-time statement." },
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/abs/quant-ph/9511026", publisher: "arXiv (A. Yu. Kitaev)", note: "Opened. Source for the generalisation to the Abelian stabilizer problem." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "arXiv (C. Gidney, 2025)", note: "Opened earlier in this research. Source for the under-a-million-qubits, under-a-week estimate." },
  ],
};
