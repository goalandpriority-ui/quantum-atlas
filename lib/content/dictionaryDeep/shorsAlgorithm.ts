import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed in Python on 8 Dec 2026.
export const shorsAlgorithm: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Factoring by finding a period",
      p: [
        "Shor's algorithm factors a whole number N in time that grows polynomially with the number of digits, where the best known classical methods take time that grows faster than any polynomial. Peter Shor published it in 1994. The same idea also computes discrete logarithms, so it breaks RSA, Diffie–Hellman and elliptic-curve cryptography once a large enough error-corrected quantum computer exists.",
        "The algorithm has a classical shell and a quantum core. The shell turns factoring into a different question: for a randomly chosen a, what is the smallest r with a^r ≡ 1 (mod N)? That r is the order, or period, of a. The quantum core answers that question by putting the function x → a^x mod N into superposition and using the quantum Fourier transform to read off its period. Everything else, choosing a, checking the answer and extracting factors with a greatest-common-divisor calculation, runs on an ordinary computer.",
        "The QuantumAtlas algorithm page, lesson and two labs work through N = 15 and N = 21 in detail. This entry uses a different number, N = 91, and focuses on the parts that are easy to skip: why a random a usually works, how continued fractions turn a measurement into r, and what the cost estimates for real key sizes say.",
      ],
      formula: [
        "order:  smallest r > 0 with a^r ≡ 1 (mod N)",
        "if r is even and a^(r/2) ≢ −1 (mod N):  factors = gcd(a^(r/2) ± 1, N)",
        "measurement:  y ≈ k·Q/r for random k, with Q = 2^(2n) for an n-bit N",
        "recover r:  continued-fraction expansion of y/Q",
      ],
    },
    {
      h: "What the quantum part actually does",
      list: [
        "Prepare a counting register of about 2n qubits in uniform superposition, where n is the bit length of N.",
        "Compute a^x mod N into a second register of n qubits. This modular exponentiation is by far the most expensive step, using most of the gates.",
        "Apply the inverse quantum Fourier transform to the counting register. The values of x that share the same output are spaced r apart, and the transform turns that spacing into peaks near multiples of Q/r.",
        "Measure the counting register and pass the result to the classical post-processing.",
        "Repeat a few times if the result is k = 0, if k and r share a factor, or if the a chosen was unlucky.",
      ],
    },
    {
      h: "Cost for real key sizes",
      table: {
        head: ["Estimate", "Target", "Reported resources"],
        rows: [
          ["Gidney and Ekerå (2019)", "RSA-2048", "About 20 million noisy qubits, about 8 hours (see research page)"],
          ["Gidney (2025)", "RSA-2048", "Fewer than 1 million noisy qubits, under a week, assuming 0.1% gate error and a 1 µs cycle (see research page)"],
          ["Largest honest demonstrations", "Small numbers such as 15 and 21", "Often compiled with knowledge of the answer, so not evidence of scalable factoring (Smolin, Smith and Vargo)"],
        ],
        caption: "Resource estimates assume error-corrected machines that do not exist yet. They are not forecasts of when such machines will be built.",
      },
    },
    {
      h: "Common misunderstandings",
      list: [
        "Shor's algorithm does not try all factors at once. Its speed comes from interference in the Fourier transform, which makes wrong periods cancel.",
        "It does not break symmetric ciphers such as AES or hash functions; Grover's algorithm gives only a square-root speedup against those.",
        "A demonstration that factors 15 says almost nothing about RSA-2048. The engineering problem is millions of physical qubits running error correction for hours.",
        "Post-quantum cryptography does not depend on Shor's algorithm being impossible; it depends on new problems, such as lattice problems, for which no fast quantum algorithm is known.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Factoring 91 with a = 3",
      setup: "N = 91. Choose a = 3, which shares no factor with 91.",
      steps: [
        "Powers of 3 mod 91: 3, 9, 27, 81, 61, 1. So r = 6",
        "r is even; 3³ = 27, and 27 ≢ −1 (that would be 90)",
        "gcd(27 − 1, 91) = gcd(26, 91) = 13; gcd(27 + 1, 91) = gcd(28, 91) = 7",
      ],
      result: "91 = 7 × 13. The quantum computer's only job was to find r = 6; the rest is school arithmetic.",
    },
    {
      title: "From a measurement to the period",
      setup: "For a 7-bit N such as 91, use Q = 2¹⁴ = 16,384. Suppose the counting register returns y = 13,653.",
      steps: [
        "y/Q = 13,653 / 16,384 ≈ 0.833313",
        "The continued-fraction expansion gives the convergent 5/6, the best fraction with denominator below 91",
        "Candidate r = 6; check classically that 3⁶ ≡ 1 (mod 91)",
      ],
      result: "The measured value was close to 5 × 16,384 / 6. The 2n-qubit counting register is what makes the nearest fraction unique.",
    },
    {
      title: "How often a random a works",
      setup: "For N = 91, test every a from 2 to 90 that shares no factor with 91.",
      steps: [
        "71 such values of a",
        "54 of them have even order r with a^(r/2) ≢ −1 (mod 91)",
        "Success fraction: 54/71 ≈ 76%",
      ],
      result: "Theory guarantees at least one half for any N with two distinct odd prime factors, so a few random choices are enough. Unlucky choices are caught by the classical check and simply retried.",
    },
  ],
  practice: [
    { q: "What does the quantum part of Shor's algorithm compute?", a: "The order r of a modulo N." },
    { q: "For N = 15 and a = 4, find r and say whether it gives factors.", a: "4² = 16 ≡ 1, so r = 2; 4¹ = 4, and gcd(3, 15) = 3, gcd(5, 15) = 5." },
    { q: "Which step uses most of the gates?", a: "Modular exponentiation, computing a^x mod N." },
    { q: "Does Shor's algorithm threaten AES-256?", a: "No. Symmetric ciphers face only Grover's square-root speedup." },
    { q: "Why is a counting register of about 2n qubits used?", a: "So the measured fraction is close enough to k/r for continued fractions to recover r uniquely." },
  ],
  tryIt: [
    { label: "Algorithm: Shor's algorithm", href: "/algorithms/shors-algorithm" },
    { label: "Lesson: Shor's algorithm", href: "/learn/shors-algorithm" },
    { label: "Shor's Algorithm Lab", href: "/shors-algorithm-lab" },
    { label: "Shor Resource Lab", href: "/shor-resource-lab" },
    { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" },
  ],
  sources: [
    { label: "J. A. Smolin, G. Smith and A. Vargo, “Pretending to factor large numbers on a quantum computer”, arXiv:1301.7007 (published in Nature as “Oversimplifying quantum factoring”, 2013)", note: "Opened 12 Dec 2026. Earlier experiments factored 15 and 21; the authors show that compiling the circuit with knowledge of the answer lets even very large numbers be ‘factored’ trivially, and that all previous experiments benefited from this to varying degrees.", href: "https://arxiv.org/abs/1301.7007" },
    { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer” (1997)", note: "", href: "/research/shor-prime-factorization-1997" },
    { label: "C. Gidney and M. Ekerå (2019)", note: "", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
    { label: "C. Gidney, “How to factor 2048 bit RSA integers with less than a million noisy qubits” (2025)", note: "", href: "/research/gidney-rsa-million-qubits-2025" },
    { label: "QuantumAtlas worked-example check", note: "Orders, gcds, continued fraction and the 54/71 count recomputed in Python on 8 December 2026." },
  ],
};
