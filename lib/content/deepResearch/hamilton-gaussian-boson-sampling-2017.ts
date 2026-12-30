import type { DeepProfile } from "../deepTypes";

export const hamiltonGaussianBosonSampling2017Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Equation 11 in plain words: photons that arrive in pairs",
      body: [
        "A single-mode squeezed vacuum is made by a nonlinear crystal that converts pump photons into pairs. Its photon number is always even: 0, 2, 4 and so on, with no odd terms at all. When K such beams enter an interferometer, every photon that reaches a detector was born together with a partner, and the partner may leave by a different output. That is the physical reason the hafnian appears. A permanent sums over all ways of matching n input photons to n outputs; a hafnian sums over all ways of grouping the detected photons into pairs, each pair being one possible history of a squeezed pair that split up inside the network.",
        "Hamilton and co-authors write the amplitude for a detected pair in modes i and j as the matrix element B_ij, where B = T·diag(tanh r₁, …, tanh r_K, 0, …)·Tᵀ. The factor tanh r is the amplitude for a squeezer to emit one pair, relative to emitting none. The two copies of T, one for each photon of the pair, are multiplied with a transpose and not a conjugate transpose, because both photons are created, not one created and one absorbed. Squaring the hafnian of the detected submatrix, and multiplying by the probability of total vacuum, gives the paper’s equation 11.",
        "Three properties are worth knowing before the worked example. First, the hafnian is defined only for an even number of detected photons, which matches the even photon numbers of squeezed vacuum. Second, a 2n by 2n matrix has (2n − 1)·(2n − 3)·…·1 pairings: 3 for four photons, 15 for six and 945 for ten. Third, a permanent is a special hafnian: for any n by n matrix G, the hafnian of the block matrix with zeros on the diagonal blocks and G and Gᵀ off the diagonal equals the permanent of G. For G with rows (1, 2) and (3, 4) both sides equal 1·4 + 2·3 = 10, which this page’s check script confirms. That identity, the paper’s equation 7, is the whole of the exact hardness argument: an efficient hafnian algorithm would compute permanents, which are #P-hard.",
      ],
    },
    {
      heading: "A four-mode example built for this page",
      body: [
        "To see equation 11 at work with numbers small enough to trace by hand, this page uses a toy network chosen for illustration, not taken from the paper. Four optical modes are numbered 1 to 4. Squeezed vacuum with r = 0.6 enters modes 1 and 3, and modes 2 and 4 receive plain vacuum, so K = 2 squeezers feed M = 4 modes, in the spirit of the paper’s K much smaller than M. Each squeezer then has tanh r = 0.5370 and sech r = 0.8436, and emits on average sinh²r = 0.4053 photons, so the mean total is K·sinh²r = 0.8107 photons per run.",
        "The light passes through four beam splitters and one phase shift. First, 50:50 beam splitters mix modes 1 with 2 and modes 3 with 4. Then mode 2 receives a quarter-wave phase shift, a factor i. Finally two beam splitters with 25:75 power splitting mix modes 2 with 3 and modes 1 with 4. Multiplying the five matrices gives a 4 by 4 unitary T, and B = T·diag(0.5370, 0, 0.5370, 0)·Tᵀ. The table lists B to four decimals. Every diagonal entry is the amplitude for both photons of a pair to leave by the same mode, and every off-diagonal entry is the amplitude for them to leave by two different modes.",
        "One entry is exactly zero: B₁₄. The two squeezed pairs reach modes 1 and 4 by paths whose amplitudes cancel, so in this network a pair never splits between those two outputs. The probability of total darkness, which multiplies every pattern, is sech²r = 0.7116, so 28.8% of runs produce at least two photons.",
      ],
      table: {
        caption: "The pair-amplitude matrix B for the toy network, computed for this page (r = 0.6 in modes 1 and 3; values rounded to 4 decimals)",
        headers: ["B", "mode 1", "mode 2", "mode 3", "mode 4"],
        rows: [
          ["mode 1", "0.2685", "−0.2014 − 0.0671i", "−0.1163 + 0.1163i", "0"],
          ["mode 2", "−0.2014 − 0.0671i", "0.1343", "0.2325", "−0.1163 + 0.1163i"],
          ["mode 3", "−0.1163 + 0.1163i", "0.2325", "−0.1343", "−0.0671 − 0.2014i"],
          ["mode 4", "0", "−0.1163 + 0.1163i", "−0.0671 − 0.2014i", "0.2685"],
        ],
      },
      after: [
        "Several entries are tidy multiples of tanh r: 0.2685 is tanh r divided by 2, 0.2014 is 3/8 of tanh r, 0.0671 is 1/8 of it and 0.1163 is √3/8 of it. They come from the cos and sin of the beam-splitter angles π/4 and π/3, which is why the toy network was chosen.",
      ],
    },
    {
      heading: "Tracing the pattern (1, 1, 1, 1) through three pairings",
      body: [
        "Take the outcome in which each of the four detectors sees exactly one photon. The detected submatrix is all of B, and the four photons can be grouped into pairs in three ways: {1,2} with {3,4}, {1,3} with {2,4}, and {1,4} with {2,3}. Each grouping contributes the product of its two entries.",
        "First pairing: B₁₂·B₃₄ = (−0.2014 − 0.0671i)·(−0.0671 − 0.2014i). The real parts cancel, 0.2014·0.0671 − 0.0671·0.2014 = 0, and the imaginary part is 0.2014² + 0.0671² = 0.0451, so the product is 0.0451i. Second pairing: B₁₃·B₂₄ = (−0.1163 + 0.1163i)² = 0.1163²·(−1 + i)² = 0.01352·(−2i) = −0.0270i. Third pairing: B₁₄·B₂₃ = 0·0.2325 = 0.",
        "The hafnian is the sum, 0.0451i − 0.0270i = 0.0180i, so |Haf(B)|² = 0.000325. Multiplying by the vacuum factor 0.7116 gives the probability 0.000231 for the pattern (1, 1, 1, 1). The two non-zero pairings point in opposite directions in the complex plane, so they partly cancel. Had they added in phase, the result would have been 0.7116·(0.0451 + 0.0270)² = 0.00370, sixteen times larger; had they added as independent probabilities, it would have been 0.00197, more than eight times larger. The observed number is the signature of pair histories interfering with one another, the effect that makes the distribution hard to reproduce at scale.",
        "The same arithmetic gives every two-photon pattern from a single entry: the probability of one photon in mode i and one in mode j is 0.7116·|B_ij|². For modes 2 and 3 that is 0.7116·0.2325² = 0.0385, and for modes 1 and 4 it is zero. The letter’s equation 11 is written for at most one photon per mode. For two photons in one mode, the rule spelled out by Kruse and co-authors repeats that mode’s row and column and divides by 2!; the 2 by 2 submatrix then has a single pairing worth B₁₁, so two photons in mode 1 occur with probability 0.7116·0.2685²/2 = 0.0257. The check script applies the same rule to every pattern with repeated modes.",
      ],
      code: {
        caption: "The hafnian trace for (1, 1, 1, 1) and three two-photon patterns. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3",
        lines: [
          "import numpy as np",
          "def bs(a, b, th):  # real beam splitter on modes a, b",
          "    U = np.eye(4, dtype=complex); c, s = np.cos(th), np.sin(th)",
          "    U[a, a], U[a, b], U[b, a], U[b, b] = c, s, -s, c",
          "    return U",
          "L1 = bs(0, 1, np.pi/4) @ bs(2, 3, np.pi/4)   # two 50:50 splitters",
          "L2 = bs(1, 2, np.pi/3) @ bs(0, 3, np.pi/3)   # two 25:75 splitters",
          "U = L2 @ np.diag([1, 1j, 1, 1]) @ L1         # phase i on mode 2",
          "r = np.array([0.6, 0, 0.6, 0])           # squeezers in inputs 1 and 3",
          "B = U @ np.diag(np.tanh(r)) @ U.T",
          "pref = np.prod(1 / np.cosh(r))           # vacuum probability",
          "m = [B[0,1]*B[2,3], B[0,2]*B[1,3], B[0,3]*B[1,2]]",
          "haf = sum(m)                              # three perfect matchings of 4 modes",
          "print(\"matchings\", np.round(m, 4))",
          "print(\"Haf\", np.round(haf, 4), \"P(1,1,1,1)\", round(pref*abs(haf)**2, 6))",
          "for i, j in [(0, 1), (0, 3), (1, 2)]:",
          "    print(\"P pair\", (i+1, j+1), round(pref*abs(B[i, j])**2, 6))",
          "# output:",
          "# matchings [ 0.+0.0451j  0.-0.027j  -0.+0.j    ]",
          "# Haf (-0+0.018j) P(1,1,1,1) 0.000231",
          "# P pair (1, 2) 0.032068",
          "# P pair (1, 4) 0.0",
          "# P pair (2, 3) 0.038482",
        ],
      },
    },
    {
      heading: "Checking equation 11 against a brute-force optical simulation",
      body: [
        "A formula deserves an independent check. This page’s script builds the same experiment a second way, without hafnians: it prepares each squeezed vacuum by exponentiating the squeezing operator on a single mode with 60 photon-number levels, keeps the levels 0 to 5, forms the four-mode input as a tensor product with the two vacuum modes, and applies the network as the exponential of its number-conserving generator on a 1,296-dimensional space. Because a passive network never changes the total photon number, every pattern with five or fewer photons in total is computed exactly by this route, even though the input has been cut off at five photons per mode.",
        "The two routes agree on all 10 two-photon patterns and all 35 four-photon patterns, with a largest difference of 1.7 × 10⁻¹⁶, which is rounding error. The table shows a selection. The sums are also consistent with the paper’s equation 12 for the total photon number: the ten two-photon probabilities add to 0.2052 and the thirty-five four-photon probabilities add to 0.0592, the values equation 12 gives for one pair and two pairs from K = 2 squeezers at r = 0.6.",
      ],
      table: {
        caption: "Pattern probabilities from equation 11 and from a direct Fock-space simulation, computed for this page (toy network; probabilities to 6 decimals)",
        headers: ["Detected pattern (modes 1–4)", "Photons", "From |Haf(B_S)|² (equation 11)", "Direct simulation"],
        rows: [
          ["(0, 0, 0, 0)", "0", "0.711578", "0.711578"],
          ["(0, 1, 1, 0)", "2", "0.038482", "0.038482"],
          ["(1, 1, 0, 0)", "2", "0.032068", "0.032068"],
          ["(1, 0, 1, 0)", "2", "0.019241", "0.019241"],
          ["(1, 0, 0, 1)", "2", "0.000000", "0.000000"],
          ["(2, 0, 0, 0)", "2", "0.025654", "0.025654"],
          ["(1, 1, 1, 1)", "4", "0.000231", "0.000231"],
          ["(2, 1, 1, 0)", "4", "0.005896", "0.005896"],
          ["(4, 0, 0, 0)", "4", "0.001387", "0.001387"],
        ],
      },
    },
    {
      heading: "Why the paper asks for N² modes: collisions in the toy network",
      body: [
        "The toy network also shows why the paper does not stop at four modes. Of all two-photon events, 31.25% put both photons into the same mode, and among four-photon events the collision-free pattern (1, 1, 1, 1) makes up only 1 in 256, or 0.39%. In a small network, photons from squeezed pairs bunch together most of the time.",
        "That matters for the theory. Equation 11 in the letter is stated for patterns with at most one photon per mode, and the complexity argument needs the detected submatrix to look like a matrix of independent random Gaussian entries, which is only true when the N detected modes are a small corner of a much larger random unitary. Hamilton and co-authors therefore ask for M ≥ N² modes, so that collisions are rare and the hafnians that matter are hafnians of essentially random matrices. The follow-up by Kruse and co-authors puts the target dilution at about 1/N photons per output mode in the balanced case. For N = 20 photons that means at least 400 modes, which is why the experiments that followed built 100-mode and 144-mode networks while detecting tens to hundreds of photons, and why those experiments sit partly outside the regime the 2017 argument covers.",
      ],
    },
    {
      heading: "The paper’s resource argument, recomputed",
      body: [
        "The practical case for Gaussian boson sampling is about how often a run produces the photon number one wants. The paper’s equation 12 gives the probability of N pairs from K equal squeezers, P_K(N) = C(K/2 + N − 1, N)·sech^K(r)·tanh^(2N)(r), and equation 13 gives the matching probability for post-selected single-photon boson sampling, where K two-mode sources must each herald: C(K, N)·sech^(2K)(r)·tanh^(2N)(r). Their ratio, equation 14, is C(K, N)/C(K + N − 1, N), independent of the squeezing. Setting K = N² recovers scattershot sampling, which the paper says Gaussian boson sampling beats by about a factor of e.",
        "The table evaluates the ratio. With exactly as many heralded sources as photons, the single-photon scheme falls behind by a factor that grows exponentially: 10 at N = 3, about 9 × 10⁴ at N = 10 and about 6 × 10¹⁶ at N = 30. Doubling the sources softens this but does not change its character. Against scattershot sampling the ratio settles towards 1/e = 0.368, exactly as the paper states, so the gain over scattershot is a constant factor, not a scaling advantage; what changes more is that Gaussian boson sampling needs no herald detectors and no choice of input modes.",
      ],
      table: {
        caption: "Success-probability ratio of heralded schemes to Gaussian boson sampling, C(K, N)/C(K + N − 1, N) from the paper’s equation 14, computed for this page",
        headers: ["Photons N", "Heralded sources K = N", "K = 2N", "Scattershot, K = N²"],
        rows: [
          ["3", "1.0 × 10⁻¹", "3.6 × 10⁻¹", "not computed"],
          ["5", "7.9 × 10⁻³", "1.3 × 10⁻¹", "0.447"],
          ["10", "1.1 × 10⁻⁵", "9.2 × 10⁻³", "0.406"],
          ["20", "1.5 × 10⁻¹¹", "4.9 × 10⁻⁵", "0.387"],
          ["30", "1.7 × 10⁻¹⁷", "2.6 × 10⁻⁷", "not computed"],
          ["50", "not computed", "not computed", "0.375"],
          ["100", "not computed", "not computed", "0.372"],
        ],
      },
      after: [
        "Two published numbers can be checked the same way. Lund and co-authors give the peak probability of n heralds in scattershot sampling as approximately 1/(e·√(2π)·√(n − 1)); at n = 20 the exact peak from their formula is 0.0335 and the approximation gives 0.0337, so their asymptote is already accurate at that size. Kruse and co-authors state that 15 squeezers with r = 0.8814 give a mean of one photon per squeezer and a most likely outcome of six pairs. Equation 12 confirms it: r = 0.8814 is the value with sinh²r = 1, the mean is 7.5 pairs or 15 photons, and the most likely value is 6 pairs, with probability 0.110.",
        "Kruse and co-authors also compare against a hypothetical deterministic single-photon source with 90% efficiency and report break-even at about 25 photons for Gaussian boson sampling and about 35 for scattershot; above those sizes, in their analysis, the squeezed-light schemes need fewer attempts. They quote measured efficiencies of 0.140 to 0.284 for the solid-state single-photon sources of the time, far below 90%.",
      ],
    },
    {
      heading: "From a proposal to Jiuzhang 3.0: what the experiments reported",
      body: [
        "The letter had no experiment, but its model became the template for every large photonic sampling run. The table lists the experiments this page opened, with numbers as their authors report them. The 2019 run and Jiuzhang 2.0 used superconducting nanowire detectors that report a click for one or more photons, so strictly they sample from the threshold variant that Quesada, Arrazola and Killoran analysed in 2018 with a matrix function called the Torontonian, rather than from equation 11 itself. Jiuzhang 3.0 split each output into eight detectors to count photons approximately, which its authors call pseudo-photon-number resolution.",
      ],
      table: {
        caption: "Gaussian boson sampling experiments opened for this page (authors’ reported values; classical comparisons are the authors’ estimates, not measured runs)",
        headers: ["Experiment", "Sources and network", "Most photons detected", "Authors’ reported comparison"],
        rows: [
          ["Zhong and co-authors, Science Bulletin 64, 511 (2019)", "3 two-mode squeezed sources; 12-mode network", "5", "Rates of 832 kHz (3 photons), 163 kHz (4) and 23 kHz (5); no advantage claimed"],
          ["Jiuzhang, Zhong and co-authors, Science (2020)", "50 single-mode squeezed states; 100 modes", "76 clicks", "Output space about 10³⁰; sampling about 10¹⁴ times faster than their supercomputer estimate"],
          ["Jiuzhang 2.0, Zhong and co-authors (arXiv 2106.15534, 2021)", "25 two-mode sources; 144 modes; phase-programmable", "113 events", "Hilbert space about 10⁴³; speed-up about 10²⁴ over brute force on Sunway TaihuLight"],
          ["Jiuzhang 3.0, Deng and co-authors (arXiv 2304.12240, 2023)", "25 two-mode sources; 144 modes fanned out to 1,152 detectors", "255 clicks", "1.27 µs per sample against about 600 years per average sample on Frontier"],
        ],
      },
      after: [
        "The Jiuzhang 3.0 figures are internally consistent: 600 years is about 1.9 × 10¹⁰ seconds, and dividing by 1.27 µs gives 1.5 × 10¹⁶, the speed-up ratio the authors quote for an average sample. The same paper estimates 3.1 × 10¹⁰ years for its hardest sample. These are estimates for the exact algorithms the authors chose, not measured classical runs, and the next section explains why that distinction mattered.",
        "Jiuzhang 2.0 reported overall transmission of 48% and 54% for its two beam-waist settings, and Jiuzhang 3.0 an overall linear efficiency of 43%. In other words, more than half the photons were lost in every one of these machines, the regime the 2017 letter left as an open question.",
      ],
    },
    {
      heading: "The classical reply: hafnian algorithms, then loss",
      body: [
        "The first classical line of attack was the hafnian itself. Björklund, Gupt and Quesada gave an exact algorithm taking O(n³·2^(n/2)) operations for an n by n matrix, ran it on the Titan supercomputer for sizes up to 56, and reported about 1,600 seconds for a random complex 54 by 54 hafnian on 16 threads. They estimated that one 100 by 100 hafnian would need about 2,155 years on a single 16-processor node, or about a month and a half on all of Titan’s 288,000 CPUs. The table compares their operation count with the number of pairings a direct sum would visit, for illustration.",
      ],
      table: {
        caption: "Pairings in a direct hafnian sum against the n³·2^(n/2) operation count of Björklund, Gupt and Quesada, computed for this page (constants ignored; illustrative only)",
        headers: ["Detected photons n", "Pairings (n − 1)·(n − 3)·…·1", "n³·2^(n/2)"],
        rows: [
          ["4", "3", "256"],
          ["10", "945", "3.2 × 10⁴"],
          ["20", "6.5 × 10⁸", "8.2 × 10⁶"],
          ["50", "5.8 × 10³¹", "4.2 × 10¹²"],
          ["76", "1.3 × 10⁵⁵", "1.2 × 10¹⁷"],
          ["100", "2.7 × 10⁷⁸", "1.1 × 10²¹"],
        ],
      },
      after: [
        "Kruse and co-authors point out the consequence for comparisons with single-photon boson sampling: a hafnian of a 2n by 2n matrix costs roughly what an n by n permanent costs, so Gaussian boson sampling needs about twice the photon number to match the classical difficulty of the original scheme.",
        "The second line of attack, which proved more effective, used loss rather than speed. Oh, Liu, Alexeev, Fefferman and Jiang wrote the lossy output state as a classical mixture of displaced states plus a small genuinely squeezed remainder, and represented the remainder as a matrix product state with bond dimension 10,000. Running on Argonne’s Polaris supercomputer with one A100 GPU per optical mode, their longest tensor-network construction took 9.5 minutes and 10 million samples took 62 minutes. For Borealis’s 288-mode setting they estimate that of about 147.65 detected photons only about 7%, roughly 11 photons, carry the squeezed-state resource. They report that their samples match the ideal distribution better than the experimental samples on the two-point correlation benchmarks the experiments used. That does not contradict Hamilton and co-authors, whose hardness argument was for low loss; it shows how much the argument depends on the loss question they left open.",
      ],
    },
    {
      heading: "What has been shown, what has not, and common misreadings",
      body: [
        "Shown by the paper: the photon-count probabilities of any zero-mean Gaussian state are hafnians; computing them exactly is #P-hard; and squeezed-light inputs give exponentially more useful runs than post-selected single photons and about e times more than scattershot sampling. Confirmed later: large interferometers fed with squeezed light produce statistics that match the Gaussian model far better than thermal, distinguishable-photon or uniform alternatives, from Zhong and co-authors’ five-photon test in 2019 to Jiuzhang 3.0.",
      ],
      bullets: [
        "Misreading: “The paper proved Gaussian boson sampling is hard for classical computers.” It proved exact computation of probabilities is #P-hard. Approximate sampling hardness depends on two conjectures about random hafnians that are still open.",
        "Misreading: “Gaussian boson sampling is a stronger version of boson sampling.” Its evidence is of the same kind, and Kruse and co-authors note it needs about twice the photons to match the classical cost of the single-photon version.",
        "Misreading: “The paper covered the experiments that followed.” It assumed photon-number-resolving detectors, at most one photon per mode, N² modes and low loss. The large experiments used threshold detectors, fewer modes per photon and lost more than half their light.",
        "Misreading: “Later classical algorithms refuted the paper.” They addressed specific lossy experiments and specific benchmarks. The 2017 analysis of the ideal model stands.",
        "Open: how much loss and noise a Gaussian boson sampler can tolerate while staying hard; whether the hafnian conjectures are true; how to verify large samples efficiently; and whether any useful task, such as the graph problems suggested by the fact that hafnians count perfect matchings, benefits in practice.",
      ],
      after: [
        "Hangleiter and Eisert’s 2023 review in Reviews of Modern Physics surveys these questions for all quantum random sampling schemes together, photonic and superconducting, and is the best single place to continue from this paper.",
      ],
    },
  ],
  refs: [
    {
      title: "Gaussian Boson Sampling (arXiv:1612.01199)",
      url: "https://arxiv.org/abs/1612.01199v2",
      publisher: "arXiv; published in Physical Review Letters 119, 170501 (2017)",
      note: "Opened 29 December 2026. Abstract page: exact title, the six authors, submission on 4 December 2016 and revision on 20 April 2017, DOI 10.1103/PhysRevLett.119.170501. The full text at arxiv.org/pdf/1612.01199 was also opened, for the Prague and Paderborn affiliations, equations 3 to 7 and 10 to 14 (including the |σ| in equation 6 where equations 3 and 11 have |σ_Q|), the K = N rank assumption, M ≥ N², the e-fold gain over scattershot sampling and the remark that loss and dark counts are Gaussian operations.",
    },
    {
      title: "A detailed study of Gaussian Boson Sampling (arXiv:1801.07488)",
      url: "https://www.arxiv.org/pdf/1801.07488",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text: same six authors with Kruse first, posted 23 January 2018; checked the K = 15, r = 0.8814 example (mean one photon per squeezer, modal six pairs), dilution of about 1/N photons per mode, the hafnian versus permanent cost remark, the break-even of about 25 photons (Gaussian) and 35 (scattershot) against a 90% source, and the quoted source efficiencies 0.140 to 0.284.",
    },
    {
      title: "Boson Sampling from Gaussian States (arXiv:1305.4346)",
      url: "https://arxiv.org/pdf/1305.4346",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text by Lund, Laing, Rahimi-Keshari, Rudolph, O’Brien and Ralph: checked n² heralded two-mode squeezed sources, the heralding probability C(n², n)·χ²ⁿ·(1 − χ²)^(n²), its peak at χ = 1/√(n + 1) and the asymptote 1/(e·√(2π)·√(n − 1)), recomputed on this page.",
    },
    {
      title: "The Computational Complexity of Linear Optics (arXiv:1011.3245)",
      url: "https://arxiv.org/abs/1011.3245?context=cs",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Abstract page: Aaronson and Arkhipov, submitted 14 November 2010; checked the collapse of the polynomial hierarchy to its third level for exact sampling and the two conjectures (permanent of Gaussians, anti-concentration) for approximate sampling.",
    },
    {
      title: "A faster hafnian formula for complex matrices and its benchmarking on a supercomputer (arXiv:1805.12498)",
      url: "https://arxiv.org/pdf/1805.12498",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text by Björklund, Gupt and Quesada: checked the O(n³·2^(n/2)) running time, Titan benchmarks up to 56 by 56, about 1,600 seconds for a random complex 54 by 54 hafnian on 16 threads, and the 100 by 100 estimates of about a month and a half on 288,000 CPUs or about 2,155 years on one node.",
    },
    {
      title: "Gaussian Boson Sampling using threshold detectors (arXiv:1807.01639)",
      url: "https://arxiv.org/abs/1807.01639v2",
      publisher: "arXiv; DOI 10.1103/PhysRevA.98.062322",
      note: "Opened 29 December 2026. Abstract page: Quesada, Arrazola and Killoran, submitted 4 July 2018; checked the threshold-detector setting, the Torontonian as the matrix function for its probabilities, and the claim that the model stays hard when collisions are rare.",
    },
    {
      title: "Experimental Gaussian Boson Sampling (arXiv:1905.00170)",
      url: "https://arxiv.org/pdf/1905.00170",
      publisher: "arXiv; published in Science Bulletin 64, 511–515 (2019)",
      note: "Opened 29 December 2026. Full text by Zhong and co-authors at USTC: checked three two-mode squeezed sources, the 12-mode network, threshold detection with 75% efficient detectors, up to five photons, sampling rates of 832, 163 and 23 kHz, and the likelihood-ratio tests against thermal, distinguishable and uniform samplers.",
    },
    {
      title: "Quantum computational advantage using photons (arXiv:2012.01625)",
      url: "https://arxiv.org/abs/2012.01625v1",
      publisher: "arXiv; DOI 10.1126/science.abe8770",
      note: "Opened 29 December 2026. Abstract page of Jiuzhang: checked 50 single-mode squeezed states, 100 modes, up to 76 clicks, an output space of about 10³⁰ and the claimed sampling rate about 10¹⁴ times faster than the supercomputer estimate.",
    },
    {
      title: "Phase-Programmable Gaussian Boson Sampling Using Stimulated Squeezed Light (arXiv:2106.15534)",
      url: "https://www.arxiv.org/pdf/2106.15534v1",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text of Jiuzhang 2.0 by Zhong and co-authors: checked 25 two-mode sources, a 144-mode circuit, up to 113 detection events, Hilbert space about 10⁴³, the claimed speed-up about 10²⁴ over brute force on Sunway TaihuLight, 30 groups of input phases, and overall transmission of 48% and 54%.",
    },
    {
      title: "Gaussian Boson Sampling with Pseudo-Photon-Number Resolving Detectors and Quantum Computational Advantage (arXiv:2304.12240)",
      url: "https://arxiv.org/pdf/2304.12240",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text of Jiuzhang 3.0 by Deng and co-authors: checked 25 two-mode sources, 144 modes fanned out to 1,152, up to 255 clicks, 1.27 µs per sample, Frontier estimates of about 600 years (average sample) and 3.1 × 10¹⁰ years (hardest), the 1.5 × 10¹⁶ ratio and 43% overall efficiency.",
    },
    {
      title: "Classical algorithm for simulating experimental Gaussian boson sampling (arXiv:2306.03709)",
      url: "https://arxiv.org/pdf/2306.03709",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text (v2, 4 December 2023) by Oh, Liu, Alexeev, Fefferman and Jiang: checked the experiments simulated (Borealis, Jiuzhang 1.0, 2.0 and 3.0), Polaris with A100 GPUs, bond dimension 10,000, 9.5 minutes for the longest tensor-network build and 62 minutes for 10 million samples, and the estimate that about 7% of 147.65 photons are genuinely squeezed in the 288-mode Borealis setting.",
    },
    {
      title: "Computational advantage of quantum random sampling (arXiv:2206.04079)",
      url: "https://arxiv.org/abs/2206.04079v4",
      publisher: "arXiv; published in Reviews of Modern Physics 95, 035001 (2023)",
      note: "Opened 29 December 2026. Abstract page of the review by Hangleiter and Eisert: checked the journal reference and that it covers complexity evidence, verification, superconducting and photonic experiments, classical simulation and open questions.",
    },
  ],
};
