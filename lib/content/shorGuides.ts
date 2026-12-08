export const SHOR_REVIEWED = "December 2026";

export type SSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "bases15" | "powers" | "peaks15" | "cf21" | "success" | "shots" | "counting" | "scale";
};

export type ShorGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: SSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer” (SIAM J. Comput. 1997, arXiv:quant-ph/9508027)", note: "The original paper.", href: "/research/shor-prime-factorization-1997" },
  { label: "M. Nielsen and I. Chuang, Quantum Computation and Quantum Information, chapter 5", note: "The standard textbook account of the quantum Fourier transform, phase estimation, order finding and continued fractions." },
  { label: "C. Gidney and M. Ekerå (2021), “How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits”", note: "The 2019 resource estimate quoted in the tables.", href: "/research/gidney-ekera-rsa-20-million-qubits-2019" },
  { label: "C. Gidney (2025), “How to factor 2048 bit RSA integers with less than a million noisy qubits”", note: "The 2025 estimate quoted in the tables.", href: "/research/gidney-rsa-million-qubits-2025" },
  { label: "Algorithm page: Shor’s algorithm", note: "A shorter overview on this site.", href: "/algorithms/shors-algorithm" },
];

export const guides: ShorGuide[] = [
  {
    slug: "what-shors-algorithm-does",
    title: "What Shor’s algorithm does, in plain steps",
    summary: "Most of Shor’s algorithm is ordinary arithmetic. One step needs a quantum computer. Here is the split.",
    minutes: 8,
    sections: [
      {
        h: "The goal",
        p: [
          "Given a large number N that is the product of two primes, find those primes. Classical computers have no known method that stays fast as N grows, and the security of RSA rests on that. Shor’s algorithm (1994, published in full in 1997) is a method that a large enough quantum computer could run in a number of steps that grows polynomially with the number of digits of N.",
          "The trick is that it does not attack factoring head on. It turns factoring into a different problem, finding the period of a repeating sequence, and the quantum computer solves that problem.",
        ],
      },
      {
        h: "The five steps",
        list: [
          "Pick a number a between 2 and N−1 at random.",
          "Compute gcd(a, N). If it is more than 1, you already have a factor and you are done. This is rare for large N.",
          "Find the period r of the sequence a^x mod N, meaning the smallest r > 0 with a^r ≡ 1 (mod N). This is the quantum step.",
          "If r is even and a^(r/2) is not ≡ −1 (mod N), compute gcd(a^(r/2) − 1, N) and gcd(a^(r/2) + 1, N). These are factors of N.",
          "If r is odd or a^(r/2) ≡ −1, pick another a and try again.",
        ],
        callout: "Only step 3 is quantum. Steps 1, 2, 4 and 5 run on an ordinary computer, and the Factor tab of the lab shows each of them.",
      },
      {
        h: "Why the period gives factors",
        p: ["If a^r ≡ 1 (mod N) and r = 2k is even, then (a^k − 1)(a^k + 1) is a multiple of N. N does not divide either bracket on its own (that is what the two failure cases rule out), so the prime factors of N are split between the two brackets, and gcd pulls them apart."],
        formula: ["a^r ≡ 1 (mod N)", "(a^(r/2) − 1)(a^(r/2) + 1) ≡ 0 (mod N)"],
      },
      {
        h: "Where the speed-up lives",
        p: [
          "Finding r by brute force means computing a^1, a^2, … until you reach 1. For a 2048-bit N that is astronomically many steps. A quantum computer prepares a superposition over many exponents x at once, and the quantum Fourier transform turns the hidden repetition into sharp measurement peaks. The next guides show how.",
        ],
      },
    ],
    tryIt: [{ label: "Factor tab: follow the steps for N = 15", href: "/shors-algorithm-lab" }, { label: "Algorithm page: Shor’s algorithm", href: "/algorithms/shors-algorithm" }],
    faq: [
      { q: "Does Shor’s algorithm try every factor at once?", a: "No. It finds the period of a^x mod N, and the factors come from that period by ordinary arithmetic. Interference, not parallel trial, produces the answer." },
      { q: "Is the algorithm certain to work?", a: "No. Each run succeeds with a fixed chance, and a failed run is repeated. The Success guide shows the numbers for small N." },
      { q: "Why must N be odd and not a prime power?", a: "Even numbers are trivial to factor by hand, and prime powers can be handled by a classical root-finding step before Shor starts. The lab only offers N that are odd and not prime powers." },
    ],
    related: ["order-finding-and-periods", "shor-worked-example-n-15"],
  },
  {
    slug: "order-finding-and-periods",
    title: "Order finding: periods of a^x mod N",
    summary: "The sequence a^x mod N always repeats. Its period is the number Shor’s algorithm needs.",
    minutes: 7,
    sections: [
      {
        h: "The sequence repeats",
        p: [
          "Take a coprime to N and compute a^0, a^1, a^2 … mod N. There are only finitely many residues, so the sequence must revisit one, and from then on it cycles. When a is coprime to N it cycles back to 1, so the whole sequence is periodic from the start. The smallest r with a^r ≡ 1 is called the order of a modulo N.",
        ],
        table: "powers",
      },
      {
        h: "Different a, different order",
        p: ["In the table, 2 has order 4 and 7 has order 4, while 14 (which is −1 mod 15) has order 2. For N = 15 no a has order above 4, so the sequences are short. For a 2048-bit N the order can be astronomically large, which is why the classical method of walking the sequence fails."],
      },
      {
        h: "What the lab does for every a",
        p: ["Here is the whole set for N = 15. Six values of a share a factor with 15 and are lucky. Of the seven coprime values, one (14) has a^(r/2) ≡ −1, and six give the factors 3 and 5."],
        table: "bases15",
      },
      {
        h: "The hard part is size, not idea",
        p: ["For tiny N a loop finds r instantly, and the lab does that to draw the answer line. The point of the quantum step is that its cost grows only polynomially with the number of bits of N, while the loop’s cost grows exponentially with them."],
      },
    ],
    tryIt: [{ label: "Factor tab: see the powers of a", href: "/shors-algorithm-lab" }, { label: "Which a works? tab", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "What does coprime mean here?", a: "That gcd(a, N) = 1. Only then does a^x mod N return to 1." },
      { q: "Is the order the same as the period?", a: "Yes, for coprime a. The period of the sequence a^x mod N is the order of a modulo N." },
      { q: "Can the order be larger than N?", a: "No. It divides the number of integers below N that are coprime to N, so it is always smaller than N." },
    ],
    related: ["what-shors-algorithm-does", "why-the-fourier-transform-finds-the-period"],
  },
  {
    slug: "why-the-fourier-transform-finds-the-period",
    title: "Why the quantum Fourier transform reveals the period",
    summary: "How a superposition and a Fourier transform turn a hidden period r into peaks at multiples of Q/r.",
    minutes: 10,
    sections: [
      {
        h: "The circuit in words",
        list: [
          "A counting register of t qubits is put into an equal superposition of all x from 0 to Q−1, where Q = 2^t.",
          "A work register is set to a^x mod N, computed for all x in superposition (modular exponentiation).",
          "The work register is measured. The counting register now holds only those x that give the measured value. Those x are spaced r apart: x₀, x₀ + r, x₀ + 2r, …",
          "The quantum Fourier transform is applied to the counting register, and it is measured. The outcome y is almost always close to a multiple of Q/r.",
        ],
      },
      {
        h: "Interference does the work",
        p: [
          "A regular comb of amplitudes spaced r apart has a Fourier transform that is also a comb, spaced Q/r apart. Amplitudes at the comb positions add up, and amplitudes elsewhere cancel. The starting offset x₀ changes only a phase, so it does not move the peaks. That is why the unknown x₀ left over from measuring the work register does not matter.",
        ],
        formula: ["P(y) = (1/Q²) · Σ over x₀ of | Σ_k e^(2πi · y · r · k / Q) |²"],
      },
      {
        h: "The actual distribution for N = 15",
        p: ["Here r = 4 and Q = 256 divides evenly, so all the weight lands exactly on 0, 64, 128 and 192, a quarter each. The lab computes this distribution exactly, from the formula above, and checks it against a direct Fourier-transform calculation."],
        table: "peaks15",
      },
      {
        h: "When Q/r is not a whole number",
        p: ["For N = 21 and a = 2 the period is 6 and Q = 512, so the peaks are at 512k/6, which are not integers. The weight then spreads over the two nearest integers, and the peaks are slightly lower and wider. This is why Q is chosen at least N²: so the nearest integer to k·Q/r is close enough for the continued-fraction step to recover r."],
      },
    ],
    tryIt: [{ label: "Period finding tab: see the histogram", href: "/shors-algorithm-lab" }, { label: "Algorithm page: quantum Fourier transform", href: "/algorithms/quantum-fourier-transform" }],
    faq: [
      { q: "Why is the work register measured?", a: "Measuring it collapses the counting register onto one regular comb. The measured value itself is discarded; it only serves to make the comb." },
      { q: "Does the algorithm need the work register measured at all?", a: "Not strictly. Measuring it first or leaving it for later gives the same distribution for y. The lab uses the first picture because it is easier to follow." },
      { q: "Why a Fourier transform and not another transform?", a: "Because the Fourier transform turns a periodic comb into another comb, which is the property needed. It also has an efficient quantum circuit." },
    ],
    related: ["continued-fractions-recover-the-period", "order-finding-and-periods"],
  },
  {
    slug: "continued-fractions-recover-the-period",
    title: "Continued fractions: from a measurement to the period",
    summary: "The measurement gives y, near a multiple of Q/r. Continued fractions turn y/Q into r.",
    minutes: 8,
    sections: [
      {
        h: "What the measurement gives",
        p: ["After the Fourier transform you read an integer y. It is close to k·Q/r for some unknown k between 0 and r−1. So y/Q is close to the fraction k/r. You know y and Q. You want r, the denominator."],
      },
      {
        h: "Best rational approximations",
        p: [
          "The continued-fraction expansion of y/Q yields a list of fractions called convergents, each a better approximation than the last. A standard theorem says that if y/Q is within 1/(2r²) of k/r, then k/r (in lowest terms) appears among the convergents. Choosing Q at least N² guarantees that closeness, since r is below N.",
          "The code lists the convergents with denominators up to N. For each denominator d it tests whether a^d ≡ 1 (mod N). The first d that passes, or a small multiple of it, is the period.",
        ],
      },
      {
        h: "N = 21, a = 2",
        p: ["The five strong outcomes, with their convergents. Note y = 171: it gives k/r = 1/3 in lowest terms, so the denominator is 3 and not 6. Testing 2^3 = 8 fails, but twice 3 gives 2^6 = 64 ≡ 1 (mod 21), so r = 6 is recovered by trying multiples of d."],
        table: "cf21",
      },
      {
        h: "Failure cases",
        list: [
          "y = 0 carries no information: its fraction is 0/1.",
          "If k and r share a factor, the denominator of the reduced fraction is smaller than r. Testing small multiples repairs most such cases.",
          "If y lands far from any multiple of Q/r, no convergent works and the shot is repeated.",
        ],
      },
    ],
    tryIt: [{ label: "Period finding tab: measure and read the convergents", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "What is a convergent?", a: "One of the fractions you get by cutting a continued-fraction expansion short. Each one is the best approximation of its size to the target number." },
      { q: "Why try multiples of the denominator?", a: "Because k/r may reduce to a smaller denominator when k and r share a factor. The lab tries d, 2d, up to 8d." },
      { q: "Could a larger N break this step?", a: "The method scales. The convergents are computed classically with a few arithmetic steps, so this stage is cheap even for 2048-bit numbers." },
    ],
    related: ["why-the-fourier-transform-finds-the-period", "when-shors-algorithm-fails"],
  },
  {
    slug: "when-shors-algorithm-fails",
    title: "When Shor’s algorithm fails, and how often",
    summary: "Odd periods, −1 traps and unlucky measurements. Exact counts for small N, and why repeating works.",
    minutes: 7,
    sections: [
      {
        h: "Two classical failures",
        list: [
          "The order r is odd. Then r/2 is not an integer and the algebra stops.",
          "a^(r/2) ≡ −1 (mod N). Then a^(r/2) + 1 is a multiple of N, and gcd(a^(r/2) − 1, N) is 1, so both gcds are trivial (N and 1).",
        ],
        p: ["A standard result says that for odd N with at least two different prime factors, a random coprime a avoids both traps with probability at least one half. The table counts every case for several N and agrees."],
        table: "success",
      },
      {
        h: "One quantum failure",
        p: ["Separately, a single quantum run can return a y whose convergents do not reveal r. The table shows the exact chance that the period is recovered, and that factors follow, for several choices of a. Where the period is recovered but factors are not, the cause is one of the two classical failures, not the quantum step."],
        table: "shots",
      },
      {
        h: "More counting qubits help a little",
        p: ["Extra counting qubits sharpen the peaks, but with this post-processing the single-shot chance barely moves, as the exact numbers show."],
        table: "counting",
      },
      {
        h: "Repetition fixes everything",
        p: ["Each run is independent. If one run succeeds with probability p, the chance that all of n runs fail is (1 − p)^n. With p around one half, ten runs fail together about once in a thousand. The cost is a small constant factor, not an exponential."],
      },
    ],
    tryIt: [{ label: "Which a works? tab", href: "/shors-algorithm-lab" }, { label: "Period finding tab: run 100 shots", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "Does failure mean the machine is faulty?", a: "No. These are failures of the mathematics for a particular a or a particular measurement, not hardware errors. Hardware noise is a separate problem." },
      { q: "Why is a = N−1 always bad?", a: "Because N−1 ≡ −1 (mod N), so its order is 2 and a^(r/2) = −1. It always hits the trap." },
      { q: "Is the classical part ever the bottleneck?", a: "No. gcd, modular powers and continued fractions run in polynomial time on an ordinary computer." },
    ],
    related: ["continued-fractions-recover-the-period", "shor-worked-example-n-15"],
  },
  {
    slug: "shor-worked-example-n-15",
    title: "Shor’s algorithm worked by hand: factoring 15",
    summary: "A complete run for N = 15, a = 7: powers, period, quantum outcome, gcd and the factors 3 and 5.",
    minutes: 9,
    sections: [
      {
        h: "Choose a",
        p: ["N = 15. Take a = 7. gcd(7, 15) = 1, so there is no lucky shortcut."],
      },
      {
        h: "The sequence",
        p: ["7^0 = 1, 7^1 = 7, 7^2 = 49 ≡ 4, 7^3 = 28 ≡ 13, 7^4 = 91 ≡ 1. The period is r = 4. A computer can see it at once here; a quantum computer is only needed for huge N."],
        table: "powers",
      },
      {
        h: "The quantum step",
        p: ["With 8 counting qubits Q = 256. Since 4 divides 256, the Fourier transform gives only the outcomes 0, 64, 128 and 192, each with probability 25 percent."],
        table: "peaks15",
      },
      {
        h: "Reading the outcome",
        list: [
          "y = 0: no information. Measure again. (25 percent of shots.)",
          "y = 64: 64/256 = 1/4, denominator 4, and 7^4 ≡ 1, so r = 4.",
          "y = 192: 192/256 = 3/4, denominator 4, so r = 4.",
          "y = 128: 128/256 = 1/2, denominator 2. 7^2 = 4, not 1, but twice 2 is 4 and 7^4 ≡ 1, so r = 4.",
        ],
        callout: "So one shot succeeds with probability 75 percent. Repeating is cheap.",
      },
      {
        h: "From r to the factors",
        p: ["r = 4 is even. 7^(4/2) = 7² = 49 ≡ 4 (mod 15), which is not −1 (that would be 14). So gcd(4 − 1, 15) = gcd(3, 15) = 3 and gcd(4 + 1, 15) = gcd(5, 15) = 5. Therefore 15 = 3 × 5."],
        formula: ["gcd(7² − 1, 15) = gcd(48, 15) = 3", "gcd(7² + 1, 15) = gcd(50, 15) = 5"],
      },
      {
        h: "A note on real experiments",
        p: ["Factoring 15 on quantum hardware has been reported since 2001 in NMR and later in other platforms. Be careful with such demonstrations: for N = 15 the circuit can be simplified using prior knowledge of the answer, and the demonstrations do not show the scaling that matters. Check the original papers for what exactly was implemented."],
      },
    ],
    tryIt: [{ label: "Factor tab: set N = 15 and a = 7", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "Why is 15 used so often?", a: "It is the smallest number that is odd, not prime and not a prime power, so it is the smallest meaningful case for Shor’s algorithm." },
      { q: "Is 15 hard for a classical computer?", a: "No. A child can factor it. The demonstration shows only that the quantum steps can be carried out, not any advantage." },
      { q: "What if I choose a = 14 for N = 15?", a: "Then a ≡ −1 mod 15, the period is 2 and a^(r/2) = 14 ≡ −1, so the run fails. The Which a works? tab shows this." },
    ],
    related: ["what-shors-algorithm-does", "when-shors-algorithm-fails"],
  },
  {
    slug: "shor-and-rsa",
    title: "Shor’s algorithm and RSA: why factoring matters",
    summary: "How a public RSA key hides two primes, and how learning them gives away the private key.",
    minutes: 8,
    sections: [
      {
        h: "RSA in four lines",
        list: [
          "Choose two large secret primes p and q. Publish N = p·q and a number e.",
          "Compute φ = (p − 1)(q − 1) and the private number d with e·d ≡ 1 (mod φ).",
          "Encrypt a message m as c = m^e mod N.",
          "Decrypt with m = c^d mod N.",
        ],
      },
      {
        h: "The weak link",
        p: ["Anyone who can factor N gets p and q, then φ, then d. The Toy RSA tab does exactly this for small primes. The security of real RSA is the belief that factoring a 2048-bit N is infeasible for classical computers. Shor’s algorithm would remove that belief once a machine large enough exists."],
      },
      {
        h: "Which systems are affected",
        p: ["Shor’s paper also gave a method for discrete logarithms, which underlies Diffie-Hellman and elliptic-curve cryptography. So public-key systems based on those problems are all in scope. Symmetric ciphers and hash functions are affected only by Grover-type speed-ups, which are much milder."],
      },
      {
        h: "What the response is",
        p: ["The response is not bigger RSA keys but new mathematics, known as post-quantum cryptography. The site’s myths page explains why larger RSA keys do not solve the problem."],
      },
    ],
    tryIt: [{ label: "Toy RSA tab", href: "/shors-algorithm-lab" }, { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" }, { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" }],
    faq: [
      { q: "Does Shor’s algorithm break encryption today?", a: "No. No quantum computer currently built can run it at the sizes used in real keys. The estimates in the last guide show how far away that is." },
      { q: "Is post-quantum cryptography the same as quantum cryptography?", a: "No. Post-quantum cryptography runs on ordinary computers with maths believed to resist quantum attacks. Quantum cryptography uses quantum physics itself." },
      { q: "Why do people worry before the machine exists?", a: "Because data encrypted today can be recorded and decrypted later. That is the harvest-now-decrypt-later concern." },
    ],
    related: ["how-big-a-machine-does-shor-need", "what-shors-algorithm-does"],
  },
  {
    slug: "how-big-a-machine-does-shor-need",
    title: "How big a machine does Shor’s algorithm need?",
    summary: "From the lab’s 8-bit numbers to RSA-2048: the published estimates, and why they are so large.",
    minutes: 9,
    sections: [
      {
        h: "Logical qubits versus physical qubits",
        p: [
          "The simplest circuit for an n-bit number needs about 2n counting qubits plus n work qubits, before any optimisation. For 2048 bits that is several thousand logical qubits. A logical qubit is an error-protected qubit built from many physical qubits, and the overhead from error correction is what turns thousands into millions.",
        ],
        table: "scale",
      },
      {
        h: "The published estimates",
        p: [
          "Gidney and Ekerå estimated in 2019 that RSA-2048 could be factored with about 20 million noisy physical qubits in about 8 hours, under stated assumptions about error rates and speed. Gidney’s 2025 paper brought the qubit figure under one million, with a run time under a week. The 2019 paper compares itself with an earlier estimate of about a billion qubits.",
          "All of these are estimates for a hypothetical machine, not measurements. They depend on the assumed error rate, the error-correcting code and the clock speed.",
        ],
      },
      {
        h: "Where hardware stands",
        p: ["Current devices are far below these counts and error rates. The Companies page of this site lists announced systems. Treat any single headline about a record number of qubits with care: what matters for Shor’s algorithm is the number of error-corrected logical qubits and how long they stay reliable."],
      },
      {
        h: "What the lab can and cannot say",
        list: [
          "It can show exactly what the algorithm does for N up to 143.",
          "It cannot tell you when a cryptographically relevant machine will exist.",
          "It does not simulate noise or error correction.",
        ],
        callout: "For planning, use the site’s RSA resource estimator and migration-risk calculator, which let you set your own assumptions.",
      },
    ],
    tryIt: [{ label: "Real scale tab", href: "/shors-algorithm-lab" }, { label: "RSA break resource estimator", href: "/calculators/rsa-break-resource-estimator" }, { label: "Research: Gidney 2025", href: "/research/gidney-rsa-million-qubits-2025" }],
    faq: [
      { q: "Why did the estimates fall so much?", a: "Better arithmetic circuits and better error-correction techniques, according to the papers. The algorithm itself did not change." },
      { q: "Will the numbers fall further?", a: "Possibly. Resource estimates have kept dropping, but nobody can promise future improvements." },
      { q: "Is RSA-2048 the only target?", a: "No. Elliptic-curve keys are smaller, and Shor-type algorithms for them can need fewer qubits. Check the original sources for specific figures." },
    ],
    related: ["shor-and-rsa", "what-shors-algorithm-does"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
