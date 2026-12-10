import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const spinGlass: DictionaryTerm = {
  slug: "spin-glass",
  term: "Spin Glass",
  shortDefinition: "A magnetic system, or its mathematical model, in which spins interact through couplings of random sign and strength, so that no arrangement satisfies all interactions. The result is frustration, a rugged energy landscape with many near-degenerate minima, and ground states that are NP-hard to find in general. Spin-glass models such as Sherrington–Kirkpatrick are the standard hard inputs for quantum annealing and QAOA.",
  category: "Core Principles",
  definition: "Panchenko's overview describes a spin glass as a disordered magnetic alloy that shows unusual magnetic behaviour, and the Sherrington–Kirkpatrick (SK) model of 1975 as its mean-field model: N Ising spins σᵢ = ±1, every pair coupled by an independent standard Gaussian random number gᵢⱼ, with Hamiltonian H_N(σ) = (1/√N) Σ gᵢⱼσᵢσⱼ. Because some couplings favour alignment and others anti-alignment, many triangles and loops of spins are frustrated: no assignment satisfies every bond. The energy landscape becomes rugged, with many local minima, some extremely close in energy to the ground state. Sherrington and Kirkpatrick's own replica-symmetric solution behaved unphysically at low temperature. Parisi then proposed a replica-symmetry-breaking solution, the Parisi ansatz, whose free-energy formula Guerra bounded and Talagrand proved correct in 2003. A key order parameter is the overlap R₁,₂ = (1/N) Σ σᵢ¹σᵢ² between two independently sampled states. For quantum computing, spin glasses matter because finding the ground state of a general Ising spin glass is NP-hard (Lucas), and because, as the Abbas et al. review notes, the gap of an annealing Hamiltonian closes exponentially with size in the glassy phase.",
  technicalDefinition: "SK model: H_N(σ) = N^{−1/2} Σ_{i,j=1}^{N} gᵢⱼσᵢσⱼ, gᵢⱼ i.i.d. N(0, 1). Covariance E[H_N(σ¹)H_N(σ²)] = N R₁,₂², with overlap R₁,₂ = N^{−1} Σ σᵢ¹σᵢ². Mixed p-spin generalisation: H_N = Σ_p β_p H_{N,p}, covariance N ξ(R₁,₂) with ξ(x) = Σ β_p² x^p. Free energy F_N = N^{−1} E log Σ_σ exp(−βH_N(σ)); its limit is given by the Parisi formula, inf over the functional order parameter ζ of the Parisi functional P(ζ) (Guerra's upper bound, Talagrand's matching proof). The Parisi ansatz predicts that the Gibbs measure's support is ultrametric: distances between any three points satisfy the strong triangle inequality, which corresponds to hierarchical clustering of pure states.",
  analogy: "Seating guests at a party where some pairs are friends and some are enemies, assigned at random. In a group of three where A likes B, B likes C, but A dislikes C, no seating plan keeps everyone happy. With hundreds of guests the number of decent compromises is enormous, and the best one is buried among many that are almost as good.",
  useCases: [
    "Hard benchmark instances for quantum annealers, QAOA and classical Ising solvers",
    "Models of combinatorial optimisation problems with random structure",
    "Theory of disordered magnets, neural network energy landscapes and random constraint problems",
    "Test bed for understanding why annealing gaps close in disordered systems",
  ],
  relatedTerms: [
    { slug: "ising-model", term: "Ising Model" },
    { slug: "qubo", term: "QUBO" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "quantum-optimization", term: "Quantum Optimization" },
    { slug: "np-complete", term: "NP-Complete" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "qaoa", term: "QAOA" },
  ],
  misconceptions: [
    "A spin glass is not an ordinary glass. The word refers to frozen disorder in spin directions, not to silica or any amorphous solid.",
    "Random couplings do not make the ground-state energy random in large systems. Per spin, it concentrates: in our samples the spread across instances shrank from 0.23 at N = 10 to 0.06 at N = 18.",
    "Frustration does not mean there is no ground state. There is always a lowest-energy configuration; the issue is that it violates some bonds and is hard to find.",
    "Quantum annealing does not escape spin-glass hardness automatically. The minimum gap can close exponentially with size in the glassy phase, as the Abbas et al. review notes.",
  ],
  comparison: [
    "Spin glass vs ferromagnet: a ferromagnet has couplings of one sign and two obvious ground states; a spin glass has mixed signs, frustration and many competing minima.",
    "SK vs mixed p-spin models: SK has only pair (p = 2) couplings; mixed p-spin models add random couplings among p spins at a time, and Panchenko notes Talagrand's original proof covered only even p.",
    "Spin glass vs random QUBO: the same object in different variables; a QUBO with random coefficients is a spin glass with random fields.",
    "Replica symmetric vs replica-symmetry breaking: the first assumes one pure state (correct at high temperature); the Parisi ansatz allows a hierarchy of states (needed at low temperature).",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "SK Hamiltonian", value: "H = N^(−1/2) Σ gᵢⱼσᵢσⱼ, gᵢⱼ standard Gaussian (1975)" },
    { label: "Order parameter", value: "Overlap R₁,₂ = (1/N) Σ σᵢ¹σᵢ²" },
    { label: "Exact free energy", value: "Parisi formula, proved by Talagrand after Guerra's bound (2003)" },
    { label: "Complexity", value: "Ground state of general Ising spin glasses is NP-hard (Lucas)" },
    { label: "Our N = 16 instance", value: "Ground −14.401, next level −14.390; greedy descent finds it 31% of the time" },
  ],
  article: [
    {
      h: "Frustration in four spins",
      p: [
        "Take four spins on a square with couplings J = +1 on three edges and J = −1 on the fourth, energy E = −Σ Jᵢⱼsᵢsⱼ. A satisfied ferromagnetic bond needs equal neighbours and a satisfied antiferromagnetic bond needs opposite ones. Going round the square, the product of the four couplings is −1, so an odd number of sign changes would be needed to close the loop. That is impossible, so at least one bond is always broken.",
        "Enumerating the 16 states confirms it: the minimum energy is −2 (three bonds satisfied, one broken), and it is reached by 8 configurations, because the broken bond can be any of the four edges and each solution has a global spin-flip partner. A plaquette whose coupling product is negative is called frustrated.",
        "In a spin glass, a finite fraction of all loops are frustrated. Each frustrated loop forces a compromise, and the compromises interact, which is what makes the ground state hard to find.",
      ],
    },
    {
      h: "Small SK instances computed by brute force",
      p: [
        "We generated SK instances with Gaussian couplings (NumPy, fixed seeds) exactly as in Panchenko's Eq. 1 and found their ground states by checking every configuration: 2¹⁰ to 2¹⁸ states.",
        "The ground-state energy per spin varied strongly between instances at N = 10 (from −0.644 to −1.319 across five samples, standard deviation 0.23) but much less at N = 18 (from −0.898 to −1.021, standard deviation 0.06). The mean stayed near −0.96 in all three sizes we tried. This shrinking spread illustrates self-averaging: in large systems one random instance is representative.",
        "For one N = 16 instance we also mapped the landscape. The ground state has energy −14.4015, but the next distinct level is −14.3899, only 0.012 higher, out of a total range of about 29. There are 14 local minima (7 spin-flip pairs), meaning states from which no single flip lowers the energy. A greedy algorithm that always makes the best single flip, run from 2,000 random starts, reached the true ground state 31% of the time; the rest got stuck in other minima. At N = 16 that is easy to fix by restarting. The trap count grows with size, though: across three instances per size we found 6–20 local minima at N = 12, 12–22 at N = 16 and 46–80 at N = 20, so a descent-based heuristic has ever more places to get stuck.",
      ],
      table: {
        head: ["N", "Ground energy per spin, 5 instances", "Mean", "Std. dev."],
        rows: [
          ["10", "−0.957, −1.319, −0.811, −0.644, −1.069", "−0.960", "0.23"],
          ["14", "−0.815, −1.037, −0.885, −1.011, −1.023", "−0.954", "0.09"],
          ["18", "−1.016, −1.010, −1.021, −0.902, −0.898", "−0.969", "0.06"],
        ],
        caption: "QuantumAtlas brute-force calculation with NumPy, SK Hamiltonian as in Panchenko's Eq. 1, 10 December 2026. Small samples; illustrative of self-averaging, not a precise estimate of the large-N limit.",
      },
    },
    {
      h: "The overlap: measuring how frozen the system is",
      p: [
        "A spin glass has no net magnetisation, so magnetisation cannot tell the frozen phase from the paramagnet. Instead one samples two configurations independently from the same Gibbs distribution and measures their overlap R₁,₂ = (1/N)Σ σᵢ¹σᵢ². In Panchenko's overview the overlap is the central quantity: the covariance of the Hamiltonian depends only on it, and the Parisi solution is a statement about its distribution.",
        "For a 12-spin SK instance we computed the exact overlap distribution by summing over all 4,096 × 4,096 pairs of configurations, weighted by Boltzmann factors. At β = 0.2 (high temperature) the average |R| was 0.24 and 58% of the probability lay at |R| ≤ 0.2: two samples are nearly unrelated. At β = 0.5, the average |R| rose to 0.42. At β = 1, 85% of the weight had |R| ≥ 0.8, and at β = 3 all of it did, because both samples sit in the ground state or its mirror image.",
        "In the infinite SK model below the critical temperature, the Parisi solution predicts a non-trivial overlap distribution with weight spread across many values, reflecting many pure states organised in an ultrametric hierarchy. A 12-spin system is far too small to show that structure, but it shows how the overlap moves from near zero to near ±1 as the system freezes.",
      ],
      formula: [
        "R₁,₂ = (1/N) Σᵢ σᵢ¹ σᵢ²",
        "E[H_N(σ¹) H_N(σ²)] = N R₁,₂²",
        "F_N = (1/N) E log Σ_σ e^{−βH_N(σ)}",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Is this triangle frustrated?",
      setup: "Three spins with couplings J₁₂ = +1, J₂₃ = +2, J₁₃ = −1, energy E = −Σ Jᵢⱼsᵢsⱼ.",
      steps: [
        "Product of couplings: (+1)(+2)(−1) = −2 < 0, so the triangle is frustrated.",
        "Best compromise: break the weakest bond. Satisfying J₂₃ and J₁₂ (s₁ = s₂ = s₃) breaks J₁₃.",
        "Energy: −(1) − (2) − (−1)(1) = −3 + 1 = −2.",
        "Breaking J₁₂ instead (s₁ = −s₂ = −s₃): −[(1)(−1) + (2)(1) + (−1)(−1)] = −2 as well. Breaking J₂₃, the strongest bond, gives 0.",
      ],
      result: "Ground energy −2, reached by breaking either of the two weight-1 bonds (four states counting mirror images). Equal-weight compromises are what create degeneracy in spin glasses.",
    },
    {
      title: "Search-space size for brute force",
      setup: "How many configurations would brute force check for N = 18, 50 and 100 spins?",
      steps: [
        "N = 18: 2¹⁸ = 262,144 (what we ran).",
        "N = 50: 2⁵⁰ ≈ 1.1 × 10¹⁵.",
        "N = 100: 2¹⁰⁰ ≈ 1.3 × 10³⁰.",
      ],
      result: "Exact enumeration stops being practical around N = 40–50 on ordinary hardware; beyond that only heuristics or clever exact methods remain.",
    },
    {
      title: "Restarts needed for a greedy heuristic",
      setup: "Greedy descent finds the ground state of our N = 16 instance with probability 0.31 per start. How many starts for 99% confidence?",
      steps: [
        "Need 1 − (1 − 0.31)^k ≥ 0.99.",
        "k ≥ ln(0.01) / ln(0.69) = 12.4.",
        "So 13 starts.",
      ],
      result: "13 restarts give 99% confidence here. In larger spin glasses the per-start success probability falls quickly, so the restart count explodes.",
    },
  ],
  practice: [
    { q: "When is a loop of Ising couplings frustrated?", a: "When the product of its couplings is negative, so no assignment satisfies all its bonds." },
    { q: "What is the overlap R₁,₂ of two identical configurations?", a: "1. For a configuration and its global flip, −1." },
    { q: "Who introduced the mean-field spin-glass model, and when?", a: "Sherrington and Kirkpatrick, 1975." },
    { q: "What did Talagrand prove?", a: "That the Parisi formula gives the limiting free energy of the SK model, building on Guerra's upper bound." },
    { q: "Why are spin glasses hard for quantum annealing?", a: "In the glassy phase the minimum gap of the annealing Hamiltonian closes exponentially with system size, so adiabatic run times grow exponentially." },
  ],
  tryIt: [
    { label: "Ising model and frustration", href: "/dictionary/ising-model" },
    { label: "Quantum optimisation: what speedups are realistic", href: "/dictionary/quantum-optimization" },
    { label: "Quantum annealing", href: "/dictionary/quantum-annealing" },
  ],
  sources: [
    {
      label: "Panchenko, The Sherrington-Kirkpatrick model: an overview, arXiv:1211.1094",
      note: "arXiv abstract page and PDF opened 10 December 2026. SK Hamiltonian (Eq. 1), overlap and covariance, mixed p-spin models, Parisi formula, Guerra bound, Talagrand's proof (2003), ultrametricity.",
      href: "https://arxiv.org/abs/1211.1094",
    },
    {
      label: "Lucas, Ising formulations of many NP problems, arXiv:1302.5843",
      note: "arXiv abstract page and PDF opened 10 December 2026. NP-hardness of Ising spin-glass ground states; link between partitioning problems and spin-glass theory.",
      href: "https://arxiv.org/abs/1302.5843",
    },
    {
      label: "Abbas et al., Challenges and Opportunities in Quantum Optimization, arXiv:2312.02279",
      note: "arXiv abstract page and PDF opened 10 December 2026. Exponential gap closing in the glassy phase of annealing.",
      href: "https://arxiv.org/abs/2312.02279",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Frustrated plaquette enumeration, brute-force SK ground states (N = 10, 14, 18, five instances each), local-minimum counts (N = 12, 16, 20) and greedy descent (N = 16), exact overlap distributions (N = 12), computed with NumPy on 10 December 2026.",
    },
  ],
};
