import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. The error model in the examples is a simplified Gaussian-shift model.
export const gkpQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A qubit made of a grid",
      p: [
        "The Gottesman–Kitaev–Preskill (GKP) code, proposed in 2001 (see the research page), stores a qubit in a harmonic oscillator, such as a microwave cavity or a mode of light, so that small errors can be detected and corrected inside that single oscillator. The ideal logical states are combs: |0⟩ is a superposition of position eigenstates at even multiples of √π, and |1⟩ at odd multiples. Because the combs interleave, a small shift in position moves a peak only slightly, and the code can tell how far it moved by measuring position modulo √π.",
        "The same structure appears in momentum, so small shifts in both position and momentum are correctable. Photon loss and many other physical errors can be written as combinations of small shifts, which is why GKP codes protect well against the dominant error in oscillators.",
      ],
      formula: [
        "|0_L⟩ ∝ Σₙ |q = 2n√π⟩,   |1_L⟩ ∝ Σₙ |q = (2n+1)√π⟩",
        "correctable shifts:  |δq| < √π/2 ≈ 0.886  (same for δp)",
        "stabilisers:  displacements by 2√π in q and in p",
      ],
    },
    {
      h: "Real GKP states are finite",
      p: [
        "Ideal combs have infinite energy. Real states replace each spike with a narrow Gaussian peak of width Δ and wrap the whole comb in a broad Gaussian envelope. Peak width is often quoted as squeezing in decibels: more squeezing means narrower peaks and fewer errors. Fukui and colleagues (2018) noted that earlier fault-tolerant schemes needed 14.8 dB of squeezing and proposed a method needing less than 10 dB; exact targets depend on the surrounding code.",
      ],
    },
    {
      h: "How GKP fits into a larger computer",
      list: [
        "A single GKP qubit corrects small shifts but not large ones, so GKP qubits are usually concatenated with an outer code such as the surface code.",
        "The GKP decoder provides soft information: how close each measured shift was to the boundary. The outer decoder can use this to weight its decisions, improving the threshold.",
        "Clifford gates are Gaussian operations (beam splitters, squeezers, displacements), which are natural in optics.",
        "Preparing the states is the hard part: in microwave cavities this needs an ancilla transmon and feedback; in optics it needs non-Gaussian resources such as photon counting.",
      ],
    },
    {
      h: "Experiments",
      p: [
        "Campagne-Ibarcq and colleagues (2020) prepared and stabilised a GKP qubit in a superconducting cavity with repeated error correction (see the research page). Sivak and colleagues (2023) reported a GKP logical qubit living about 2.3 times longer than the best unprotected qubit in the same device, with control tuned by reinforcement learning (see the research page). Flühmann and colleagues (2019) encoded a GKP-type qubit in the motion of a single trapped ion, and Konno and colleagues (2024) produced a GKP state in propagating light at a telecommunication wavelength.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "The correctable window",
      setup: "Grid spacing between |0⟩ and |1⟩ peaks is √π ≈ 1.772.",
      steps: [
        "A shift is corrected to the nearest peak of the right parity if |δq| < √π/2",
        "√π/2 ≈ 0.886",
        "A shift of 0.9 crosses the midpoint and is corrected the wrong way, causing a logical error",
      ],
      result: "The code turns small continuous errors into nothing, and large ones into logical flips. Everything depends on how often shifts exceed 0.886.",
    },
    {
      title: "Error probability versus squeezing",
      setup: "Model each peak as a Gaussian with variance σ² = ½ × 10^(−s/10) (vacuum variance ½, squeezing s dB). A logical error occurs if the shift exceeds √π/2 in one quadrature.",
      steps: [
        "8 dB: σ ≈ 0.28, error ≈ 1.6 × 10⁻³",
        "10 dB: σ ≈ 0.22, error ≈ 7.4 × 10⁻⁵",
        "12 dB: σ ≈ 0.18, error ≈ 6.1 × 10⁻⁷",
      ],
      result: "Each 2 dB of extra squeezing lowers the error by more than a factor of 20 in this simple model. Real states have envelope effects and other noise, so treat these as illustrations.",
    },
    {
      title: "Reading a syndrome",
      setup: "A measurement of q modulo √π returns 0.30 (taking the result in the range −0.886 to 0.886).",
      steps: [
        "The state shifted by about +0.30 from the grid",
        "Apply a displacement of −0.30 in q",
        "The logical value is unchanged because 0.30 < 0.886",
      ],
      result: "The syndrome is a continuous number, not a bit. The size of the shift also tells the outer decoder how confident to be.",
    },
  ],
  practice: [
    { q: "What do the letters GKP stand for?", a: "Gottesman, Kitaev and Preskill." },
    { q: "What range of position shifts can a GKP qubit correct?", a: "|δq| < √π/2 ≈ 0.886 (in the usual units)." },
    { q: "Why can't ideal GKP states be made exactly?", a: "They would need infinite energy; real states have finite-width peaks and an envelope." },
    { q: "Why concatenate GKP qubits with another code?", a: "GKP alone cannot correct large shifts; an outer code handles the remaining logical errors." },
    { q: "What did Sivak et al. (2023) report?", a: "A GKP logical qubit lasting about 2.3 times longer than the best unprotected qubit in the device." },
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dictionary: logical qubit", href: "/dictionary/logical-qubit" },
  ],
  sources: [
    { label: "K. Fukui, A. Tomita, A. Okamoto and K. Fujii, “High-threshold fault-tolerant quantum computation with analog quantum error correction”, arXiv:1712.00294 (Physical Review X 8, 021054, 2018)", note: "Opened 12 Dec 2026. Earlier fault-tolerant schemes required 14.8 dB of squeezing; the proposed method relaxes this to below 10 dB.", href: "https://arxiv.org/abs/1712.00294" },
    { label: "C. Flühmann, T. L. Nguyen, M. Marinelli, V. Negnevitsky, K. Mehta and J. P. Home, “Encoding a qubit in a trapped-ion mechanical oscillator”, arXiv:1807.01033 (Nature, 2019)", note: "Opened 12 Dec 2026. GKP-type qubit in the motion of one calcium ion; logical states prepared with 87.3% average squared fidelity.", href: "https://arxiv.org/abs/1807.01033" },
    { label: "University of Tokyo press release on S. Konno et al., “Logical states for fault-tolerant quantum computation with propagating light”, Science (2024)", note: "Opened 12 Dec 2026. A GKP state realised in propagating light at a telecommunication wavelength, verified by homodyne measurement.", href: "https://www.t.u-tokyo.ac.jp/en/press/pr2024-01-19-001" },
    { label: "D. Gottesman, A. Kitaev and J. Preskill, “Encoding a qubit in an oscillator” (2001)", note: "", href: "/research/gottesman-kitaev-preskill-encoding-oscillator-2001" },
    { label: "P. Campagne-Ibarcq et al., “Quantum error correction of a qubit encoded in grid states of an oscillator” (2020)", note: "", href: "/research/campagne-ibarcq-gkp-error-correction-2020" },
    { label: "V. V. Sivak et al., “Real-time quantum error correction beyond break-even” (2023)", note: "", href: "/research/sivak-error-correction-beyond-break-even-2023" },
    { label: "QuantumAtlas worked-example check", note: "Gaussian tail probabilities computed in Python on 8 December 2026." },
  ],
};
