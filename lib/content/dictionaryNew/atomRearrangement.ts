import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const atomRearrangement: DictionaryTerm = {
  slug: "atom-rearrangement",
  term: "Atom Rearrangement",
  shortDefinition: "Turning a randomly loaded array of optical tweezers, where each trap holds one atom only about half the time, into a defect-free pattern of atoms. A camera image shows which traps are filled, a computer plans a set of moves, and a steerable tweezer beam carries atoms into the empty target sites. It is how neutral-atom quantum computers prepare their qubit registers.",
  category: "Hardware & Errors",
  definition: "Neutral-atom qubits are held in arrays of tightly focused laser beams called optical tweezers, loaded from a cloud of cold atoms. Loading is random: because of the collisional blockade effect, each tweezer ends up with either zero or one atom, with roughly equal odds. A 50-site array is therefore almost never completely full by chance. Rearrangement fixes this in real time. The experiment takes a fluorescence image, identifies which traps contain an atom, computes a list of moves from filled source sites to empty target sites, and executes the moves with a second tweezer steered by acousto-optic deflectors, or by sweeping the frequencies that form the array itself. A final image checks the result. The process works like a Maxwell's demon that uses information about the atoms to remove the entropy of random loading. It must be fast, because atoms are slowly lost to collisions with background gas, and each move must succeed with high probability, because the chance that all moves succeed falls exponentially with their number.",
  technicalDefinition: "Barredo et al. (2016) load up to 100 microtraps (1/e² radius about 1 µm, depth U₀/k_B ≈ 1 mK) from a ⁸⁷Rb magneto-optical trap with single-atom probability p ≈ 0.5. A moving tweezer of depth about 10U₀, ramped on in τ ≈ 0.3 ms and moved at v ≈ 10 nm/µs, transfers an atom between traps with 99.3% success. A heuristic algorithm sorts all possible source-target moves by length and selects the shortest first, needing about N/2 moves for N target sites, and obstacles are handled by splitting a move S → T blocked by a filled trap O into O → T and S → O. With a vacuum-limited single-atom lifetime τ_vac ≈ 10 s, a configuration of N atoms survives for about τ_vac/N, which sets the time budget. Endres et al. (2016) use one acousto-optic deflector to create 100 tweezers in a line, and move all occupied tweezers at once by sweeping the RF tones, in 3 ms.",
  analogy: "Seating guests at a long banquet table after they arrived and sat down at random. You take a photograph, work out who should move where to close the gaps, and then a waiter escorts people one by one to their new seats, as quickly as possible, before anyone gets bored and leaves.",
  useCases: [
    "Preparing defect-free qubit registers for neutral-atom quantum computers",
    "Building arbitrary 2D geometries (chains, ladders, triangular, honeycomb, kagome lattices) for quantum simulation",
    "Replacing atoms lost during an experiment from a reservoir of extra traps",
    "Moving atoms between zones of a zoned architecture during a computation",
    "Arranging atoms at chosen spacings to set Rydberg interaction strengths",
  ],
  relatedTerms: [
    { slug: "neutral-atom-qubit", term: "Neutral-Atom Qubit" },
    { slug: "magneto-optical-trap", term: "Magneto-Optical Trap" },
    { slug: "rydberg-blockade", term: "Rydberg Blockade" },
    { slug: "laser-cooling", term: "Laser Cooling" },
    { slug: "ion-shuttling", term: "Ion Shuttling" },
    { slug: "erasure-error", term: "Erasure Error" },
  ],
  misconceptions: [
    "Rearrangement does not change how atoms are loaded. Loading stays random; the process only removes the randomness afterwards using measured information.",
    "A high filling fraction does not mean a defect-free array. Barredo et al. report a filling fraction above 96% for a 5×5 target, yet only about 40% of runs had no defect at all.",
    "The optimal set of moves is not easy to find. Barredo et al. compare it to the travelling salesman problem and use a fast heuristic instead.",
    "Moving atoms does not necessarily destroy qubit coherence. Manetsch et al. demonstrate coherence-preserving transport and pick-up/drop-off of hyperfine qubits.",
  ],
  comparison: [
    "Ion shuttling moves ions with electrode voltages along fixed channels; tweezer rearrangement moves atoms with light in any direction in the plane.",
    "Optical lattices can be filled almost uniformly from a quantum gas (Barredo et al. cite filling above 90%), but offer less freedom of geometry and single-site control.",
    "Superconducting qubits have no loading problem: every qubit exists by fabrication, but cannot be moved.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Random loading", value: "p ≈ 0.5 (Barredo et al.); p ≈ 0.6 (Endres et al.)" },
    { label: "Single move success", value: "99.3% for τ ≈ 0.3 ms ramp and v ≈ 10 nm/µs (Barredo et al.)" },
    { label: "Speed", value: "Rearrangement within about 50 ms for N ≈ 50 (Barredo et al.); over 50 atoms defect-free in under 400 ms (Endres et al.)" },
    { label: "Occupation after sorting", value: "0.6 → 0.988(3) per site in the left 40 traps (Endres et al.)" },
    { label: "Time limit", value: "Configuration lifetime ≈ τ_vac/N with τ_vac ≈ 10 s (Barredo et al.)" },
    { label: "Scale reached", value: "Over 6,100 atoms in about 12,000 sites, trapping lifetime 23 minutes, imaging survival 99.98952(1)% (Manetsch et al.)" },
  ],
  article: [
    {
      h: "Random loading and why it needs fixing",
      p: [
        "Endres et al. explain that the collisional blockade effect ensures each tightly focused tweezer is either empty or holds a single atom. Barredo et al. observe a loading probability of about 0.5 per trap; Endres et al. report about 0.6. The probability that a given set of N sites is completely full is pᴺ, which is negligible for tens of atoms. The solution is to load more traps than needed and move atoms into a target pattern.",
        "Barredo et al. created up to 100 traps with a spatial light modulator, spaced 3 to 6 µm apart, and imaged the atoms by their 780 nm fluorescence. A moving tweezer steered by two acousto-optic deflectors, about ten times deeper than the static traps, picks up an atom, moves it and releases it into the target trap. Endres et al. instead created a line of 100 tweezers from one deflector driven by many RF tones, switched off the empty ones after the first image, and moved all occupied tweezers at once by sweeping the remaining tones, which took 3 ms.",
      ],
    },
    {
      h: "Planning the moves",
      p: [
        "Finding the shortest set of moves is a hard combinatorial problem. Barredo et al.'s heuristic lists every possible source-to-target move, sorts them by length, and assigns the shortest first until all targets are filled, giving about N/2 moves. When the moving tweezer would have to cross a filled trap, they replace the blocked move S → T by O → T followed by S → O, where O is the obstacle, so no atom is dragged along. For their largest arrays the full sorting ran within 50 ms of the first image. They note that better algorithms may matter for hundreds of atoms.",
      ],
    },
    {
      h: "What limits the size of a defect-free array",
      p: [
        "Two effects compete with array size. First, each move succeeds with probability about 0.993, so N/2 moves all succeed with probability 0.993^(N/2). Second, atoms are lost to background-gas collisions; with τ_vac ≈ 10 s, an N-atom configuration lasts about τ_vac/N. Barredo et al. estimate that, for their parameters, this limits defect-free arrays to around N ≈ 100 unless the vacuum or speed improves.",
        "The QuantumAtlas table combines the two effects for a 50 ms sequence. It is a simple model: it ignores imaging loss and the fact that a failed move can sometimes be repaired with spare atoms.",
      ],
      table: {
        head: ["Target atoms N", "All N/2 moves succeed (0.993^(N/2))", "No vacuum loss in 50 ms (e^(−N·0.05/10))", "Product"],
        rows: [
          ["25", "0.916", "0.882", "0.81"],
          ["50", "0.839", "0.779", "0.65"],
          ["100", "0.704", "0.607", "0.43"],
          ["200", "0.495", "0.368", "0.18"],
          ["1000", "0.030", "0.007", "2 × 10⁻⁴"],
        ],
        caption: "QuantumAtlas calculation, 9 December 2026, using Barredo et al.'s 99.3% move success, N/2 moves and τ_vac ≈ 10 s. Larger arrays need better move fidelity, faster sorting, longer vacuum lifetimes and repeated correction rounds.",
      },
    },
    {
      h: "Scaling up",
      p: [
        "Later work pushed these limits. Ebadi et al. (2021) ran a programmable simulator on deterministically prepared two-dimensional arrays of 64 to 256 atoms. Manetsch et al. trapped over 6,100 atoms in about 12,000 sites, with a room-temperature trapping lifetime of 23 minutes, imaging survival of 99.98952(1)% and imaging fidelity above 99.99%, and demonstrated coherence-preserving transport of hyperfine qubits over large distances, as part of a plan for zone-based computing.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Does 96% filling explain 40% defect-free arrays?",
      setup: "Barredo et al. report filling above 96% and about 40% defect-free outcomes for a 5×5 target. If each of the 25 sites is filled independently with probability 0.96, what is the chance all are filled?",
      steps: [
        "0.96²⁵ = 0.360.",
        "That is close to the observed 40%; a filling just above 96% (for example 0.965²⁵ = 0.41) matches even better.",
      ],
      result: "The defect-free rate follows from the per-site filling raised to the number of sites, which is why per-site fidelity must keep improving as arrays grow. QuantumAtlas arithmetic.",
    },
    {
      title: "Defect-free probability from Endres's occupation",
      setup: "Endres et al. measured a per-site occupation of 0.988 after rearrangement. Estimate the probability that a 50-atom line is defect-free, assuming independent sites.",
      steps: [
        "0.988⁵⁰ = 0.547.",
        "For 100 atoms: 0.988¹⁰⁰ = 0.30.",
      ],
      result: "About half of 50-atom runs, and fewer for 100 atoms. QuantumAtlas arithmetic under an independence assumption.",
    },
    {
      title: "Imaging loss in a 6,100-atom array",
      setup: "Manetsch et al. report imaging survival of 99.98952% per atom. How many atoms are expected to be lost per image of 6,100 atoms, and how often does every atom survive?",
      steps: [
        "Loss probability per atom: 1 − 0.9998952 = 1.048 × 10⁻⁴.",
        "Expected losses: 6,100 × 1.048 × 10⁻⁴ = 0.64 atoms per image.",
        "All survive: 0.9998952⁶¹⁰⁰ = 0.53.",
      ],
      result: "Even with record survival, about half of the images of a 6,100-atom array lose at least one atom, so large machines must detect and replace losses continuously. QuantumAtlas arithmetic.",
    },
    {
      title: "Time budget from the vacuum lifetime",
      setup: "With τ_vac ≈ 10 s (Barredo et al.), what is the configuration lifetime τ_vac/N for N = 50? With Manetsch et al.'s 23-minute lifetime, what is it for N = 6,100?",
      steps: [
        "Barredo: 10 s/50 = 0.2 s. A 50 ms sort uses a quarter of it.",
        "Manetsch: 23 min = 1,380 s; 1,380/6,100 = 0.23 s.",
      ],
      result: "A 120-fold longer single-atom lifetime keeps a 6,100-atom array's time budget at the same scale as a 50-atom array in 2016. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why does each tweezer hold at most one atom after loading?", a: "Because of the collisional blockade effect, a trap ends with zero or one atom, and in these experiments the probability of one is about 0.5–0.6." },
    { q: "Barredo et al.'s algorithm needs about N/2 moves. Why about half?", a: "With p ≈ 0.5, about half of the target sites are already filled; each empty one needs one move from a spare atom." },
    { q: "With 99.3% move success, what is the chance that 25 moves all succeed?", a: "0.993²⁵ ≈ 0.84." },
    { q: "What does the obstacle rule O → T, S → O achieve?", a: "It avoids moving the tweezer over a filled trap O, which could drag that atom along, by moving O into the target first and then refilling O from S." },
    { q: "Why do larger arrays need faster sorting even if each move is perfect?", a: "An N-atom configuration loses its first atom after about τ_vac/N, so the time available shrinks as N grows." },
  ],
  tryIt: [
    { label: "Neutral-Atom Lab", href: "/neutral-atom-lab" },
    { label: "Guide: arrays, loading and rearrangement", href: "/neutral-atom-lab/arrays-loading-and-rearrangement" },
    { label: "Dictionary: magneto-optical trap", href: "/dictionary/magneto-optical-trap" },
  ],
  sources: [
    { label: "D. Barredo et al., “An atom-by-atom assembler of defect-free arbitrary 2d atomic arrays”, Science 354, 1021 (2016)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of loading probability, trap parameters, 99.3% transfer, the move heuristic, τ_vac, 50 ms sorting and the 5×5 results.", href: "https://arxiv.org/abs/1607.03042" },
    { label: "M. Endres et al., “Cold matter assembled atom-by-atom” (arXiv:1607.03044)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of p ≈ 0.6, the 3 ms parallel move, 0.988 occupation and the 400 ms figure.", href: "https://arxiv.org/abs/1607.03044" },
    { label: "H. J. Manetsch et al., “A tweezer array with 6100 highly coherent atomic qubits”, Nature 647, 60 (2025)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2403.12021" },
    { label: "S. Ebadi et al., Nature 595, 227 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2012.12281" },
    { label: "QuantumAtlas calculation", note: "Move-success and vacuum-loss model, defect-free probabilities and time budgets computed with NumPy on 9 December 2026." },
  ],
};
