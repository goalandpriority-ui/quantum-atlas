export const BOSON_REVIEWED = "December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "hom" | "avg" | "cost" | "loss";
};

export type BosonGuide = {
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
  { label: "S. Aaronson and A. Arkhipov, “The computational complexity of linear optics” (2011)", note: "The paper that defined boson sampling and argued that exact classical sampling would have unlikely consequences in complexity theory. Also listed in this site's research section.", href: "/research/aaronson-arkhipov-boson-sampling-2011" },
  { label: "H.-S. Zhong et al., Jiuzhang photonic advantage experiment (2020)", note: "A Gaussian boson sampling experiment on this site's research list.", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
  { label: "L. S. Madsen et al., Borealis photonic advantage experiment (2022)", note: "A programmable Gaussian boson sampling experiment on this site's research list.", href: "/research/madsen-borealis-photonic-advantage-2022" },
  { label: "C. Oh et al., classical algorithm for Gaussian boson sampling (2024)", note: "A classical simulation response to the photonic advantage claims. See the site's page for what it reports.", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
  { label: "C. K. Hong, Z. Y. Ou and L. Mandel, “Measurement of subpicosecond time intervals between two photons by interference,” Physical Review Letters (1987)", note: "The two-photon interference effect that boson sampling builds on. Cited from memory." },
  { label: "H. J. Ryser, Combinatorial Mathematics (1963)", note: "The inclusion-exclusion formula for the permanent used in the lab. Cited from memory." },
  { label: "L. G. Valiant, “The complexity of computing the permanent,” Theoretical Computer Science (1979)", note: "Showed that computing the permanent is as hard as counting problems in the class called #P. Cited from memory." },
  { label: "A. Arkhipov and G. Kuperberg, “The bosonic birthday paradox” (2012)", note: "Studies when output collisions can be ignored, in terms of the number of modes against photons. Cited from memory." },
  { label: "P. Clifford and R. Clifford, “The classical complexity of boson sampling” (2018)", note: "A classical sampling algorithm with cost of order n 2^n per sample. Cited from memory." },
  { label: "S. Aaronson and D. J. Brod, “BosonSampling with lost photons” (2016)", note: "Hardness arguments when a few photons are lost. Cited from memory." },
  { label: "C. S. Hamilton et al., “Gaussian boson sampling,” Physical Review Letters (2017)", note: "Introduced the squeezed-light variant that the Jiuzhang and Borealis experiments use. Cited from memory." },
];

const DEMO = `import itertools, math
import numpy as np

def permanent(A):
    n = len(A)
    return sum(np.prod([A[i, p[i]] for i in range(n)]) for p in itertools.permutations(range(n)))

def patterns(m, n):
    if m == 1:
        yield (n,)
        return
    for a in range(n, -1, -1):
        for rest in patterns(m - 1, n - a):
            yield (a,) + rest

def distribution(U, n):
    m = len(U)
    out = []
    for s in patterns(m, n):
        rows = [k for k, c in enumerate(s) for _ in range(c)]
        A = U[np.ix_(rows, range(n))]
        f = np.prod([math.factorial(c) for c in s])
        out.append((s, abs(permanent(A)) ** 2 / f, permanent(abs(A) ** 2).real / f))
    return out

m = 4
F = np.array([[np.exp(2j * np.pi * a * b / m) for b in range(m)] for a in range(m)]) / np.sqrt(m)

for n in (2, 3):
    d = distribution(F, n)
    print("photons", n, "total", round(sum(x[1] for x in d), 10), round(sum(x[2] for x in d), 10))
    for s, pb, pd in d[:4]:
        print("  ", s, "boson", round(pb, 6), "distinguishable", round(pd, 6))

bs = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
print("beam splitter", [(s, round(pb, 3)) for s, pb, pd in distribution(bs, 2)])`;

export const guides: BosonGuide[] = [
  {
    slug: "what-boson-sampling-is",
    title: "What boson sampling is",
    summary: "A sampling task in which identical photons pass through a network of beam splitters, and the probabilities of the output patterns are given by permanents.",
    minutes: 8,
    sections: [
      {
        h: "The setup in plain words",
        p: [
          "Boson sampling is a deliberately narrow idea. Take m optical channels, called modes, and a network of beam splitters and phase shifters that mixes them. Send one photon into each of the first n modes and leave the rest empty. After the network, count the photons that arrive in each output mode. The result is a pattern, such as one photon in mode 2, one in mode 5 and one in mode 7. Run the experiment again and you generally get a different pattern. The task is to produce patterns with the same probabilities as the real device.",
          "That is all. There is no algorithm that solves a useful problem, no data input and no answer to verify. The reason anyone cares is that the output probabilities have a special mathematical form that is believed to be hard for a classical computer to reproduce, while the experiment is much simpler to build than a universal quantum computer. It needs single photons, a passive network and detectors, and no gates that depend on the measurement results.",
        ],
      },
      {
        h: "Where the permanent comes from",
        p: [
          "A network of beam splitters and phase shifters acts on the modes as an m by m unitary matrix U. A single photon entering mode j leaves in mode i with probability equal to the squared magnitude of the entry of U in row i and column j. For several identical photons the amplitudes of all the different ways they can travel add before squaring. The sum over ways, taken over all assignments of photons to output modes, is a permanent of a submatrix of U: an n by n matrix whose rows are the occupied output modes and whose columns are the input modes that held photons.",
        ],
        formula: [
          "P(output pattern s) = |Perm(U_s)|² / (s₁! s₂! ... s_m!)",
          "Perm(A) = Σ over permutations σ of  A[1,σ(1)] · A[2,σ(2)] · ... · A[n,σ(n)]",
        ],
        callout: "The permanent is the determinant with every minus sign replaced by plus. That small change moves it from easy to believed-hard.",
      },
      {
        h: "What the lab computes",
        p: [
          "The lab builds a random unitary of your chosen size, enumerates every output pattern and computes the exact probability of each by the permanent formula. It does the same for distinguishable particles, which would be photons that carry different labels such as different colours or arrival times, for which the amplitudes do not add and the probability becomes the permanent of the squared magnitudes. Comparing the two shows what the interference does. The total probability of all patterns is one in both cases, and the lab prints it as a check.",
          "For two photons on a beam splitter the effect is as simple as it gets, and the first tab shows it. For more photons the number of patterns grows quickly. With n photons in m modes there are C(m + n − 1, n) patterns, which is 165 for three photons in nine modes and 1,365 for four photons in twelve modes, as the table of averages on the page shows.",
        ],
      },
      {
        h: "Why it is believed to be hard, as I recall",
        p: [
          "The argument in the original paper by Aaronson and Arkhipov is, as I recall it, a complexity-theoretic one. Computing the permanent of a general matrix is as hard as a whole class of counting problems, a result due to Valiant. If a classical computer could sample exactly from the boson sampling distribution in polynomial time, then some of those counting problems could be approached in a way that would collapse a standard hierarchy of complexity classes, which most theorists consider unlikely. The paper goes on to give further conjectures about approximate sampling, and those conjectures are the less settled part.",
          "I want to stress what this does and does not say. It is an argument about the exact problem and about asymptotic scaling for the ideal model. It does not say that a given experiment with a few dozen photons, with loss and imperfect photons, cannot be simulated on a classical computer today. That depends on the details of the experiment and on how clever the classical algorithms are, and it has been contested, as the guide on verification explains.",
        ],
      },
      {
        h: "Boson sampling versus other quantum models",
        list: [
          "It is not universal. Linear optics with single photons and counting at the end cannot, by itself, run arbitrary quantum circuits.",
          "It has no known practical application. The task is a demonstration of hardness, not a solution to a user's problem.",
          "It is special among sampling proposals because the ideal version needs no entangling gates and no adaptive measurement.",
          "The Gaussian variant, in which squeezed light replaces single photons, is what the large published experiments use. It is covered in a later guide.",
        ],
      },
      {
        h: "What the lab does not do",
        p: [
          "It does not model any detector, source or fabrication defect, apart from the simple loss estimate on the last tab. It uses ideal single photons, perfect indistinguishability, a lossless network and detectors that resolve the number of photons. It handles three or four photons in at most ten modes in the interactive tab, because it enumerates every pattern. Those sizes are far from anything that would challenge a classical computer, and they are chosen so you can see the mathematics.",
        ],
        callout: "Small sizes show the mechanism. They say nothing about whether a real experiment is beyond classical simulation.",
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Algorithm page: boson sampling", href: "/algorithms/boson-sampling" },
      { label: "Research: Aaronson and Arkhipov, 2011", href: "/research/aaronson-arkhipov-boson-sampling-2011" },
    ],
    faq: [
      { q: "Is boson sampling a quantum computer?", a: "It is a restricted quantum device. It is not universal and does not run general algorithms, but it produces a distribution that is believed hard to sample classically in the ideal case." },
      { q: "What is a mode?", a: "One channel that light can occupy, such as a waveguide or a spatial path. A photon in a mode is a photon in that channel." },
      { q: "Why single photons?", a: "The ideal task uses exactly one photon per occupied input so that the amplitudes form a permanent of a submatrix with no repeated columns." },
      { q: "What does a measurement give?", a: "A list of how many photons arrived in each output mode, one random pattern per run." },
      { q: "Does anyone use it for something?", a: "As far as I know, it is used as a demonstration of beyond-classical sampling, and there are proposals for uses of the Gaussian variant that remain research ideas." },
    ],
    related: ["hong-ou-mandel-and-bunching", "permanents-and-the-cost-of-exact-calculation", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "hong-ou-mandel-and-bunching",
    title: "Hong–Ou–Mandel interference and bunching",
    summary: "The two-photon effect behind boson sampling, worked through on a beam splitter and then on a four-mode network, with the numbers.",
    minutes: 9,
    sections: [
      {
        h: "Two photons on a beam splitter",
        p: [
          "Put one photon into each input of a 50:50 beam splitter. A classical intuition says each photon is transmitted or reflected with probability one half, independently, so both photons leave in different outputs half the time and in the same output the other half. Quantum mechanics says something else for identical photons. The amplitude for both to be transmitted and the amplitude for both to be reflected have opposite signs, and when the photons cannot be told apart the two amplitudes cancel. The photons never leave in different outputs. They always leave together, in the same output, which one it is being random.",
          "This is the Hong–Ou–Mandel effect, first observed in 1987 as I recall. It is used in the laboratory as a test of how identical two photons are: the closer to zero the coincidence rate falls, the more indistinguishable the photons. In the lab's first tab, the overlap slider x does that job, with x = 1 for identical photons and x = 0 for photons that can be told apart by some property such as arrival time or colour.",
        ],
        formula: [
          "P(one in each output) = r² + (1 − r)² − 2 x r (1 − r)",
          "50:50 splitter, r = 1/2:  P = (1 − x) / 2",
          "Both in output 1 = both in output 2 = (1 − P) / 2",
        ],
      },
      {
        h: "Check the formula with the permanent",
        p: [
          "For the beam splitter with reflectivity r the unitary has entries √r and √(1 − r) with a minus sign on one entry. The two-by-two permanent for the pattern with one photon in each output is the product of the diagonal entries plus the product of the off-diagonal ones, which is −r + (1 − r) = 1 − 2r. The probability is the square, (1 − 2r)², which is zero at r = 1/2 and equals the first line of the formula at x = 1. The lab's table compares the closed formula with the engine's permanent at x = 1 and both give zero for the 50:50 splitter. For x = 0 the formula gives r² + (1 − r)², the classical result. The in-between values come from the model that mixes the interfering and non-interfering contributions, which I use as a standard two-photon treatment and not as something derived on the page.",
        ],
        table: "hom",
      },
      {
        h: "Bunching in a four-mode network",
        p: [
          "To see the effect with more outputs, take the discrete Fourier transform network on four modes, a unitary with every entry of magnitude one half and phases that are multiples of 90 degrees. Send photons into modes 0 and 1. I computed the full output distribution with the engine and with an independent NumPy script, and they agree exactly. For identical photons the pattern with one photon in mode 0 and one in mode 2 has probability 0. For distinguishable photons the same pattern has probability 0.125. The patterns with both photons in mode 0, or both in mode 1, have probability 0.125 for bosons against 0.0625 for distinguishable photons: double.",
          "So interference does two things at once. It forbids some outcomes completely, a suppression, and it enhances others, a bunching. Neither effect is visible in the single-photon statistics of any individual mode. Both come from the cross terms between the paths.",
        ],
      },
      {
        h: "Three photons: stronger bunching",
        p: [
          "With three photons in the same four-mode network the effect grows. The pattern with all three photons in mode 0 has probability 0.09375 for bosons and 0.015625 for distinguishable particles, a factor of six. The pattern with two photons in mode 0 and one in mode 1 has probability 0.03125 for bosons and 0.046875 for distinguishable, so it is suppressed. Overall the bosonic distribution is more concentrated on collision patterns than the distinguishable one. The factor of six equals 3! and is not an accident. For a pattern that puts all n photons in one output mode, every row of the submatrix is the same, so the permanent is n! times the product of that row's entries. Squaring and dividing by n! gives n! times the product of the squared magnitudes for bosons, and the distinguishable probability is just that product. So the ratio is exactly n! for any network, which is this page's own short derivation and agrees with the factor of 2 for two photons and 6 for three.",
        ],
        callout: "These numbers are exact outputs of the lab's engine on the four-mode Fourier network, and match an independent NumPy computation.",
      },
      {
        h: "Why this is the root of the hardness",
        p: [
          "For two photons the interference is a sum of two terms and is easy to compute. For n photons it is a sum of n! terms, one for each way of pairing photons with output modes, and the terms interfere with signs and phases. The pattern that makes a good classical algorithm impossible to find so far, if the hardness belief is correct, is that the sum has so many terms with no structure that cancellations cannot be predicted cheaply. For distinguishable photons the amplitudes do not interfere, the probability is a sum of non-negative terms and a classical computer can sample it efficiently, as I recall, by following the particles one at a time.",
          "This is why indistinguishability matters so much to the experiments. The less identical the photons, the closer the distribution gets to the easy distinguishable one. The overlap x in the first tab is the simplest version of that dial.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the dip as a loss of photons. The photons are not lost. They bunch into the same output, so the total remains one.",
          "Thinking that distinguishability means different positions. It means any property that, in principle, tells the photons apart: arrival time, frequency, polarisation or spatial shape.",
          "Treating the partial-overlap formula as exact for many photons. It is a two-photon result.",
          "Assuming bosons always bunch. Individual patterns can be suppressed, as the lab shows with the zero-probability pattern.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Two photons tab", href: "/boson-sampling-lab" },
      { label: "Lab: the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Guide: Permanents and the cost of exact calculation", href: "/boson-sampling-lab/permanents-and-the-cost-of-exact-calculation" },
    ],
    faq: [
      { q: "Why does the dip reach zero only for a 50:50 splitter?", a: "Because the cancellation needs the two terms to have equal size. With a different reflectivity they are unequal and a coincidence remains." },
      { q: "Is this a particle effect or a wave effect?", a: "It needs photons that are identical, and it is a two-photon interference. A classical wave with the same intensity does not show the complete dip." },
      { q: "Why do the photons stay together?", a: "The interference redirects the probability into outcomes where both are in the same output. The total probability stays one." },
      { q: "What is x in the lab?", a: "The overlap of the two photons' other properties, such as arrival time. One means identical, zero means perfectly distinguishable." },
      { q: "Is the three-photon factor of six general?", a: "Yes, for the pattern with all photons in one output mode: the bosonic probability is exactly n! times the distinguishable one for any network, from the structure of the permanent when all rows are equal." },
    ],
    related: ["what-boson-sampling-is", "output-distribution-of-a-random-network", "photon-loss-and-imperfect-sources"],
  },
  {
    slug: "permanents-and-the-cost-of-exact-calculation",
    title: "Permanents and the cost of exact calculation",
    summary: "Why the permanent is hard, how Ryser's formula computes it in about n times 2 to the n steps, and what the growth looks like in numbers.",
    minutes: 9,
    sections: [
      {
        h: "Determinant and permanent",
        p: [
          "The determinant and the permanent of an n by n matrix are sums over the same n! permutations. In the determinant each term carries a sign, plus or minus according to the parity of the permutation. In the permanent every term is added with a plus. The determinant can be computed in a number of steps that grows like n cubed, because row operations preserve it up to simple factors. The permanent does not survive row operations, and so far no method of that kind exists. Valiant showed in 1979, as I recall, that computing the permanent exactly is as hard as counting problems in a class called #P, which is believed to be beyond what polynomial-time computers can do.",
          "There is a physical echo of this. Identical fermions, such as electrons, have amplitudes that combine into a determinant, and sampling their outputs is classically easy. Identical bosons give a permanent. The mathematics of exchange symmetry is the whole difference between a task that a laptop does and one that is believed to be hard.",
        ],
      },
      {
        h: "Ryser's formula",
        p: [
          "The best general-purpose exact methods use inclusion and exclusion over subsets of columns. For each non-empty subset S of the columns, sum each row over the columns in S, multiply those n row sums together, and add the product with a sign that depends on the size of S. There are 2ⁿ − 1 subsets and each needs a product of n numbers, so the naive count is of order n² 2ⁿ. Visiting the subsets in Gray-code order, so that each differs from the previous one by a single column, lets each row sum be updated with one addition, and the count falls to about n 2ⁿ. That is what the lab's code does.",
        ],
        formula: [
          "Perm(A) = (−1)ⁿ Σ over non-empty column subsets S of (−1)^|S| · Π over rows i of ( Σ over j in S of A[i,j] )",
          "operations ≈ n · 2ⁿ with Gray-code updates",
        ],
      },
      {
        h: "The numbers",
        table: "cost",
        p: [
          "The table converts the count into time on an invented machine that does a billion such operations per second. At 30 photons one permanent takes about half a minute. At 40 it takes about 12 hours. At 50 it takes about two years. At 60 it takes thousands of years. These figures are this page's own arithmetic. The point is the shape: each added photon doubles the cost, so ten more photons multiply it by about a thousand.",
          "In the browser the lab measures the same doubling. On the machine I used for testing, a 20 by 20 permanent took roughly a quarter of a second, and your time will differ. Run the timing in the Permanent cost tab and look at the ratio column. Two extra photons should multiply the time by roughly four to five, with noise in the fast early rows.",
        ],
      },
      {
        h: "Exact calculation is not the same as sampling",
        p: [
          "It would be wrong to read the table as the cost of simulating an experiment. A simulation needs to produce samples, not to list every probability. There are classical algorithms that draw a sample by computing a modest number of permanents, with a cost of order n 2ⁿ per sample as I recall from the Clifford and Clifford paper in the references. That is the same exponential growth, but the method scales to larger photon counts than full enumeration, and it makes the boundary of what a laptop or a supercomputer can simulate a question about the photon number n, which is in the tens, and not about the number of patterns.",
          "The number of patterns is much worse. With m = n² modes the table shows 10¹³ patterns for ten photons and 10⁸⁰ for forty, so no method can enumerate the distribution. Sampling avoids that by choosing one photon's destination at a time, with probabilities that each need permanents of growing size.",
        ],
        callout: "Exact enumeration fails early. Sampling is far cheaper, but the best known general methods still grow exponentially in the photon number.",
      },
      {
        h: "Approximation and structure",
        p: [
          "There are classes of matrices for which the permanent is easier. Matrices with small entries, low rank or sparse structure admit faster methods. Approximate permanents of non-negative matrices can be estimated efficiently by randomised algorithms, which is why the distinguishable-particle case is easy, as I recall. The hardness conjectures for boson sampling are about random complex matrices, for which approximation is expected to be hard too. I give that as the literature's claim, not as something the lab tests.",
        ],
      },
      {
        h: "Using the lab to check your understanding",
        list: [
          "Pick three photons and check that the sum of all pattern probabilities is one.",
          "Look at the total variation distance between the bosonic and distinguishable distributions. It is the amount of probability that differs.",
          "Time n = 16 and n = 18 and check that the ratio is near four.",
          "Compare the brute-force and Ryser results in the check line. They agree to rounding for n up to 7.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that the permanent is hard to write down. It is simple to define and hard to compute.",
          "Using the pattern count as the cost of sampling.",
          "Assuming the n 2ⁿ count is the best possible. It is the best I know of for general matrices, and I do not claim a lower bound.",
          "Forgetting that every probability also depends on a factor of the factorials of the occupation numbers when photons share a mode.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Permanent cost tab", href: "/boson-sampling-lab" },
      { label: "Guide: Verifying the output and spoofing", href: "/boson-sampling-lab/verifying-the-output-and-spoofing" },
      { label: "Research: Aaronson and Arkhipov", href: "/research/aaronson-arkhipov-boson-sampling-2011" },
    ],
    faq: [
      { q: "Why is the determinant easy but the permanent hard?", a: "Row operations leave the determinant simple to track, which gives a cubic algorithm. The permanent is not preserved by those operations, and no replacement is known." },
      { q: "Is the permanent known to need exponential time?", a: "No. It is believed to, in the sense that it is hard for a class of counting problems, but no unconditional exponential lower bound is known." },
      { q: "What is Gray-code order?", a: "A way of listing subsets so that each differs from the previous one by one element, which makes the updates cheap." },
      { q: "Does the lab compute the permanent of complex numbers?", a: "Yes. It handles complex entries by tracking real and imaginary parts." },
      { q: "Can GPUs or supercomputers break the exponential?", a: "They can shift the practical limit by a few photons, since each extra photon doubles the work, but they do not change the growth." },
    ],
    related: ["what-boson-sampling-is", "verifying-the-output-and-spoofing", "reproduce-the-boson-sampling-lab-in-python"],
  },
  {
    slug: "output-distribution-of-a-random-network",
    title: "The output distribution of a random network",
    summary: "What the probabilities look like for a random network, the clean closed form for collision-free outcomes, and how far bosons are from distinguishable particles.",
    minutes: 9,
    sections: [
      {
        h: "Random networks",
        p: [
          "Experiments and theory both use random unitary networks, drawn from the Haar measure, which is the uniform distribution on unitary matrices. The lab draws such a matrix by taking random complex Gaussian columns and orthonormalising them with the Gram–Schmidt procedure, and it checks that the result is unitary to about 10⁻¹⁶. Using a random network matters for two reasons. It avoids special structure that might make the permanents easy, and it makes averages computable, so general statements can be tested.",
        ],
      },
      {
        h: "A closed form that the lab checks",
        p: [
          "A pattern is collision-free when no output mode holds more than one photon. For n photons in m modes there are C(m, n) such patterns out of C(m + n − 1, n) patterns in all. I recall from the literature that the Haar average of the bosonic probability is the same for every pattern, so the average probability of a collision-free outcome is simply the ratio of those counts. The lab's average table tests this: it averages the exact probabilities over 60 random networks per row and prints the closed form beside it.",
        ],
        formula: ["average P(collision-free), bosons = C(m, n) / C(m + n − 1, n)"],
        table: "avg",
      },
      {
        h: "Reading the table",
        p: [
          "The numerical averages sit within about two points of the closed form in every row, for example 51.7 percent against 50.9 for three photons in nine modes, and 20.9 against 21.2 for four photons in eight modes. The remaining differences are the scatter you would expect from 60 draws. The distinguishable column is consistently higher. For three photons in nine modes it is 72 percent against 52. That is the bunching: bosons collide more often than distinguishable particles in a random network.",
          "The last two columns measure how different the two distributions are. The total variation distance is the largest possible difference in probability that any event can show. It is between 0.2 and 0.42 in these rows, so the boson and distinguishable distributions are substantially different and not nearly the same. The Kullback–Leibler divergence in nats is about 0.17 to 0.6. A rough use of it, in the guide on verification, is that the number of samples needed to tell the two distributions apart falls as the divergence grows.",
        ],
      },
      {
        h: "The regime with few collisions",
        p: [
          "When there are many more modes than photons, collisions become rare and experiments are easier to interpret, because each detector click is a single photon. I recall that Arkhipov and Kuperberg studied this under the name of the bosonic birthday paradox: collisions among n photons in m modes are unlikely when m grows faster than n², and the original hardness arguments assume a regime of that kind, with m of order n² or larger. The table shows the trend. For three photons the collision-free probability rises from 36 percent at six modes to 61 percent at twelve. Quadrupling the mode count to 48 would, by the closed form, give a ratio of C(48,3) / C(50,3) = 17,296 / 19,600, or about 88 percent. That figure is this page's own arithmetic from the formula and is not simulated.",
        ],
        callout: "Bosons collide more than distinguishable particles in a random network, and the excess fades as the number of modes grows relative to the photons.",
      },
      {
        h: "A worked example",
        p: [
          "Take three photons in nine modes. The number of patterns is C(11, 3) = 165, of which C(9, 3) = 84 are collision-free. If every pattern is equally likely on average, a typical pattern has probability 1/165, about 0.6 percent, and the collision-free ones together have 84/165, about 50.9 percent, which is the closed form. The lab's average over 60 random networks gives 51.7 percent. Now look at one network: in a single random network the probabilities of individual patterns scatter widely around 0.6 percent, with some patterns far above it and some near zero. That scatter is what the Many photons tab draws, and it is the reason the average, though neat, tells you little about any one pattern.",
          "The same arithmetic shows why more photons need many more modes. Four photons in nine modes give C(12, 4) = 495 patterns of which C(9, 4) = 126 are collision-free, or about 25 percent. Adding a fifth photon at nine modes gives C(13, 5) = 1,287 patterns and C(9, 5) = 126 collision-free ones, about 9.8 percent. Keeping collisions rare as photons are added means adding modes faster than photons. These are this page's own counts.",
        ],
      },
      {
        h: "What the big patterns look like",
        p: [
          "The Many photons tab draws the sixteen likeliest patterns for bosons next to the distinguishable probabilities for the same patterns. For small networks the most likely outcomes are often collision patterns, and individual probabilities fluctuate strongly from pattern to pattern, since each is the squared magnitude of a permanent of random complex numbers. The spread between patterns is wide, and a sample from a distribution this spiky is far from uniform. A classical imitation that outputs a uniform distribution over patterns, or one that follows distinguishable statistics, fails the simplest tests.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Treating the average as the probability of a particular pattern. Individual probabilities vary widely around the average.",
          "Applying the collision-free closed form to a fixed, non-random network. It is an average over random networks.",
          "Assuming rare collisions mean the problem is easy. The permanent is still hard for collision-free patterns.",
          "Using sixty draws and reading a one-point difference as meaningful. The scatter is of that size.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab, press New random network", href: "/boson-sampling-lab" },
      { label: "Guide: Hong–Ou–Mandel interference and bunching", href: "/boson-sampling-lab/hong-ou-mandel-and-bunching" },
      { label: "Guide: Verifying the output and spoofing", href: "/boson-sampling-lab/verifying-the-output-and-spoofing" },
    ],
    faq: [
      { q: "What is a Haar-random unitary?", a: "A unitary matrix drawn uniformly, in the sense that the distribution does not change if you multiply by any fixed unitary." },
      { q: "Why do bosons collide more than distinguishable particles?", a: "Interference raises the probability of outputs in which photons share a mode and lowers others. The net effect on collisions is an increase on average." },
      { q: "Is every pattern equally likely?", a: "On average over random networks the lab's results are consistent with that for bosons. For one network the probabilities differ strongly." },
      { q: "What is total variation distance?", a: "Half the sum of the absolute differences between the two probability tables. It is the largest difference in probability for any event." },
      { q: "Why not just use more modes?", a: "More modes help collisions but make the network larger and harder to build with low loss." },
    ],
    related: ["hong-ou-mandel-and-bunching", "verifying-the-output-and-spoofing", "photon-loss-and-imperfect-sources"],
  },
  {
    slug: "photon-loss-and-imperfect-sources",
    title: "Photon loss and imperfect sources",
    summary: "How loss, distinguishable photons and noisy detectors change the experiment, with the exponential fall in complete events, and what is known about hardness with loss.",
    minutes: 9,
    sections: [
      {
        h: "What a real experiment looks like",
        p: [
          "The ideal task needs n photons that are exactly identical, delivered on demand, a network with no loss, and detectors that count photons perfectly. None of these exists. Real single-photon sources are often probabilistic: a nonlinear crystal or waveguide produces photons in pairs at random times, and you wait for the right number to appear. Real networks absorb or scatter some light. Real detectors miss some photons, and sometimes click when nothing arrived. Each imperfection moves the output distribution away from the ideal one.",
          "Understanding which imperfections matter and how much is the central difficulty of boson sampling as an experimental programme. A device that is too imperfect produces output that a classical computer can mimic cheaply, and a device that is good enough has to be demonstrated, not assumed.",
        ],
      },
      {
        h: "Loss and the n-fold event rate",
        p: [
          "Suppose each photon independently survives the whole path with probability η. The chance that all n arrive at detectors is ηⁿ. The table shows what that means. At η = 0.9 per photon, which sounds high, ten photons all arrive 35 percent of the time, twenty arrive 12 percent of the time and fifty arrive 0.5 percent of the time. At η = 0.5 the rates collapse: ten photons arrive about once in a thousand attempts and twenty about once in a million. The lab's Photon loss tab plots the same thing on a logarithmic axis for any η.",
        ],
        table: "loss",
      },
      {
        h: "Why loss is more than a rate problem",
        p: [
          "If you simply wait for the events in which all n photons arrive, loss costs only time, and the distribution of those events is the same as in the ideal case, provided the loss does not depend on which mode the photon takes. That is the optimistic reading. In practice the loss differs between modes, and the source often fires with more photons than you wanted, so a detection of n photons can come from n + k photons in which k were lost. Those events have a different distribution. Experiments therefore typically look at events with fewer photons detected than were sent in, and the question is how hard the resulting distribution is to sample.",
          "I recall two lines of work on this, both cited in the references. Aaronson and Brod gave arguments that sampling stays hard if a small, fixed number of photons are lost. Later work showed that with a constant fraction of photons lost the distribution can be simulated more cheaply than the lossless case, using classical algorithms that exploit the loss, as I recall. I cannot give the thresholds from memory and do not want to quote numbers that I have not checked. The qualitative message is that high loss makes classical simulation easier, and that there is a transmission below which the experiment loses its claim to hardness.",
        ],
        callout: "The lab's loss tab counts complete events only. It does not model what the partial events look like, and that is where much of the real difficulty lies.",
      },
      {
        h: "Distinguishability",
        p: [
          "If the photons differ slightly in arrival time, frequency or shape, the interference weakens. In the two-photon case the first tab shows the effect: coincidences return as x falls from one. For many photons the effect is subtler. As I recall, one can describe partly distinguishable photons as a mixture over groups of identical photons, and the output distribution is then a mixture of boson sampling distributions with fewer photons plus a classical part. That makes the experiment easier to simulate classically as the overlap falls, with a smooth transition and no sharp threshold. I have not implemented that model in the lab, and the lab's overlap slider applies to two photons only.",
          "The practical meaning for a reader is to check the reported photon indistinguishability. Values quoted as visibility of the two-photon dip are the natural measure. A claim of beyond-classical sampling that does not give it, or gives it for a pair of sources only, is missing something.",
        ],
      },
      {
        h: "Detectors, dark counts and the like",
        list: [
          "Detectors that cannot resolve photon number report a click, not a count, so collisions are partly hidden. Many experiments therefore use threshold detectors, which changes the quantity being sampled.",
          "Dark counts, clicks with no photon, add a classical noise floor that grows with the number of detectors.",
          "Dispersion and phase drift in the network change the unitary away from the one you meant to implement. Calibration measures the actual unitary, and the quality of the calibration enters the comparison with the ideal.",
          "Mode mismatch between sources means the photons do not all enter the network in the same mode shape, which acts like distinguishability.",
        ],
      },
      {
        h: "A reading list of questions",
        list: [
          "What transmission per photon, from source to detector, was reported, and how was it measured?",
          "What was the two-photon interference visibility, and was it measured for every source pair?",
          "Were photon-number-resolving detectors used, or threshold detectors?",
          "How many photons were detected per event, and how many were generated?",
          "What did the authors compare the output with, and how was that comparison chosen?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Treating a high per-component transmission as a high total transmission. It multiplies across components and photons.",
          "Reading the lab's loss table as saying experiments with loss are useless. It shows the rate only.",
          "Assuming the hardness argument survives any amount of loss.",
          "Ignoring that the number of generated photons and the number detected are different quantities.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Photon loss tab", href: "/boson-sampling-lab" },
      { label: "Lab: the Two photons tab, change the overlap", href: "/boson-sampling-lab" },
      { label: "Guide: Verifying the output and spoofing", href: "/boson-sampling-lab/verifying-the-output-and-spoofing" },
    ],
    faq: [
      { q: "Why does the n-fold rate fall exponentially?", a: "Each of n photons must survive independently, so the probabilities multiply to a power." },
      { q: "Can you just post-select on full events?", a: "You can, at the cost of throughput, but experiments often cannot afford it at large n and often work with partial events." },
      { q: "Does loss make the experiment trivially classical?", a: "Not by itself. Small loss may leave hardness arguments intact and large loss gives classical algorithms an advantage. The threshold is a research question." },
      { q: "What is a threshold detector?", a: "One that reports only whether any photon arrived, not how many." },
      { q: "Is the overlap slider valid for many photons?", a: "No. It is a two-photon formula only." },
    ],
    related: ["hong-ou-mandel-and-bunching", "verifying-the-output-and-spoofing", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "verifying-the-output-and-spoofing",
    title: "Verifying the output and spoofing it",
    summary: "How one checks a boson sampler that cannot be simulated exactly, why simple alternative models are useful tests, and the history of classical responses to experimental claims.",
    minutes: 10,
    sections: [
      {
        h: "The verification problem",
        p: [
          "A sampler that is hard to simulate is also hard to check. For a computation with a unique answer, such as factoring, you can verify the answer cheaply. A sampling experiment produces random output, and the claim is about the probabilities behind it, which you cannot compute for a large instance. So verification becomes statistical: you test the output against hypotheses that you can compute, and you look for ways in which a cheaper process might produce data that pass the same tests.",
          "This is a subtle area, and I want to describe it at the level that I can stand behind. The lab shows one concrete test, whose ingredients are all exact: how far apart the true bosonic distribution is from a natural cheap alternative, the distinguishable-particle distribution, and how many samples that distance allows you to separate.",
        ],
      },
      {
        h: "A concrete test: bosons against distinguishable particles",
        p: [
          "Suppose a device is either an ideal boson sampler or a device whose photons are fully distinguishable. Given samples, the optimal test compares the likelihood of the data under the two distributions. The average log-likelihood ratio per sample is the Kullback–Leibler divergence between them. A standard rule of thumb, which I give as a rough estimate, is that the number of samples needed to separate the two hypotheses with high confidence is a small multiple of one over that divergence.",
          "The table below lists the divergence for networks of different sizes. For three photons in nine modes it is about 0.36 nats, so a few tens of samples should be enough to separate the two hypotheses in an ideal comparison. For four photons in eight modes it is about 0.6. These are this page's reading of the tabulated averages with a rough rule, not a simulation of the test, and the true number depends on the confidence you ask for and on the particular network.",
        ],
        table: "avg",
        callout: "The test needs the exact probabilities. For small sizes the lab can compute them. For large sizes the same test needs permanents that are as hard as the problem itself, which is why verification at scale uses other statistics.",
      },
      {
        h: "What is done at large scale",
        p: [
          "As I recall, experiments at large sizes use tests that avoid computing the full distribution. They compare low-order marginal statistics, such as the distribution of the total number of detected photons, correlations between pairs or small groups of detectors, and cumulants of those correlations, with the predictions of the ideal model and of simpler alternative models, such as thermal, squashed or coherent states or distinguishable photons. They also compute a likelihood ratio for samples with a modest number of detected photons, where the permanents or hafnians are still computable. These checks establish that the output carries signatures of interference. They do not by themselves prove that no classical algorithm could do as well.",
        ],
        list: [
          "Low-order statistics check that the device does what the ideal model says at the level of pairs and triples of detectors.",
          "Likelihood tests on small-photon events check the bosonic nature where exact probabilities exist.",
          "Comparison with alternative physical models rules out some cheap explanations.",
          "None of these excludes a cleverly designed classical sampler that matches the same statistics.",
        ],
      },
      {
        h: "Spoofing and the back-and-forth",
        p: [
          "A spoofing algorithm is a classical procedure that produces output passing the experiment's own tests, and sometimes better than the experiment does. The history of photonic advantage claims, as I recall, includes several such responses: classical algorithms that exploit loss, approximate the output with tensor network or matrix-product methods, or reproduce the particular statistics that the experiment used for validation. This site lists the Jiuzhang and Borealis experiments and a later classical algorithm for Gaussian boson sampling in its research section. I do not repeat their numbers here because I have not verified them in this session, and the pages themselves are the place to read what each paper reports and how recent work answered it.",
          "The pattern deserves to be understood and not just reported. A claim of advantage is a claim about the best classical algorithm, and the best classical algorithm is not known in advance. Each experiment sets a target, classical researchers try to meet it, and the result depends on how much effort each side has put in and on how much the experiment's imperfections help the classical side. Neither a claim nor a rebuttal is the last word.",
        ],
      },
      {
        h: "What this means for how to read a claim",
        list: [
          "Look for the verification: which statistics were compared with which alternatives.",
          "Look for the classical baseline: which algorithm, which hardware, how much time, and when the comparison was made.",
          "Distinguish a task that is hard in the ideal model from a specific device whose imperfections may place it in the easy regime.",
          "Check the date. Classical algorithms improve, and a claim from one year may not stand against methods from the next.",
          "Check whether the task has any use. A sampling task proves a capability, and does not by itself solve something that a customer needs.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading agreement with low-order statistics as proof of hardness.",
          "Reading a classical rebuttal as proof that the ideal task is easy. A rebuttal addresses a particular noisy experiment.",
          "Using the small-network divergence as if it applied to a large experiment.",
          "Taking a likelihood ratio on small events as a verification of the whole sample.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: the Many photons tab, the divergence line", href: "/boson-sampling-lab" },
      { label: "Hype cycle: random circuit sampling advantage", href: "/hype-cycle/random-circuit-sampling-advantage" },
      { label: "Research: classical algorithm for Gaussian boson sampling, 2024", href: "/research/oh-classical-algorithm-gaussian-boson-sampling-2024" },
    ],
    faq: [
      { q: "Why not verify by computing the permanents?", a: "That costs as much as classical simulation, so it works only at sizes where no advantage is claimed." },
      { q: "What is a likelihood ratio test?", a: "A comparison of how probable the observed data are under two models. It is the best test for separating two known distributions." },
      { q: "Does passing the tests prove quantum behaviour?", a: "It shows that the output has some signatures of interference. Whether it is beyond classical reach depends on the best classical method." },
      { q: "What did classical responses do?", a: "As I recall, they exploited loss and noise, or matched the validation statistics with a classical model. See the site's research pages for what each reports." },
      { q: "Can a claim be right and still be later matched classically?", a: "Yes. Advantage is relative to the best known classical algorithm at a given time." },
    ],
    related: ["output-distribution-of-a-random-network", "photon-loss-and-imperfect-sources", "gaussian-boson-sampling-and-the-experiments"],
  },
  {
    slug: "gaussian-boson-sampling-and-the-experiments",
    title: "Gaussian boson sampling and the experiments",
    summary: "How the squeezed-light version replaces single photons, why the hafnian replaces the permanent, and how to read the published photonic advantage claims.",
    minutes: 9,
    sections: [
      {
        h: "Why a variant was needed",
        p: [
          "Single-photon sources that deliver n photons at once, on demand and indistinguishably, were not available at the scale of the proposal. Sources of squeezed light were. A squeezed state is a quantum state of light in which the noise in one quantity is below the vacuum level at the expense of the other. Squeezed light is made by nonlinear crystals and waveguides pumped by lasers, it can be produced in many modes at once, and its photon number is random. Gaussian boson sampling, introduced as I recall by Hamilton and co-workers in 2017, sends such states through the same kind of network and counts the photons at the output.",
          "The experiments listed on this site's research pages, the Jiuzhang experiment of 2020 and the Borealis experiment of 2022, are of this kind. I do not restate their sizes or claimed speedups here because those are given on the site pages, and a number I recite from memory may be wrong.",
        ],
      },
      {
        h: "The hafnian",
        p: [
          "For Fock-state boson sampling the probabilities are squared permanents. For Gaussian boson sampling, as I recall, the probability of a pattern with no collisions is proportional to the squared magnitude of a hafnian, a quantity that sums over perfect matchings of the photons into pairs instead of over permutations. This reflects that squeezed light creates photons in pairs. The hafnian is also hard to compute exactly in general, and the best known exact algorithms again scale exponentially, in a way that I recall depends on the number of detected photons.",
          "The Gaussian version has two practical advantages. The source is something that can be built, and the number of detected photons is random, so large detected-photon events occur more often than with a post-selected scheme. It has a disadvantage too: its connection to the hardness argument is less direct, and the number of photons per event is random, so the strong complexity arguments of the original proposal are replaced by weaker ones.",
        ],
        callout: "The lab implements Fock-state boson sampling with permanents. It does not implement Gaussian boson sampling or hafnians.",
      },
      {
        h: "What the experiments claim, and what to check",
        p: [
          "Each experiment reports a large number of detected photons, the time its optical setup took to produce samples, and an estimate of the time a classical supercomputer would need to produce comparable samples with the best known classical method at the time. The comparison is the crucial item. It is an estimate for a particular classical algorithm and a particular machine, and it can change when a better algorithm is found. The site's page on the 2024 classical algorithm for Gaussian boson sampling is the place to read how this has developed.",
          "A responsible reading therefore has four parts: what the device did, what test of correct operation was passed, what classical comparison was made and when, and what responses have been published since. The lab can help with the first and third of those only by illustrating the mathematics. It cannot adjudicate a claim.",
        ],
        list: [
          "Photon number: how many photons were detected in the largest events, and how often.",
          "Loss and indistinguishability: what the transmission and the interference visibility were.",
          "Validation: which statistics were compared with which alternative models.",
          "Classical cost estimate: which algorithm was assumed, and what has been published since.",
        ],
      },
      {
        h: "Programmability",
        p: [
          "The 2020 experiment used a fixed network, and the 2022 experiment, as I recall, was a programmable device in which the interferometer could be changed. Programmability matters because a fixed network can sometimes be attacked by a classical method tailored to it, and because a programmable one can be used for a family of tasks. I mention this as background, and I would check the details in the paper before relying on them.",
        ],
      },
      {
        h: "Uses",
        p: [
          "There have been proposals, as I recall, to use Gaussian boson sampling for tasks such as finding dense subgraphs, estimating molecular vibrational spectra or generating random numbers. These are research ideas. I know of no case in which the sampler has been shown to beat the best classical method on a task that anyone needs. If you read a claim of practical use, apply the same questions as for any other quantum claim: what was the baseline, how was it tuned, and does the advantage survive?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Saying that photonic experiments have solved a useful problem.",
          "Treating the supercomputer-time estimate as fixed. It is an estimate against a specific algorithm.",
          "Confusing Fock-state boson sampling with Gaussian boson sampling. The inputs and the formulae differ.",
          "Thinking that squeezed light is a different physical principle. It is the same kind of linear-optical network with a different source.",
        ],
      },
    ],
    tryIt: [
      { label: "Research: Jiuzhang photonic advantage, 2020", href: "/research/zhong-jiuzhang-photonic-advantage-2020" },
      { label: "Research: Borealis photonic advantage, 2022", href: "/research/madsen-borealis-photonic-advantage-2022" },
      { label: "Algorithm page: boson sampling", href: "/algorithms/boson-sampling" },
    ],
    faq: [
      { q: "What is squeezed light?", a: "Light whose noise in one quadrature is reduced below the vacuum level, with more noise in the other. Pairs of photons are produced in the process." },
      { q: "What is a hafnian?", a: "A sum over all ways of pairing up a set of indices, which plays the role in Gaussian boson sampling that the permanent plays for single photons." },
      { q: "Is Gaussian boson sampling easier to build?", a: "Its source is, which is why the large experiments use it." },
      { q: "Does the lab simulate it?", a: "No. The lab uses single photons and permanents." },
      { q: "Where are the experiments' numbers?", a: "On the site's research pages and in the papers. They are not repeated here." },
    ],
    related: ["verifying-the-output-and-spoofing", "photon-loss-and-imperfect-sources", "what-boson-sampling-is"],
  },
  {
    slug: "reproduce-the-boson-sampling-lab-in-python",
    title: "Reproduce the lab in Python",
    summary: "A short NumPy script that builds the output distribution from permanents, checks the totals, and reproduces the lab's four-mode Fourier network numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script defines the permanent by brute-force sum over all permutations, enumerates every way of placing n photons into m modes, and computes for each pattern the bosonic probability, the squared magnitude of the permanent divided by the factorials of the occupation numbers, and the distinguishable probability, the permanent of the squared magnitudes divided by the same factors. It runs on the four-mode Fourier network for two and three photons and on the 50:50 beam splitter.",
          "The brute-force permanent is slow beyond about eight photons, which is fine here. For larger sizes, use Ryser's formula with Gray-code updates, as described in the guide on permanents.",
        ],
        code: DEMO,
      },
      {
        h: "The output I got",
        p: [
          "For two photons the total probability is 1.0 for both distributions. The pattern with both photons in mode 0 has bosonic probability 0.125 and distinguishable probability 0.0625. The pattern with photons in modes 0 and 2 has bosonic probability 0 and distinguishable probability 0.125. For three photons the pattern with all three photons in mode 0 has bosonic probability 0.09375 and distinguishable probability 0.015625, and the pattern with two in mode 0 and one in mode 1 has 0.03125 and 0.046875. The beam splitter gives probability 0.5 to each of the two bunched outcomes and 0 to the outcome with one photon in each output.",
          "These are the numbers quoted in the guide on Hong–Ou–Mandel interference, and the lab's engine gives the same values for the Fourier network. The two implementations are independent: the engine uses the Gray-code formula in TypeScript and the script uses a brute-force sum in NumPy.",
        ],
      },
      {
        h: "Extending it",
        list: [
          "Replace the Fourier matrix with a random unitary from numpy's QR decomposition of a complex Gaussian matrix, with a phase correction on the diagonal of R, and check that the average collision-free probability matches C(m, n) over C(m + n − 1, n).",
          "Implement Ryser's formula and compare it with the brute-force sum for random matrices up to n = 7.",
          "Compute the total variation distance and the KL divergence between the two tables, and compare with the lab's averages.",
          "Add a simple loss model: drop each photon with probability 1 − η and see how the n-fold event rate falls.",
          "Write a sampler that draws one output pattern from the table and look at the histogram of many samples.",
        ],
      },
      {
        h: "Drawing a random network",
        p: [
          "The lab's random unitary is built by orthonormalising random complex Gaussian columns. In NumPy the usual shortcut is a QR decomposition with a phase correction on the diagonal of R, which makes the result Haar-distributed. I ran this function in my own cross-check and the probabilities of all patterns summed to one for five modes and three photons. The random draws differ from the lab's, so only statistical quantities such as the average collision-free probability can be compared, not individual patterns.",
        ],
        code: `def haar(m, seed):
    rng = np.random.default_rng(seed)
    Z = (rng.normal(size=(m, m)) + 1j * rng.normal(size=(m, m))) / np.sqrt(2)
    Q, R = np.linalg.qr(Z)
    d = np.diag(R)
    return Q * (d / abs(d))`,
      },
      {
        h: "Pitfalls",
        p: [
          "Three mistakes are common. First, forgetting to divide by the factorials of the occupation numbers: without them the probabilities of patterns with collisions are too large and the total exceeds one. Second, selecting the wrong rows and columns: the rows are the output modes listed once for each photon they hold, and the columns are the input modes that held photons. Third, taking the square of the permanent's real part and ignoring the imaginary part: the magnitude must include both.",
        ],
        callout: "A good check at any size is that the probabilities sum to one. The lab prints this total and the script does too.",
      },
      {
        h: "Where to go next",
        p: [
          "The permanent also appears in other areas of computer science, from counting perfect matchings in bipartite graphs to the analysis of random matrices. Looking at those connections is a good way to see why the problem is so central to complexity theory. For the physics of squeezed light and hafnians, read the Gaussian boson sampling papers in the references, which I cite from memory.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Many photons tab", href: "/boson-sampling-lab" },
      { label: "Guide: Hong–Ou–Mandel interference and bunching", href: "/boson-sampling-lab/hong-ou-mandel-and-bunching" },
      { label: "Guide: Permanents and the cost of exact calculation", href: "/boson-sampling-lab/permanents-and-the-cost-of-exact-calculation" },
    ],
    faq: [
      { q: "Why is the brute-force permanent used here?", a: "It is the simplest correct definition, which is useful for checking faster methods." },
      { q: "Can I run it for ten photons?", a: "Brute force over ten factorial permutations is slow in Python. Use Ryser's formula." },
      { q: "Why do the probabilities need the factorial division?", a: "Photons in the same mode are identical, so the permanent counts each distinct arrangement several times." },
      { q: "Do I need a quantum library?", a: "No. NumPy is enough." },
      { q: "How do I draw a sample?", a: "Compute the table, then pick a pattern with numpy's random choice using the probabilities." },
    ],
    related: ["permanents-and-the-cost-of-exact-calculation", "hong-ou-mandel-and-bunching", "output-distribution-of-a-random-network"],
  },
];
