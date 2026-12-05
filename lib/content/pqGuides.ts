export const PQ_REVIEWED = "December 2026";

export type PqSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "lwe" | "attack" | "hash" | "sizes";
};

export type PqGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: PqSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "P. W. Shor, “Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer,” SIAM Journal on Computing (1997)", note: "The result that makes RSA and elliptic-curve cryptography breakable by a large quantum computer. Cited from memory." },
  { label: "O. Regev, “On lattices, learning with errors, random linear codes, and cryptography,” Journal of the ACM (2009)", note: "Introduces learning with errors and a public-key scheme built on it. The lab's toy follows the idea of that scheme, not its parameters. Cited from memory." },
  { label: "NIST, FIPS 203, FIPS 204 and FIPS 205 (August 2024)", note: "As I recall, the standards for ML-KEM, ML-DSA and SLH-DSA, derived from CRYSTALS-Kyber, CRYSTALS-Dilithium and SPHINCS+. Check the standards for exact sizes and parameter sets. Cited from memory." },
  { label: "L. Lamport, “Constructing digital signatures from a one-way function,” SRI technical report (1979)", note: "The original one-time signature built from a hash function. Cited from memory." },
  { label: "R. C. Merkle, “A certified digital signature,” CRYPTO (1989)", note: "Combines many one-time keys under one public key with a hash tree. Cited from memory." },
  { label: "W. Castryck and T. Decru, “An efficient key recovery attack on SIDH,” EUROCRYPT (2023)", note: "As I recall, a classical attack that broke the SIKE candidate in 2022, after it had reached the fourth round of the NIST process. Cited from memory." },
  { label: "M. Mosca, “Cybersecurity in an era with quantum computers: will we be ready?” IEEE Security & Privacy (2018)", note: "The argument about how long data must stay secret compared with how long migration takes. Cited from memory." },
];

const DEMO = `import hashlib
from math import ceil, floor, log2, erfc, sqrt
import numpy as np

# 1. hash-based signature sizes (32-byte hash)
def wots(w, nb=32):
    len1 = ceil(8 * nb / log2(w))
    len2 = floor(log2(len1 * (w - 1)) / log2(w)) + 1
    return len1, len2, (len1 + len2) * nb
for w in (4, 16, 256):
    print("WOTS w=%d: len1 %d len2 %d, signature %d bytes" % ((w,) + wots(w)))
print("Lamport signature %d bytes, public key %d bytes" % (256 * 32, 512 * 32))
print("SHA-256('abc') starts", hashlib.sha256(b"abc").hexdigest()[:8])
k = 8
print("Lamport key reused %d times: forgeable with chance %.4f" % (k, (1 - 2.0 ** -k) ** 256))

# 2. toy LWE bit encryption: failure rate against sigma
def lwe_fail(n, m, q, sigma, trials, seed):
    rng = np.random.default_rng(seed); fail = 0
    for t in range(trials):
        if t % 20 == 0:                                   # a fresh key every 20 bits
            s = rng.integers(0, q, n); A = rng.integers(0, q, (m, n))
            b = (A @ s + np.rint(sigma * rng.standard_normal(m)).astype(int)) % q
        bit = int(rng.integers(0, 2)); sub = rng.random(m) < 0.5
        u = A[sub].sum(0) % q; v = (b[sub].sum() + bit * (q // 2)) % q
        d = (v - u @ s) % q
        if d > q / 2: d -= q
        fail += (1 if abs(d) > q / 4 else 0) != bit
    return fail / trials
n, m, q = 16, 40, 257
for sg in (4, 6, 8):
    sd = sqrt(m / 2 * (sg * sg + 1 / 12))
    print("sigma %d: simulated failure %.4f, formula %.4f" % (sg, lwe_fail(n, m, q, sg, 30000, 5), erfc(q / 4 / sd / sqrt(2))))

# 3. exact Gaussian elimination on n noisy equations mod q
def solve(A, b, q):
    n = A.shape[0]; M = np.concatenate([A, b[:, None]], 1) % q
    for c in range(n):
        p = next((r for r in range(c, n) if M[r, c] % q), None)
        if p is None: return None
        M[[c, p]] = M[[p, c]]; M[c] = (M[c] * pow(int(M[c, c]), -1, q)) % q
        for r in range(n):
            if r != c: M[r] = (M[r] - M[r, c] * M[c]) % q
    return M[:, n]
rng = np.random.default_rng(1)
for n_, sg in ((8, 0.0), (8, 0.5), (8, 1.0)):
    ok = used = 0
    for _ in range(4000):
        s = rng.integers(0, 257, n_); A = rng.integers(0, 257, (n_, n_))
        b = (A @ s + np.rint(sg * rng.standard_normal(n_)).astype(int)) % 257
        x = solve(A, b, 257)
        if x is None: continue
        used += 1; ok += bool((x == s).all())
    print("n=8 sigma %.1f: secret recovered in %.1f%% of %d" % (sg, 100 * ok / used, used))`;

const OUT = `WOTS w=4: len1 128 len2 5, signature 4256 bytes
WOTS w=16: len1 64 len2 3, signature 2144 bytes
WOTS w=256: len1 32 len2 2, signature 1088 bytes
Lamport signature 8192 bytes, public key 16384 bytes
SHA-256('abc') starts ba7816bf
Lamport key reused 8 times: forgeable with chance 0.3672
sigma 4: simulated failure 0.0005, formula 0.0003
sigma 6: simulated failure 0.0172, formula 0.0168
sigma 8: simulated failure 0.0690, formula 0.0727
n=8 sigma 0.0: secret recovered in 100.0% of 3985
n=8 sigma 0.5: secret recovered in 4.9% of 3981
n=8 sigma 1.0: secret recovered in 0.0% of 3984`;

export const guides: PqGuide[] = [
  {
    slug: "what-post-quantum-cryptography-is",
    title: "What post-quantum cryptography is, and what it is not",
    summary: "Why Shor's algorithm threatens today's public-key cryptography, what kinds of mathematics are proposed instead, and where this lab's toy models stop and real standards begin.",
    minutes: 6,
    sections: [
      {
        h: "The problem it solves",
        p: [
          "Most of the secure connections you use today start with a public-key step. Your browser and a server agree on a secret key using a key exchange, and the server proves who it is with a digital signature. The mathematics behind the common versions is the difficulty of factoring a large number, which RSA relies on, or of finding a discrete logarithm in a group, which Diffie–Hellman and elliptic-curve schemes rely on. In 1994 Peter Shor described a quantum algorithm that does both in polynomial time. A large enough fault-tolerant quantum computer running it would break these schemes completely, not just weaken them. I cite that result from memory, and the Shor resource estimator of a later lab looks at how large such a machine would need to be.",
          "Post-quantum cryptography, also called quantum-safe or quantum-resistant cryptography, is the work of replacing those schemes with ones that run on ordinary computers and are believed to resist both ordinary and quantum attackers. It is a different thing from quantum cryptography, such as quantum key distribution, which uses quantum hardware. Nothing in post-quantum cryptography needs a quantum computer to use.",
        ],
      },
      {
        h: "What is believed, and what is proved",
        p: [
          "No public-key scheme in use today has a proof that it is secure without assumptions. Each rests on a problem that has been studied for years and has not yielded to attack. RSA rested on factoring, and the belief held for decades until Shor showed that a quantum computer changes the picture. The post-quantum schemes rest on other problems, and the honest statement is that no efficient quantum algorithm for them is known to me, which is not a proof that none exists.",
          "The history has a warning in it. A candidate called SIKE, built on a problem about maps between elliptic curves, reached the fourth round of the NIST selection process and was then broken in 2022 by an attack that ran on an ordinary laptop. I recall this from memory, and I cite it only to make the point that the assumptions of a new scheme need years of scrutiny. Another candidate, Rainbow, was also broken by a classical attack in the same period, as I recall. The lattice and hash-based schemes in the standards have had more study, and they are not immune from the possibility of a later attack.",
        ],
      },
      {
        h: "The families",
        list: [
          "Lattice-based. Security rests on problems about finding short vectors in a lattice, or on learning with errors. It gives fast operations and moderate key sizes. The lab's first two tabs are a toy of this idea.",
          "Hash-based. Security rests only on the hash function. It is the most conservative, and its signatures are large. The lab's third tab builds the sizes.",
          "Code-based. Security rests on decoding a random-looking error-correcting code. Keys are large. I recall that NIST picked a code-based key exchange called HQC as a backup in 2025, cited from memory.",
          "Multivariate and isogeny-based. Less used in the standards, and the source of the broken candidates above.",
        ],
      },
      {
        h: "The standards in one paragraph",
        p: [
          "As I recall, in August 2024 NIST published the first three standards. FIPS 203 defines ML-KEM, a lattice key-encapsulation mechanism derived from CRYSTALS-Kyber. FIPS 204 defines ML-DSA, a lattice signature derived from CRYSTALS-Dilithium. FIPS 205 defines SLH-DSA, a stateless hash-based signature derived from SPHINCS+. I cite these from memory, and the lab's size table uses figures from them that you should check against the documents. A signature based on Falcon was, as I recall, still being standardised. For anything that depends on the current status of a standard, read the NIST pages.",
        ],
      },
      {
        h: "Worked example: what changes in a connection",
        p: [
          "Take a key exchange. A classical X25519 exchange sends a 32-byte public key each way. An ML-KEM-768 exchange sends a public key of 1,184 bytes one way and a ciphertext of 1,088 bytes the other. That is about 70 times as many bytes, and in a hybrid design that runs both, the client sends 32 + 1,184 = 1,216 bytes. Each of these numbers is in the lab's size table, and the hybrid sum is my own arithmetic from them. The computation is fast on a modern processor, so the main cost is bytes on the wire and the effect that has on handshakes over slow or lossy links.",
        ],
        callout: "Post-quantum cryptography is ordinary software built on different mathematics. What this lab can show is how the pieces behave at toy scale. It cannot show that any real scheme is secure.",
      },
      {
        h: "What the lab covers and what it does not",
        p: [
          "The lab has four tabs. The first builds a toy lattice encryption and shows how noise lets the owner decrypt while making the secret hard to find. The second runs the simplest attack, exact linear algebra, and shows why it fails once noise is added. The third computes the sizes of hash-based signatures and checks the forgery chance of a reused key. The fourth adds up the bytes of a connection from the published sizes.",
          "It does not implement ML-KEM, ML-DSA or SLH-DSA, it does not attack lattices with lattice reduction, and it does not estimate how many qubits would break RSA. Those belong to the lattice, Shor and migration labs of this series and to the standards themselves. Anything here that sounds like a security claim about a real scheme is a claim from the literature, cited from memory and marked as such.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Confusing post-quantum cryptography with quantum key distribution.",
          "Assuming that a scheme is safe because it is new or because it has a quantum-sounding name.",
          "Assuming that all cryptography is broken by quantum computers. Symmetric ciphers and hash functions are affected much less, which the Grover lab covers.",
          "Treating the lab's toy parameters as real ones.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Sizes and cost tab, compare X25519 with ML-KEM-768", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
      { label: "Dictionary: Shor's algorithm", href: "/dictionary/shors-algorithm" },
    ],
    faq: [
      { q: "Does post-quantum cryptography need a quantum computer?", a: "No. It runs on ordinary computers and is designed to resist attacks from both ordinary and quantum computers." },
      { q: "Is it the same as quantum key distribution?", a: "No. Quantum key distribution uses quantum hardware to exchange keys. Post-quantum cryptography is software." },
      { q: "Is any post-quantum scheme proved secure?", a: "No scheme in public-key cryptography is proved secure without assumptions. The schemes rest on problems that have resisted study, and some candidates have been broken." },
      { q: "Which schemes were standardised?", a: "As I recall, ML-KEM, ML-DSA and SLH-DSA in August 2024. Check NIST for the current list." },
      { q: "Why not replace everything with hash-based signatures?", a: "They are conservative but large and, in the stateful forms, awkward to manage, as the guide on signing state explains." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "hash-based-signatures-from-lamport-to-merkle", "sizes-and-the-cost-of-migration"],
  },
  {
    slug: "learning-with-errors-in-a-toy-scheme",
    title: "Learning with errors in a toy scheme: encrypting one bit with noisy equations",
    summary: "How a public key made of noisy linear equations lets the owner decrypt and hides the secret from everyone else, built step by step at a size you can run in the browser.",
    minutes: 7,
    sections: [
      {
        h: "The idea in one paragraph",
        p: [
          "Pick a secret vector s of n numbers modulo a prime q. Publish many equations of the form b = a · s + e (mod q), where a is a random vector and e is a small random error. Someone who sees only the equations faces a hard problem: recover s from the noisy values. This is learning with errors, introduced by Oded Regev in 2005, and I cite it from memory. Without the errors the equations are ordinary linear algebra and the secret is easy to find, as the next guide shows. With them, no efficient method is known, classical or quantum, that I am aware of, and that statement is about the state of knowledge, not a proof.",
        ],
      },
      {
        h: "Building the toy",
        p: [
          "The lab follows the shape of Regev's public-key scheme with toy sizes. The secret key is s. The public key is m equations, stored as a matrix A of m rows and n columns with values modulo q, and the vector b = A s + e, where each error is a rounded Gaussian number with standard deviation sigma. With the default settings n = 16, m = 40, q = 257.",
          "To encrypt a bit, choose a random subset of the m equations, each with probability one half, and add them up. This gives a new vector u (the sum of the chosen rows) and a number v (the sum of the chosen b values). If the bit is 1, add the integer part of q/2 to v. The ciphertext is the pair (u, v).",
          "To decrypt, compute v minus the dot product of u and s, modulo q. If the subset was chosen from the public equations, then v = u · s + (sum of the chosen errors) + bit × q/2. So the result is the sum of the chosen errors, which is small, plus either nothing or q/2. If the residue, taken between minus q/2 and q/2, is closer to 0 than to q/2, the bit is 0. Otherwise it is 1.",
        ],
        formula: [
          "b = A s + e   (mod q)",
          "u = sum of chosen rows of A,   v = sum of chosen b + bit x floor(q/2)",
          "v - u . s = (sum of chosen e) + bit x floor(q/2)   (mod q)",
        ],
      },
      {
        h: "Why it works, and why it can fail",
        p: [
          "Decryption works when the sum of the chosen errors is smaller than q/4 in size, since then the residue lands on the correct side of the midpoint. About half of the 40 errors are chosen, so the sum has about 20 terms, and a sum of independent errors has a standard deviation that grows as the square root of the number of terms. With sigma = 6, each rounded error has a standard deviation of about 6, and the sum of 20 has a standard deviation of about 6 × 4.47 = 26.9, which the table shows as 26.9. The threshold is q/4 = 64.25. That is 2.4 standard deviations, and the failure rate in the table is 1.7 percent.",
          "So the same noise that hides the secret also puts decryption at risk. A scheme with a failure rate of 1.7 percent is a toy, since a real scheme needs a rate so small that failures never happen in practice. I recall that the real standards pick parameters with failure probabilities far below anything that could be measured, and I cannot quote the exact figures from memory.",
        ],
        table: "lwe",
      },
      {
        h: "Worked example: one bit through the scheme",
        p: [
          "Take the lab's eight-bit demo. Each column shows the bit sent and the residue after decryption. For a 0 bit, the residue is the sum of about twenty errors, a number like 12 or −31, with a magnitude well under 64. For a 1 bit, the residue is that noise plus 128, since the integer part of 257/2 is 128, so it lands near 128, or equivalently near −129 after centring. The test is whether the magnitude exceeds q/4 = 64.25. A residue of 100 reads as 1, and a residue of 40 reads as 0. A bit goes wrong only if the noise is large enough to push a residue across 64.25 in magnitude, which with sigma = 6 happens about once in sixty bits.",
          "Because each ciphertext uses a fresh random subset, the noise is different every time, and the failures are spread across messages. In the lab, a key is used for 20 bits before a new one is made, a choice that affects the spread of the measured failure rate, which I come back to in the next guide.",
        ],
      },
      {
        h: "What this toy leaves out",
        list: [
          "It encrypts one bit per ciphertext, which is wasteful. Real schemes encrypt many bits at a time with structure in the equations.",
          "The real standards use a structured version of the problem, called module learning with errors, in which numbers become polynomials. This makes keys smaller and operations faster. I did not model it, and its security is a separate question.",
          "Real schemes protect against attacks that choose ciphertexts, with extra steps. The toy has none.",
          "The parameters here are far too small to be secure. A computer can find the secret for n = 16 in moments with methods that are not in the lab.",
        ],
        callout: "The toy shows the mechanism, noise that hides the key and still lets the owner decrypt. It says nothing about the security of any real scheme.",
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that the noise is a bug. It is the source of the security.",
          "Choosing noise by looking only at failure rates. A smaller noise makes decryption safer and the secret easier to find.",
          "Treating the toy scheme as usable. It is not secure at these sizes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noisy encryption tab, set sigma to 2 and then to 12", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Guide: Why noise defeats Gaussian elimination", href: "/post-quantum-crypto-lab/why-noise-defeats-elimination" },
    ],
    faq: [
      { q: "What is the secret key?", a: "The vector s of n numbers modulo q. Whoever knows it can remove the main term from every ciphertext." },
      { q: "Why add q/2 for a 1 bit?", a: "So that the two bit values give residues as far apart as possible, 0 and q/2, which leaves the most room for noise." },
      { q: "Why a random subset of equations?", a: "So each ciphertext has fresh randomness. Adding all the equations every time would give the same ciphertext for the same bit." },
      { q: "Is this how ML-KEM works?", a: "It uses the same family of ideas, with structured modules, many bits per ciphertext and extra protections. The toy is a teaching sketch." },
      { q: "Can the toy be broken?", a: "Yes. At n = 16 the secret can be found by methods outside the lab, and the lab does not claim any security." },
    ],
    related: ["noise-failure-rates-and-parameters", "why-noise-defeats-elimination", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "noise-failure-rates-and-parameters",
    title: "Noise, failure rates and parameters: tuning a toy lattice scheme",
    summary: "How the decryption failure rate follows from the noise, how well a simple Gaussian formula predicts it, where the formula breaks, and why real schemes need far lower rates than any simulation can measure.",
    minutes: 7,
    sections: [
      {
        h: "A formula for the failure rate",
        p: [
          "In the toy scheme the decryption residue is a sum of the errors of the equations chosen. Each equation is chosen with probability one half, and each error is a Gaussian number with standard deviation sigma, rounded to a whole number. Rounding adds a small variance of 1/12. So the variance of one error is sigma squared plus 1/12, and the sum over the m equations, each present with probability one half, has variance m/2 times that. The central limit theorem makes the sum close to Gaussian, so the failure probability is the chance that a Gaussian number with this standard deviation exceeds q/4 in size. That is twice the upper tail of the normal curve at q/4 divided by the standard deviation.",
          "This is my own derivation from the lab's definition, and it is a rough one. It treats the number of chosen equations as exactly m/2 when it is a random number, and it ignores that the residue is taken modulo q, so very large noise wraps around. Both approximations are visible in the data.",
        ],
        formula: [
          "sd = sqrt( (m / 2) x (sigma^2 + 1/12) )",
          "failure = 2 x Q( (q / 4) / sd )",
        ],
      },
      {
        h: "How well it fits",
        p: [
          "For n = 16, m = 40 and q = 257 the table gives the formula and a simulation of 20,000 bits. At sigma = 6 they are 1.68 and 1.69 percent. At sigma = 8 they are 7.27 and 7.58 percent, at 10 they are 15.10 and 15.62, and at 12 they are 23.14 and 23.52. At sigma = 4 the formula gives 0.03 percent and the simulation 0.03 percent. I also ran an independent NumPy implementation for sigma = 4 to 12 and its numbers agree with the lab's within the spread I measured between runs, about 0.002 at sigma = 8.",
          "That spread has a reason. In the simulation a key is used for 20 messages, and the errors of the key are shared among them, so the 20,000 bits are not 20,000 independent trials. Twelve runs of 60,000 bits with different seeds at sigma = 8 gave a mean of 0.0738 and a spread of 0.0021, while the formula gives 0.0727, and the NumPy runs gave a mean of 0.0729. So the formula and both simulations agree at this noise to within about a tenth of a percentage point, and the lab's single numbers should be read with an uncertainty of about half a percentage point at the larger failure rates.",
        ],
        table: "lwe",
      },
      {
        h: "Where the formula breaks",
        p: [
          "For small failure rates the simulation is a little above the formula: at sigma = 4 the NumPy run gave 0.057 percent against the formula's 0.034. The cause is probably the tail of the real distribution, which has more weight than a Gaussian because the number of chosen equations varies, and a bigger subset gives a bigger variance. I did not isolate this, so treat it as a likely cause and not a finding. For large noise the formula goes above the simulation, since the residue wraps around modulo q and the failure rate cannot pass one half. At sigma = 20 with n = 16, m = 40 and q = 257, the formula gives 47 percent and the simulation 44 percent.",
          "In practice this means the Gaussian formula is useful for choosing parameters in the middle range and is not trustworthy in the far tail, where real schemes operate. Serious analyses compute the exact distribution of the noise, which is possible because the errors are independent, and I recall that the designers of the real schemes do this. I did not.",
        ],
      },
      {
        h: "Changing the parameters",
        list: [
          "Raising q. The threshold q/4 rises, and the failure rate falls. With n = 32, m = 80 and q = 1,031, sigma = 12 gives 0.07 percent and sigma = 16 gives 1.09 percent by the formula, against 1.7 percent for sigma = 6 at q = 257. This is my own calculation from the formula.",
          "Raising m. More equations means more noise in each ciphertext, since more are added, and a higher failure rate.",
          "Lowering sigma. It makes decryption safer and the underlying noisy-equation problem easier. The designers have to balance the two, which is the central tuning problem of the whole field.",
          "Raising n. It makes the secret harder to find and does not change the failure rate directly in the lab, since n does not enter the formula.",
        ],
      },
      {
        h: "Worked example: choosing sigma for a 1 percent failure rate",
        p: [
          "Suppose you want a failure rate near 1 percent with n = 16, m = 40, q = 257. The Gaussian tail gives 1 percent at about 2.58 standard deviations, so the standard deviation of the sum should be about 64.25 / 2.58 = 24.9. Dividing by the square root of m/2, which is 4.47, gives about 5.6 for the per-error value. So sigma near 5.6. At sigma = 6, the table shows 1.68 percent and at sigma = 4 it shows 0.03 percent, so a value between 5 and 6 is right, and the lab lets you check by moving the slider.",
          "That is as far as the toy takes the idea. A real design would also need the failure rate to be astronomically small, and this is why the real schemes use an extra layer of error-correcting code, as I recall, and why they use noise values much smaller than the modulus.",
        ],
        callout: "A decryption failure rate that looks small in a simulation can still be too large for real use. A rate of one in a million is invisible in 20,000 trials and is far too high for a system that handles billions of messages.",
      },
      {
        h: "Common mistakes",
        list: [
          "Reading a simulated failure rate of zero as proof that failures cannot happen. With 20,000 trials, a rate below about one in ten thousand is invisible.",
          "Using the Gaussian formula in the far tail.",
          "Treating bits encrypted under one key as independent trials.",
          "Choosing a noise value without checking what it does to the attack side.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Noisy encryption tab, find the sigma that gives about 1 percent failures", href: "/post-quantum-crypto-lab" },
      { label: "Lab: change q from 257 to 1,031 and watch the curve move", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Learning with errors in a toy scheme", href: "/post-quantum-crypto-lab/learning-with-errors-in-a-toy-scheme" },
    ],
    faq: [
      { q: "Why does the failure rate depend on q?", a: "Because decryption fails when the noise passes q/4. A larger q gives more room for the same noise." },
      { q: "Why not make q huge?", a: "A larger modulus makes the noisy-equation problem easier relative to the noise, which weakens security, and it makes keys bigger. The real schemes balance this." },
      { q: "How accurate is the formula?", a: "Within about 0.5 percentage points at 8 to 23 percent in the lab's range, and less accurate in the tails." },
      { q: "Do real schemes fail?", a: "As I recall, the standards are designed so that the failure probability is negligible, but I cannot quote the figures from memory." },
      { q: "Is the sum of errors really Gaussian?", a: "Close to it for a sum of twenty terms. The tails differ a little, as the small-noise cases show." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "why-noise-defeats-elimination", "reproduce-the-post-quantum-lab-in-python"],
  },
  {
    slug: "why-noise-defeats-elimination",
    title: "Why noise defeats Gaussian elimination, and what it does not prove",
    summary: "What happens when the attacker solves the noisy equations exactly, why the answer is almost always wrong, how fast the success rate falls with noise and size, and why this simple failure is not a security argument.",
    minutes: 7,
    sections: [
      {
        h: "The attack that works without noise",
        p: [
          "Take n equations a · s = b modulo a prime q, with a random and with no error. Write them as a matrix equation A s = b. For a random matrix, the chance that A has an inverse modulo q is high, about 1 − 1/q for large n, so the secret is s = A⁻¹ b, and Gaussian elimination computes it with about n³ arithmetic operations. For n = 16 that is a few thousand operations. For n = 1,000 it is about a billion. In both cases it is trivial for a computer, which is why a scheme without noise is not a public-key scheme at all.",
          "The lab runs this attack. It draws a random secret, builds n equations, solves them exactly by elimination, and checks whether the answer equals the secret. With no noise, the table gives 100 percent for n = 4, 8 and 12.",
        ],
      },
      {
        h: "What noise does to the attack",
        p: [
          "Now give each equation a small error: b = A s + e. The attacker does not know e, and solves A x = b as before. The solution is x = A⁻¹ b = s + A⁻¹ e. The attacker's answer is the secret plus a term that depends on the errors, and because A is a random matrix modulo q, the entries of A⁻¹ are spread over the whole range from 0 to q − 1. Even a single error equal to 1 in one equation produces a change in x that is random-looking and large in every coordinate. So the attack returns the right secret only if every error is exactly zero.",
          "This lets me say precisely what the table shows. For sigma = 0.5, an error rounds to zero when the Gaussian value is less than one standard deviation in size, which has probability 0.683. For n = 8 equations, the chance that all of them are zero is 0.683⁸ = 4.7 percent. The lab's table for n = 8 gives 6.0 percent with 1,500 trials and the Python script gives 4.9 percent with 4,000, and a 40,000-trial run gave 4.9 percent. The earlier figure is sampling spread. For n = 4 it is 0.683⁴ = 21.7 percent, and the table shows 21.9. For n = 12 it is 0.683¹² = 1.0 percent, and the table shows 1.3.",
        ],
        table: "attack",
      },
      {
        h: "Reading the table",
        list: [
          "Each row is a secret length n, each column a noise level, and each cell the share of random secrets that elimination recovered, from 1,500 trials.",
          "At sigma = 0 every cell is 100 percent. The noise is the only thing separating the two cases.",
          "At sigma = 1, even n = 4 gives 1.9 percent, and n = 8 gives about one in two thousand.",
          "The rates fall exponentially with n, as the probability that all n errors vanish, which is the probability of one error vanishing raised to the n-th power.",
        ],
      },
      {
        h: "What this does not show",
        p: [
          "It would be wrong to conclude that noisy equations are secure because one attack fails. Gaussian elimination is the first method anyone would try, and its failure is the starting point of the problem. A cleverer attacker has many more tools. Here are some that I know of, all from memory, and none is in the lab: using more than n equations and searching for a short combination, searching over the possible errors, and reducing a related lattice to find a short vector. The last is the main line of attack that the designers of lattice schemes study, and it is the reason that the real parameters are so much larger than n = 16.",
          "There is also a simple reason that the toy's search-space number should not be read as a security level. The lab prints q^n as the size of the space of secrets. For n = 16 and q = 257 that is about 10^38.6, which sounds secure. But the number measures the cost of guessing the secret blindly, and an attacker has better methods that use the structure of the equations and the smallness of the errors. The number is an upper bound on the effort of one particular poor attack, not a measure of how hard the problem is.",
        ],
      },
      {
        h: "Worked example: n = 8, sigma = 0.5",
        p: [
          "Draw eight random equations modulo 257, so A is an 8 by 8 matrix of numbers between 0 and 256. The secret has eight entries. Each b value is the true dot product plus an error that is zero 68 percent of the time and plus or minus one 31 percent of the time, with larger errors rare. The attacker solves the system. If all eight errors are zero, which has probability 4.7 percent, the answer is exact. If just one error is plus one, the answer is off by the corresponding column of A⁻¹, a vector of eight numbers each spread uniformly over 0 to 256. The attacker then has a vector that looks like a random guess and no sign of which coordinates are wrong.",
          "Could the attacker try to detect the error and fix it? With only n equations, no: any right-hand side gives a solution, so there is nothing to check against. With more equations than unknowns, there is a check, and that is the starting point of the better attacks.",
        ],
        callout: "A failed attack is not a proof of security. It shows where the noise acts and why the problem is not just linear algebra.",
      },
      {
        h: "Common mistakes",
        list: [
          "Taking q^n as the security level of the scheme.",
          "Reading the recovery rate as the chance that a real attacker succeeds. It is the chance for one weak method on a toy size.",
          "Forgetting that the toy's n is far too small for real security.",
          "Treating the 100 percent at sigma = 0 as a flaw in the lab. It is the point of the demonstration.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Why noise matters tab, set n to 8 and compare the sigma rows", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: lattice-based cryptography", href: "/dictionary/lattice-based-cryptography" },
      { label: "Guide: Noise, failure rates and parameters", href: "/post-quantum-crypto-lab/noise-failure-rates-and-parameters" },
    ],
    faq: [
      { q: "Why does elimination fail with noise?", a: "It returns the secret plus a term that depends on the errors, and because the matrix is random that term is large and random-looking in every coordinate." },
      { q: "Is the failure of elimination a security proof?", a: "No. It is a failure of the simplest attack, and better attacks exist, such as lattice reduction, which the lab does not simulate." },
      { q: "Why does the recovery rate fall with n?", a: "Because all n errors have to be zero, and that probability is that of one error raised to the n-th power." },
      { q: "What is a lattice attack?", a: "A method that turns the noisy equations into a problem of finding a short vector in a lattice. It is the main method that real parameters are chosen to resist, and it is not in the lab." },
      { q: "Does this apply to quantum computers?", a: "The lab says nothing about quantum attacks. I know of no efficient quantum algorithm for the noisy-equation problem, which is not a proof that none exists." },
    ],
    related: ["learning-with-errors-in-a-toy-scheme", "noise-failure-rates-and-parameters", "sizes-and-the-cost-of-migration"],
  },
  {
    slug: "hash-based-signatures-from-lamport-to-merkle",
    title: "Hash-based signatures: from Lamport to Winternitz to Merkle trees",
    summary: "How a signature can be built from nothing but a hash function, how Winternitz chains shrink it, how a Merkle tree turns one-time keys into many signatures, and the size of each, computed and checked.",
    minutes: 8,
    sections: [
      {
        h: "A signature from a hash",
        p: [
          "A hash function takes any input and returns a fixed-size digest, here 32 bytes from SHA-256. It is easy to compute and believed hard to reverse. Hash-based signatures use nothing else, which is why they are regarded as the most conservative of the post-quantum families: their security rests on the hash function alone, and I recall that the best known quantum attack on a hash, Grover's algorithm, gives only a modest speedup. The Grover lab covers that.",
          "Leslie Lamport described the first scheme in 1979, as I recall. The secret key is 256 pairs of random 32-byte values, 512 in all. The public key is the hash of each one, another 512 values. To sign a message, compute its 256-bit digest, and for each bit position reveal one value from the pair: the first if the bit is 0, the second if it is 1. The verifier hashes each revealed value and compares it with the public key. A forger who cannot invert the hash cannot produce the unrevealed values.",
        ],
      },
      {
        h: "The sizes in Lamport's scheme",
        p: [
          "The signature reveals 256 values of 32 bytes, so it is 8,192 bytes, and the public key holds 512 values of 32 bytes, which is 16,384 bytes. These are computed in the lab from the formulas, and they match the figures in the Python script. A signature of eight kilobytes is large when a classical ECDSA signature is 64 bytes. Lamport's scheme is also one-time: the guide on signing state shows what happens when a key is used twice.",
        ],
      },
      {
        h: "Winternitz chains",
        p: [
          "Robert Winternitz's idea, as I recall, is to trade computation for size. Take a secret value and hash it repeatedly to form a chain. The public key is the end of the chain after w − 1 hashes, where w is a parameter. To sign a piece of the message, which is a number from 0 to w − 1, reveal the chain value after that many hashes. The verifier hashes it the rest of the way and compares with the public key. A message piece of 4 bits (w = 16) needs one chain instead of 4 pairs, so the signature is a quarter the size.",
          "There is a catch. If a forger sees the value after 5 hashes, they can compute the value after 6 by hashing again, so they could forge a signature on a larger number. The scheme prevents this by adding a checksum, a few extra chains that sign the sum of the complements of the message pieces. Any increase in one piece decreases the checksum, which the forger cannot do because that requires going backward along a chain.",
          "The number of chains for a 256-bit digest is len1 = 256 / log₂ w message chains and len2 = floor(log₂(len1 × (w − 1)) / log₂ w) + 1 checksum chains. I used the standard formula from the Winternitz papers as I remember it, and my Python check reproduces the lab's numbers. For w = 4, 16 and 256 the lab gives 133, 67 and 34 chains, and signatures of 4,256, 2,144 and 1,088 bytes. Raising w shrinks the signature and raises the work: about len × (w − 1) / 2 hashes to sign on average, which is 200, 503 and 4,335 hashes for the three values.",
        ],
        table: "hash",
      },
      {
        h: "Merkle trees: many signatures from one public key",
        p: [
          "A one-time key signs one message. To sign many, Ralph Merkle's idea, as I recall from 1979 and 1989, is to generate 2^h one-time keys, hash each public key into a leaf of a binary tree, and hash pairs of leaves upward until one root remains. The root is the public key, 32 bytes. A signature contains the one-time signature, the index of the key used, and the h hashes along the path from that leaf to the root, which the verifier uses to recompute the root.",
          "The cost of the tree is small in bytes: each extra level adds 32 bytes to the signature. With w = 16, the lab gives 2,144 bytes for one key (h = 0), 2,464 for h = 10, which signs 1,024 messages, and 2,784 for h = 20, which signs about a million. The public key stays at 32 bytes whatever the height. These sums are my own arithmetic from the one-time signature size and 32 bytes per level.",
        ],
      },
      {
        h: "Worked example: height 10 with w = 16",
        p: [
          "A signer who wants to sign up to 1,024 messages builds a tree of height 10. Each leaf is the hash of a Winternitz public key of 67 chains. A signature on the 5th message holds the one-time signature from key number 5, which is 67 × 32 = 2,144 bytes, and 10 hashes of 32 bytes each for the path, 320 bytes, for 2,464 bytes. The verifier takes the one-time signature, recomputes the public key by hashing each chain to its end, hashes that to a leaf, and then combines it with the 10 path hashes to reach the root. If the root equals the published public key, the signature is accepted.",
          "The signer's work is the expensive part, since building the tree needs the public key of every leaf, which means hashing every chain of every key to its end. For height 20, that is about a million keys with 67 chains of up to 15 hashes each, around a billion hashes, which is feasible but not instant. Real designs cut this cost with further structure, such as trees of trees, and I did not model that.",
        ],
        callout: "Hash-based signatures are the case where security is easiest to state and the cost is in size and in the care needed to use each one-time key only once.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating the digest size as the security level. A 256-bit hash is assumed to give 128 bits of protection against collisions, and the parameters follow that assumption.",
          "Leaving out the checksum in Winternitz chains, which makes forgery easy.",
          "Using a tree for more messages than it has leaves.",
          "Forgetting that the signer, not the verifier, bears most of the computation.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Hash-based signatures tab, compare w = 4, 16 and 256", href: "/post-quantum-crypto-lab" },
      { label: "Dictionary: Grover's algorithm, the quantum attack on hash functions", href: "/dictionary/grovers-algorithm" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "Why are hash-based signatures considered conservative?", a: "Their security depends only on the hash function, which is also the least exotic assumption in cryptography." },
      { q: "What does w control?", a: "The trade between signature size and signing work. Larger w gives a shorter signature and more hashing." },
      { q: "Why a checksum?", a: "Without it, a forger could hash a revealed chain value further to forge a signature on a larger number." },
      { q: "How big is a Merkle signature?", a: "In the lab, 2,464 bytes at height 10 and w = 16, with a 32-byte public key." },
      { q: "Is the lab's SHA-256 real?", a: "Yes. It was checked against a reference implementation on three test inputs, including the standard abc example." },
    ],
    related: ["one-time-keys-and-signing-state", "sizes-and-the-cost-of-migration", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "one-time-keys-and-signing-state",
    title: "One-time keys and signing state: what happens when a key is used twice",
    summary: "Why a Lamport key must sign only once, how fast a reused key leaks, a formula for the forgery chance checked by simulation, and why stateful and stateless hash-based signatures differ in practice.",
    minutes: 7,
    sections: [
      {
        h: "What a signature reveals",
        p: [
          "In Lamport's scheme each bit of the message digest has two secret values behind it, one for 0 and one for 1. A signature reveals exactly one of the two for each position. After one signature, half of the secret values are public, and the forger knows, for each position, one value. A new message is forgeable only if its digest agrees with the signed digest at every position, which for 256 bits has probability 2⁻²⁵⁶. That is why one signature is safe.",
          "Sign a second message with the same key and the picture changes. At any position where the two digests differ, both secret values are now known. At positions where they agree, still only one is known. The forger now has a larger toolkit, and each extra signature enlarges it. The one-time in one-time signature is a rule that the signer must keep, and the mathematics does not enforce it.",
        ],
      },
      {
        h: "A formula for the leak",
        p: [
          "Suppose k messages are signed with the same Lamport key, and treat the digests as random bits. At a given position, the value for bit 0 is unknown to the forger only if all k digests had a 1 there, which has probability 2⁻ᵏ. The same holds for the value for bit 1. So at each position the forger knows the value for a given bit with probability 1 − 2⁻ᵏ. A random new message is forgeable when the forger knows the right value at every one of the d positions, so the chance is (1 − 2⁻ᵏ)^d.",
          "This is my own derivation from the structure of the scheme. For d = 256, it gives 8.6 × 10⁻⁷⁸ for k = 1, which is 2⁻²⁵⁶ as expected. For k = 2 it is 1.0 × 10⁻³², for k = 3 it is 1.4 × 10⁻¹⁵, for k = 4 it is 6.7 × 10⁻⁸, for k = 8 it is 0.367, and for k = 16 it is 0.996. The key is nearly harmless after one or two uses against a forger who gets a random message, and nearly open after eight.",
          "I tested the formula by simulation, using a 16-bit digest so that the events are common enough to count. For k = 2, 4, 8 and 16, with 200,000 trials each, the simulation matched the formula to within 0.0004. For k = 1 the formula is 1.5 × 10⁻⁵ at 16 bits and the simulation saw none in 200,000, which is consistent, since about 3 were expected and the count is too small to distinguish.",
        ],
        table: "hash",
      },
      {
        h: "Why this is not the whole danger",
        p: [
          "The figure above is for a random message. A real forger does not need that. A forger who can choose the message, or who can ask the signer to sign messages of their choice, does better. If the forger collects two signatures, they can pick any message whose bits at each position fall within the positions they know, and with a few signatures they can search through many candidate messages, and the digest function constrains which digests they can reach. I did not model a chosen-message forger, and I do not claim any figure for it. The safe reading is that a reused key is broken in the sense that the security proof no longer applies, and a numerical estimate for a random message is a lower bound on the harm, not a safe level.",
        ],
      },
      {
        h: "Stateful and stateless schemes",
        p: [
          "A Merkle tree has 2^h one-time keys, and the signer must never use one twice. That means keeping a counter and updating it before each signature, in storage that survives crashes and backups. This is a stateful scheme. I recall that two stateful hash-based schemes, XMSS and LMS, were standardised in RFCs, and I cite that from memory. They are conservative, and they put a heavy burden on the signer: restoring a server from an old backup can make the counter go backward and reuse a key.",
          "A stateless scheme avoids the counter. SPHINCS+, which became SLH-DSA, as I recall, picks a leaf at random from an enormous tree, so large that the chance of picking the same one twice is negligible. The cost is a bigger signature. The lab's size table lists SLH-DSA-128s at 7,856 bytes and SLH-DSA-128f at 17,088, from memory of the standard, against 2,464 for the Merkle example above. That is a factor of 3 to 7. The faster variant, the f one, trades size for signing speed.",
        ],
      },
      {
        h: "Worked example: a signer that is restored from backup",
        p: [
          "A server signs software releases with a height-10 Merkle tree, which has 1,024 keys. It has signed 300 releases, so the counter is at 300. A disk fails, and the server is restored from a backup made when the counter was 280. The next 20 signatures reuse the keys 280 to 299. Each of those keys was used twice, with different messages. For a Winternitz key, reuse does not hand a forger a free pass in the way the simple Lamport count suggests, since the chains work differently, but the proof no longer covers it, and the loss is of the same kind: the revealed chain values for two different messages let a forger cover more of the space of messages than one signature does. I did not compute a figure for Winternitz reuse.",
          "The lesson is practical. A stateful scheme has to be run like a database with transactions, and the failure mode is a quiet one. Nothing visible happens until someone looks for a forgery.",
        ],
        callout: "A one-time key is a rule about operations, not a property of the mathematics. Where the state cannot be guaranteed, a stateless scheme is the safer choice, at the cost of larger signatures.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a reused key as slightly weaker. It is outside what the security argument covers.",
          "Taking the random-message forgery chance as the whole risk.",
          "Forgetting backups, clones of virtual machines and failover when planning state.",
          "Using a stateful scheme in a system where the state cannot be made durable.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Hash-based signatures tab, move the reuse slider from 1 to 16", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Hash-based signatures from Lamport to Merkle", href: "/post-quantum-crypto-lab/hash-based-signatures-from-lamport-to-merkle" },
      { label: "Dictionary: post-quantum cryptography", href: "/dictionary/post-quantum-cryptography" },
    ],
    faq: [
      { q: "Why is a Lamport key one-time?", a: "Each signature reveals half of the secret values, and each further signature reveals more, until a forger can sign messages of their own." },
      { q: "How many reuses are tolerable?", a: "None, by the design. The formula is a lower bound on the harm for a random message and does not account for a forger who chooses messages." },
      { q: "What is a stateful scheme?", a: "One where the signer keeps a counter of which one-time keys are used. XMSS and LMS are of this kind, as I recall." },
      { q: "What is the stateless alternative?", a: "SLH-DSA, derived from SPHINCS+, which picks keys at random from a huge tree and has larger signatures." },
      { q: "Does the lab simulate a forger?", a: "Only the random-message case, with 16-bit digests to check the formula. A chosen-message forger is not simulated." },
    ],
    related: ["hash-based-signatures-from-lamport-to-merkle", "sizes-and-the-cost-of-migration", "what-post-quantum-cryptography-is"],
  },
  {
    slug: "sizes-and-the-cost-of-migration",
    title: "Sizes and the cost of migration: what post-quantum schemes cost and what the lab leaves out",
    summary: "How much larger keys and signatures are, how the bytes add up in a connection, why harvest-now-decrypt-later and signatures call for different urgency, and the limits of a toy lab.",
    minutes: 7,
    sections: [
      {
        h: "The size table",
        p: [
          "The table lists public key and ciphertext or signature sizes for the final lattice and hash-based standards, with common classical schemes for comparison. The post-quantum figures are cited from memory of FIPS 203, 204 and 205, and the classical ones are the usual sizes for X25519, RSA-2048 and ECDSA with the P-256 curve. I am confident of the order of magnitude and less of every digit, so check the standards before quoting a figure.",
          "The pattern is clear. A key exchange grows from 32 bytes each way to a public key of 800 to 1,568 bytes and a ciphertext of 768 to 1,568. A signature grows from 64 bytes to 2,420 to 4,627 for the lattice scheme, and 7,856 to 17,088 for the hash-based one, whose public key is only 32 bytes. Lattice schemes are in the middle of the range. Hash-based schemes have the smallest keys and the largest signatures.",
        ],
        table: "sizes",
      },
      {
        h: "Adding up a connection",
        p: [
          "The lab adds the sizes for one key exchange and one signature. With X25519 and ECDSA the sum is 32 + 32 + 64 + 64 = 192 bytes. With ML-KEM-768 and ML-DSA-65 it is 1,184 + 1,088 + 1,952 + 3,309 = 7,533 bytes, 39 times as many. With ML-KEM-768 and SLH-DSA-128s it is 2,272 + 32 + 7,856 = 10,160, about 53 times. These sums are my own arithmetic from the table.",
          "They understate a real handshake in one way and overstate it in another. They understate it, because a real connection sends a certificate chain with several signatures and several public keys, and each would grow. They overstate it for a connection that resumes an earlier session and needs no new signatures. The factor is a guide to the direction and size of the effect, and not a measurement of any protocol.",
          "A concern that I recall from deployment discussions is that a key share of around 1,200 bytes sits close to the size of a single network packet, so a handshake that used to fit in one packet may need two. I cannot quote measured effects from memory, and the lab does not simulate networks.",
        ],
      },
      {
        h: "Who needs to move first",
        p: [
          "The urgency differs between encryption and signatures. An adversary who records encrypted traffic today can store it and decrypt it later if a quantum computer arrives, a threat often called harvest now, decrypt later. For data that must stay secret for many years, that is a reason to move key exchange early. A signature is different: a forged signature is useful only at the moment it is checked, so an adversary with a quantum computer in the future cannot go back and forge a signature that was already accepted. The signatures that need care are the long-lived ones, such as a root certificate or firmware that must be trusted for decades.",
          "Michele Mosca's argument, as I recall, is an inequality. If x is how long the data must stay secret, y is how long migration takes, and z is how long until a quantum computer breaks the scheme, then there is a problem if x + y is greater than z. With invented numbers for illustration: data to stay secret for 15 years, a migration of 7 years, and a machine in 20 years gives 22 against 20, which is a problem. Nobody knows z, and the migration timeline lab of a later part of this series takes up how to reason about it.",
        ],
      },
      {
        h: "What the lab leaves out",
        list: [
          "Speed. The lattice schemes are, as I recall, fast on ordinary hardware, and the hash-based signing is slow in the stateless forms. The lab measures no timings.",
          "Security levels. The three ML-KEM sizes correspond to different security categories, and the lab does not model what attacks cost at each.",
          "Real lattice attacks and parameters. The toy has n = 16 and the real schemes have structured modules with much larger dimensions.",
          "Side channels. Implementations can leak through timing or power, which has nothing to do with the mathematics and is a major part of real work.",
          "Hybrid designs, which combine a classical and a post-quantum exchange so that the connection stays safe if either holds.",
          "Protocol and hardware effects, such as constrained devices, smart cards and certificates.",
        ],
      },
      {
        h: "Worked example: a device with 4 KiB of room",
        p: [
          "A small embedded device can hold a public key and one signature in a 4,096-byte buffer. With ECDSA, 64 + 64 = 128 bytes fit with a lot of room. With ML-DSA-65, 1,952 + 3,309 = 5,261 bytes do not. ML-DSA-44 gives 1,312 + 2,420 = 3,732, which fits with 364 bytes to spare. SLH-DSA-128s has 32 + 7,856 = 7,888 bytes, which does not. So on this device, only the smallest lattice parameter set fits, and a design might need a different protocol, such as sending the signature in pieces. The sums are my own, and the example is invented to show how sizes constrain choices.",
        ],
        callout: "Moving to post-quantum cryptography is mostly an engineering project about bytes, state, time and trust in new assumptions. The lab can show the sizes and the mechanisms, and it cannot say how safe any scheme is.",
      },
      {
        h: "Common mistakes",
        list: [
          "Treating all quantum threats as equally urgent. Stored encrypted data and long-lived signatures are the first concerns.",
          "Comparing sizes without the protocol around them.",
          "Assuming that a bigger classical key is safe. Larger RSA keys do not defeat Shor's algorithm, only make it somewhat more work.",
          "Quoting sizes from memory without checking the standard.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Sizes and cost tab, choose ML-KEM-768 with ML-DSA-65", href: "/post-quantum-crypto-lab" },
      { label: "Myth: bigger RSA keys make it quantum-safe", href: "/myths/bigger-rsa-keys-make-it-quantum-safe" },
      { label: "Myth: post-quantum and quantum cryptography are the same", href: "/myths/post-quantum-and-quantum-cryptography-same" },
    ],
    faq: [
      { q: "Which post-quantum signature is smallest?", a: "Of the three standards listed, ML-DSA-44 at about 2.4 KB. The hash-based SLH-DSA has a 32-byte public key but signatures of 7.9 to 17 KB." },
      { q: "What is harvest now, decrypt later?", a: "Recording encrypted traffic today to decrypt it once a quantum computer exists. It is the reason key exchange is treated as more urgent than signatures." },
      { q: "Do post-quantum schemes run slowly?", a: "As I recall, the lattice schemes are fast. The lab does not measure speed." },
      { q: "Are the sizes exact?", a: "They are cited from memory. Check FIPS 203, 204 and 205 before relying on a figure." },
      { q: "What is a hybrid scheme?", a: "A design that runs a classical and a post-quantum exchange together, so the connection is safe if either is unbroken. Its sizes add." },
    ],
    related: ["what-post-quantum-cryptography-is", "hash-based-signatures-from-lamport-to-merkle", "reproduce-the-post-quantum-lab-in-python"],
  },
  {
    slug: "reproduce-the-post-quantum-lab-in-python",
    title: "Reproduce the post-quantum lab in Python with NumPy",
    summary: "A script that computes the hash-based signature sizes, simulates the toy lattice encryption against the Gaussian formula, and runs the elimination attack with and without noise, with its real output.",
    minutes: 7,
    sections: [
      {
        h: "Why a second implementation",
        p: [
          "The lab's engine is written in TypeScript and runs in your browser. It has a SHA-256 written by hand and a random number generator of its own, so a mistake in either could produce plausible numbers. The script below is a second implementation of the same ideas in Python with NumPy, using the standard library hash and NumPy's generator. If the two agree, the lab's engine does what its description says.",
          "They did agree. The hash matched the reference on three test inputs, including the empty string and a thousand letters a. The signature sizes matched exactly. The failure rate of the toy encryption matched within the run-to-run spread, and the elimination success rates matched the exact probability that all errors vanish. The script needs NumPy only, and runs in about four seconds.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide, with the fixed seeds in it. A rerun with the same library versions gives the same numbers.",
        ],
        code: OUT,
      },
      {
        h: "How to read it",
        list: [
          "The Winternitz lines give 128 + 5, 64 + 3 and 32 + 2 chains and signatures of 4,256, 2,144 and 1,088 bytes, which are the lab's numbers. The Lamport signature is 256 × 32 = 8,192 bytes and the public key 512 × 32 = 16,384.",
          "A Lamport key reused eight times is forgeable for a random message with chance 0.3672, the lab's 0.367.",
          "The toy encryption fails 0.05 percent of the time at sigma = 4, 1.7 percent at 6 and 6.9 percent at 8, against 0.03, 1.68 and 7.27 percent from the formula. The lab's own simulation gave 7.58 percent at sigma = 8 with 20,000 bits. The differences are within the spread of about 0.2 percentage points between runs, which comes from the 20 messages that share each key.",
          "Elimination recovered the secret every time with no noise, 4.9 percent of the time at sigma = 0.5 and none of the 3,984 trials at sigma = 1. The expected share for sigma = 0.5 is 0.683 to the power 8, which is 4.7 percent.",
        ],
      },
      {
        h: "What each part does",
        p: [
          "The function wots computes the number of chains for a hash of nb bytes. It divides 8 × nb bits by log₂ w and rounds up for the message chains, and takes the checksum chains from the largest checksum the message could produce. The signature is one hash value per chain.",
          "The function lwe_fail makes a key, draws a random subset of the equations for each bit, and decrypts with the residue test. It reuses a key for 20 bits before making a new one, as the lab does. The formula in the loop takes the standard deviation of the sum as the square root of m/2 times sigma squared plus 1/12, and the failure chance as the complementary error function of q/4 over that, divided by the square root of 2.",
          "The function solve is Gaussian elimination modulo a prime. It finds a pivot in each column, scales the row by the modular inverse of the pivot, and clears the column in all other rows. A singular matrix is skipped, which happens in under 1 percent of cases for q = 257.",
        ],
      },
      {
        h: "How the two implementations compared",
        p: [
          "I compared the lab's engine and a separate NumPy script over several seeds. At sigma = 8 the engine's mean over twelve seeds of 60,000 bits was 0.0738 with a spread of 0.0021 between seeds, and the NumPy mean over six seeds was 0.0729 with a spread of 0.0024. The formula gave 0.0727. A first comparison at a single seed showed a gap of about 5 percent, which looked like a bug and turned out to be the spread between seeds, since the 60,000 bits come from only 3,000 keys. I only know that by repeating the runs, and it is a good reason to report spread whenever a simulation shares randomness between its trials.",
        ],
      },
      {
        h: "Worked example: reading the elimination lines",
        p: [
          "Look at the three lines for n = 8. With sigma = 0 the secret is recovered in all 3,985 trials that had an invertible matrix. With sigma = 0.5 the rate is 4.9 percent, and with sigma = 1.0 it is zero in 3,984 trials. The exact answer for sigma = 1.0 is about 0.04 percent, from the lab's longer run, so zero in about 4,000 trials is what to expect, since the expected count is under two.",
          "That is a useful habit when reading any simulation: ask what count the rate implies. A rate of zero in four thousand trials rules out rates above about one in thirteen hundred, and says nothing about smaller ones. The lab's table of 1,500 trials per cell can only resolve rates down to about one in five hundred, which is why that table shows a single success in 1,500 trials, 0.07 percent, for the sigma = 1 and n = 8 cell, when the rate is about 0.04 percent.",
        ],
      },
      {
        h: "Extending the script",
        list: [
          "Add a loop over q in 257, 521 and 1,031 and compare the failure rate at a fixed sigma. The formula predicts it falls as q grows, and the lab's second selector shows the same.",
          "Compute the exact distribution of the noise sum by convolving the discrete error distribution, which would replace the Gaussian formula. I have not done this.",
          "Replace the bit encryption by an encryption of a small integer, and see how the margin shrinks. This is the step towards the many-bit schemes of the real standards.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Comparing a single run of each program. Only averages over several seeds are comparable here.",
          "Forgetting that rounding differs. NumPy rounds halves to even and the lab rounds halves up, which is invisible at these noise values.",
          "Reading agreement as a security statement. It confirms that the lab simulates its description. It does not show that the description is a secure scheme, and at n = 16 it is not.",
          "Using this toy for anything but learning.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Noisy encryption tab at sigma 4, 6 and 8", href: "/post-quantum-crypto-lab" },
      { label: "Lab: compare with the Why noise matters tab at n = 8", href: "/post-quantum-crypto-lab" },
      { label: "Guide: Noise, failure rates and parameters", href: "/post-quantum-crypto-lab/noise-failure-rates-and-parameters" },
    ],
    faq: [
      { q: "Do I need a cryptography library?", a: "No. The script uses hashlib from the standard library and NumPy." },
      { q: "How long does it take?", a: "About four seconds on an ordinary computer." },
      { q: "Will I get the same numbers?", a: "The sizes exactly. The simulated rates only up to the seed spread, which is of the order of 0.2 percentage points at sigma = 8." },
      { q: "Can I use this toy to encrypt data?", a: "No. At n = 16 the secret can be recovered by methods outside the script, and the scheme has no protection against chosen ciphertexts." },
      { q: "Where does the 4.7 percent come from?", a: "It is the probability that all eight rounded errors are zero, 0.683 to the eighth power." },
    ],
    related: ["noise-failure-rates-and-parameters", "why-noise-defeats-elimination", "hash-based-signatures-from-lamport-to-merkle"],
  },
];

export function getGuide(slug: string): PqGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
