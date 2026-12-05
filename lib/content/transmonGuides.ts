export const TRANSMON_REVIEWED = "December 2026";

export type TSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "spectrum" | "dispersion" | "pulse" | "budget";
};

export type TransmonGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: TSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box,” Physical Review A (2007)", note: "The paper that introduced the transmon. Also listed in this site's research section.", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
  { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits,” Physical Review Letters (2009)", note: "The DRAG pulse-shaping idea. Cited from memory." },
  { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits,” Applied Physics Reviews (2019)", note: "A practical review of transmon design, control and readout. Cited from memory." },
  { label: "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff, “Circuit quantum electrodynamics,” Reviews of Modern Physics (2021)", note: "A long review of how superconducting circuits couple to resonators and to each other. Cited from memory." },
  { label: "J. A. Schreier et al., “Suppressing charge noise decoherence in superconducting charge qubits,” Physical Review B (2008)", note: "An experimental demonstration of charge-noise suppression in the large EJ/EC regime. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.integrate import solve_ivp

def levels(EJ, EC, ng, k=3, NC=15):
    n = np.arange(-NC, NC + 1)
    H = np.diag(4 * EC * (n - ng) ** 2) - EJ / 2 * (np.eye(len(n), k=1) + np.eye(len(n), k=-1))
    return np.linalg.eigvalsh(H)[:k]

EJ, EC = 50.0, 1.0
a, b = levels(EJ, EC, 0.0), levels(EJ, EC, 0.5)
print("f01", round(a[1] - a[0], 6), "alpha", round(a[2] - 2 * a[1] + a[0], 6))
print("dispersion of f01", abs((b[1] - b[0]) - (a[1] - a[0])))

def pi_pulse(tg, alpha):
    sig = tg / 4
    t = np.linspace(0, tg, 40001)
    A = np.pi / np.trapezoid(np.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2)), t)
    s = np.sqrt(2)
    def rhs(t, y):
        om = A * np.exp(-(t - tg / 2) ** 2 / (2 * sig ** 2))
        H = np.array([[0, om / 2, 0], [om / 2, 0, s * om / 2], [0, s * om / 2, alpha]], complex)
        return -1j * H @ y
    sol = solve_ivp(rhs, [0, tg], np.array([1, 0, 0], complex), rtol=1e-10, atol=1e-12)
    return np.abs(sol.y[:, -1]) ** 2

print(np.round(pi_pulse(10.0, -2 * np.pi * 0.3), 6))`;

export const guides: TransmonGuide[] = [
  {
    slug: "what-a-transmon-is",
    title: "What a transmon is",
    summary: "A superconducting circuit whose two lowest energy levels serve as a qubit, built from a Josephson junction and a large capacitor.",
    minutes: 8,
    sections: [
      {
        h: "A circuit that behaves like an atom",
        p: [
          "A transmon is an electrical circuit made of a few parts: a thin insulating barrier between two superconducting electrodes, called a Josephson junction, and a capacitor that is in parallel with it. Cooled to a few thousandths of a degree above absolute zero, the circuit has discrete energy levels, just as an atom does. The lowest two levels are used as the qubit states. Because the levels belong to a circuit, they can be engineered: the numbers that set them are the sizes of the capacitor and the junction, and those are chosen at fabrication.",
          "The junction is a nonlinear inductor. A pure inductor and capacitor make a harmonic oscillator whose levels are equally spaced, and then a microwave pulse that moves the system from the lowest level to the next also moves it from the next to the one above. That is useless for a qubit. The nonlinearity of the junction makes the spacing uneven: the step from level 1 to level 2 is a little smaller than the step from 0 to 1. The difference is called the anharmonicity, and it is what lets a control pulse address only the transition between the two lowest levels.",
        ],
      },
      {
        h: "Two energies and one ratio",
        p: [
          "Two energy scales describe the circuit. The charging energy E_C is the energy cost of putting one electron's charge on the capacitor, so a bigger capacitor gives a smaller E_C. The Josephson energy E_J measures how strongly the junction couples the two electrodes, and it grows with the junction's critical current. The ratio E_J/E_C decides the character of the device. When the ratio is of order one, the circuit is a charge qubit whose frequency depends strongly on stray electrical charge nearby. When the ratio is large, tens or more, it is a transmon, whose frequency is nearly independent of that charge.",
          "The lab's first tab shows this directly. At E_J/E_C = 1 the lowest levels move a lot as the gate charge is swept. At 50 the curves are almost flat. The price of that flatness is that the levels become more evenly spaced, so the relative anharmonicity shrinks. The design of a transmon is a compromise between charge insensitivity and anharmonicity, discussed in the third guide.",
        ],
        formula: [
          "H = 4 E_C (n − n_g)² − E_J cos φ",
          "f₀₁ ≈ √(8 E_J E_C) − E_C,    α ≈ −E_C   (large E_J/E_C)",
        ],
      },
      {
        h: "A concrete example",
        p: [
          "Take E_C = 0.3 GHz, a typical order of magnitude as I recall, and E_J/E_C = 50. The lab's exact diagonalisation gives f₀₁ = 18.942 E_C, which is 5.68 GHz, and an anharmonicity of −1.149 E_C, which is −345 MHz. The leading-order formula gives 19.000 E_C for the frequency, so it is accurate to about 0.3 percent here. The anharmonicity is 6.1 percent of the qubit frequency. Those numbers are in the range of real devices, which have qubit frequencies of a few gigahertz and anharmonicities of a few hundred megahertz, as I recall, though each manufacturer has its own design.",
        ],
        table: "spectrum",
      },
      {
        h: "What the qubit is made of",
        list: [
          "Metal: usually aluminium for the junction electrodes and capacitor pads, or niobium or tantalum for larger structures, patterned on silicon or sapphire. I mention these as common choices and not as a survey.",
          "A tunnel barrier: a few nanometres of aluminium oxide between two aluminium layers.",
          "A refrigerator: a dilution refrigerator keeps the chip at millikelvin temperatures so that the thermal energy is far below the qubit's energy.",
          "Microwave lines: the qubit is controlled and read out by signals in the few-gigahertz band.",
        ],
      },
      {
        h: "What the lab does and does not model",
        p: [
          "The lab diagonalises the exact Cooper-pair-box Hamiltonian in the charge basis, which describes the circuit's levels. It then adds a three-level model of a driven transmon and a simple decoherence estimate. It does not model the resonator used for readout, crosstalk between neighbouring qubits, the microwave control electronics or the fabrication variation that makes real qubit parameters scatter. It is a model of the single-qubit physics, not of a processor.",
        ],
        callout: "The transmon is the main qubit used in the superconducting devices on this site's hardware pages. The lab explains how the qubit works. It does not rate any particular machine.",
      },
    ],
    tryIt: [
      { label: "Lab: Energy levels", href: "/transmon-lab" },
      { label: "Dictionary: transmon", href: "/dictionary/transmon" },
      { label: "Research: Koch et al., 2007", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    ],
    faq: [
      { q: "Why is it called a transmon?", a: "The name comes from transmission-line shunted plasma oscillation qubit, as I recall. It is a short form that stuck." },
      { q: "Is a transmon an atom?", a: "No. It is a circuit made of metal and an insulating barrier. Its levels are discrete because of quantum mechanics, but they are set by the circuit, not by a nucleus." },
      { q: "Why does it need a refrigerator?", a: "The thermal energy must be much smaller than the qubit energy, and the metal must be superconducting. Both require millikelvin temperatures." },
      { q: "What do the levels above 1 do?", a: "They are unused as qubit states but they matter, because pulses can leak into level 2, and some gates use level 2 deliberately." },
      { q: "How do I choose E_J and E_C?", a: "By the compromise between charge insensitivity and anharmonicity, set at fabrication through the junction size and capacitor size." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "charge-dispersion-and-anharmonicity", "driving-a-transmon-and-leakage"],
  },
  {
    slug: "the-cooper-pair-box-hamiltonian",
    title: "The Cooper pair box Hamiltonian",
    summary: "The charge-basis Hamiltonian behind the lab, how it is diagonalised, and what the numbers say at three values of E_J over E_C.",
    minutes: 9,
    sections: [
      {
        h: "Variables",
        p: [
          "The circuit has one dynamical degree of freedom. It can be described by the integer n, the number of Cooper pairs that have crossed the junction onto the island, or by the phase φ across the junction. These are conjugate: n is the generator of shifts in φ, so a state with a definite number of pairs is a uniform superposition of all phases. The Hamiltonian has a kinetic part in n and a potential part in φ.",
          "The first term is quadratic in the charge and measures the electrostatic energy, in units of the charging energy E_C. The parameter n_g is an offset charge, set by gate voltages and, uncontrollably, by stray charges in the environment. It is this offset that makes the qubit sensitive to charge noise. The second term is the junction's energy, minus E_J times the cosine of the phase. In the charge basis, the cosine becomes a hopping term between neighbouring values of n with amplitude −E_J/2.",
        ],
        formula: [
          "H = 4 E_C (n̂ − n_g)² − E_J cos φ̂",
          "⟨n|H|n⟩ = 4 E_C (n − n_g)²,   ⟨n|H|n±1⟩ = −E_J / 2",
        ],
      },
      {
        h: "Diagonalising it",
        p: [
          "The charge basis is infinite, but the states with large |n| have a large electrostatic energy and barely matter for the low-lying levels. The lab truncates at |n| ≤ 15, which makes a matrix of size 31. It is a real symmetric tridiagonal matrix, and the lab's Jacobi eigenvalue routine finds all its eigenvalues. I compared the lowest levels with NumPy's eigenvalue routine for the same matrix at six values of E_J/E_C from 1 to 100, with E_C set to 1, and the qubit frequency, anharmonicity and charge dispersion agree to six digits.",
          "A truncation check is worth doing. At E_J/E_C = 100 the ground-state wavefunction is a narrow bump in φ, so in the charge basis it is broad, extending over only a few charge states. A cutoff of 15 is far beyond that, which is why the results are converged.",
        ],
      },
      {
        h: "Three regimes",
        p: [
          "At E_J/E_C = 1 the charging energy dominates. The levels follow the parabola 4E_C(n − n_g)² with small gaps opened at the crossings by the E_J term. The qubit frequency is 4.10 E_C and the anharmonicity is −3.98 E_C, so the second transition is nearly twice as far from the first as it should be for a harmonic oscillator, which makes the levels well separated. The frequency depends so strongly on n_g that the peak-to-peak variation of f₀₁ is 3.1 E_C, comparable with the frequency itself.",
          "At E_J/E_C = 10 the dependence on n_g is down to 0.25 E_C, about 3 percent of f₀₁ = 7.90 E_C. The anharmonicity is −2.55 E_C, 32 percent of the frequency. At 50 the variation is 4 × 10⁻⁵ E_C and the anharmonicity is 6 percent of the frequency. At 100 the variation is 2.5 × 10⁻⁸ E_C and the anharmonicity is 4 percent. These are exact diagonalisation results from the lab. The table in this guide shows the same quantities in a different layout.",
        ],
        table: "spectrum",
      },
      {
        h: "The oscillator limit",
        p: [
          "For large E_J/E_C the phase stays near zero, and the cosine can be expanded: −E_J cos φ ≈ −E_J + (E_J/2) φ² − (E_J/24) φ⁴. The first terms make a harmonic oscillator with frequency √(8E_J E_C), and the quartic term lowers the level spacing by E_C per step, giving the anharmonicity −E_C and the shift in the qubit frequency by −E_C. That is where the formula f₀₁ ≈ √(8 E_J E_C) − E_C comes from, a standard perturbation-theory result that I checked numerically against the exact spectrum at E_J/E_C of 10, 20, 50 and 100. At 100 it gives 27.284 against the exact value 27.245, and at 10 it gives 7.944 against 7.900. Higher-order corrections account for the small differences.",
        ],
        callout: "The oscillator picture explains why the transmon is nearly harmonic: the junction behaves like a weak nonlinearity added to an inductor.",
      },
      {
        h: "Using the lab to check",
        list: [
          "Set E_J/E_C = 20 and read the frequency and anharmonicity. Compare f₀₁ with √(8·20) − 1 = 11.65 in units of E_C.",
          "Drag E_J/E_C from 1 to 100 and watch the lines flatten.",
          "Change E_C and note that frequencies in GHz scale with it while the ratios do not.",
          "Compare the anharmonicity with −E_C: it approaches it from below as the ratio grows.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Treating n_g as a control knob. It is also a noise source.",
          "Forgetting the −E_C correction to the frequency. At E_J/E_C = 50 it is 5 percent.",
          "Confusing the Josephson energy with the qubit frequency. They differ by a factor of order √(E_J/E_C).",
          "Using this single-junction model for a tunable device without including the flux dependence of E_J.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Energy levels, drag the ratio", href: "/transmon-lab" },
      { label: "Guide: Charge dispersion and anharmonicity", href: "/transmon-lab/charge-dispersion-and-anharmonicity" },
      { label: "Guide: Reproduce the lab in Python", href: "/transmon-lab/reproduce-the-transmon-lab-in-python" },
    ],
    faq: [
      { q: "What is a Cooper pair?", a: "A pair of electrons bound together in a superconductor. The island's charge is counted in units of one pair, which is two electron charges." },
      { q: "Why does the Hamiltonian have a cosine?", a: "The energy of a Josephson junction depends on the phase difference across it as minus E_J cos φ." },
      { q: "Why a cutoff of 15?", a: "The low-lying wavefunctions extend over only a few charge states, so 15 on each side is far more than needed." },
      { q: "What is n_g?", a: "The offset charge, in units of 2e, induced by gates and stray charges. It shifts the parabola in the charge basis." },
      { q: "Does the lab include higher levels?", a: "The diagonalisation includes all levels in the truncated basis. The plots show the lowest three." },
    ],
    related: ["what-a-transmon-is", "charge-dispersion-and-anharmonicity", "reproduce-the-transmon-lab-in-python"],
  },
  {
    slug: "charge-dispersion-and-anharmonicity",
    title: "Charge dispersion and anharmonicity",
    summary: "The central design trade-off of the transmon: exponential suppression of charge noise against a shrinking anharmonicity, with the numbers.",
    minutes: 9,
    sections: [
      {
        h: "Why charge noise matters",
        p: [
          "The offset charge n_g is the electrical charge induced on the island by everything around it. In a real device it is not constant. Charged defects in the substrate and the oxide hop between positions, and each hop changes n_g by a small amount. If the qubit frequency depends on n_g, those hops make the frequency jump randomly, and a qubit whose frequency jumps loses phase coherence. Early charge qubits suffered from exactly this and had short coherence times.",
          "The charge dispersion is the range over which the qubit frequency varies as n_g sweeps over one period. The lab reports its peak-to-peak value for the 0 to 1 transition, in units of E_C and, in the Charge noise tab, in megahertz for the chosen E_C. A dispersion of zero would mean complete insensitivity to charge.",
        ],
      },
      {
        h: "Exponential suppression",
        p: [
          "The dispersion falls exponentially with √(E_J/E_C). From the lab's exact diagonalisation, the peak-to-peak dispersion of f₀₁ is 3.10 E_C at E_J/E_C = 1, 0.251 at 10, 0.0174 at 20, 4.0 × 10⁻⁵ at 50 and 2.5 × 10⁻⁸ at 100. With E_C = 300 MHz, the last two are about 12 kHz and 0.008 kHz. These are far below the other sources of frequency noise in a real device. That is the sense in which the transmon is charge-insensitive.",
          "The large-ratio formula, as I recall from the 2007 transmon paper, says that the dispersion of level m is proportional to e^{−√(8E_J/E_C)} times a power of E_J/E_C. The dispersion of the transition is dominated by the level with the larger dispersion, which is level 1. The table compares the exact numbers for levels 0 and 1 with the formula. The ratio of exact to formula approaches 1 as E_J/E_C grows: 0.895, 0.927, 0.955 and 0.968 for the ground level at 10, 20, 50 and 100, and 0.605, 0.728, 0.830 and 0.880 for level 1. The formula is an asymptotic expansion, which is why it is poor at moderate ratio and better at large.",
        ],
        table: "dispersion",
      },
      {
        h: "What is lost: anharmonicity",
        p: [
          "As E_J/E_C grows, the anharmonicity α stays near −E_C while the qubit frequency grows as √(8E_J E_C). So the relative anharmonicity |α|/f₀₁ falls: 97 percent at ratio 1, 32 percent at 10, 12.6 percent at 20, 6.1 percent at 50 and 4.0 percent at 100. A small relative anharmonicity means the 1 to 2 transition is close in frequency to the 0 to 1 transition, so a control pulse must be slow or carefully shaped to avoid exciting the second. The next guide quantifies that.",
          "There is no ratio that is perfect. A designer picks a point where the charge dispersion is far below the other noise and the anharmonicity is large enough for the fastest gate wanted. In practice, as I recall, devices are designed at ratios of several tens, but the choice depends on the architecture and I do not claim a standard value.",
        ],
        callout: "The transmon trades a little anharmonicity for an exponential gain in charge insensitivity, and the exponential wins easily.",
      },
      {
        h: "Worked example",
        p: [
          "Suppose E_C = 250 MHz and you consider E_J/E_C = 30 and 60. The lab's engine gives an anharmonicity of −1.236 E_C at 30 and −1.132 E_C at 60, which is −309 MHz and −283 MHz, a drop of 8.5 percent. The peak-to-peak charge dispersion of f₀₁ is 1.8 × 10⁻³ E_C at 30, about 0.45 MHz, and 7.5 × 10⁻⁶ E_C at 60, about 2 kHz. Going from 30 to 60 therefore gains a factor of roughly 240 in charge insensitivity for a loss of 8.5 percent in anharmonicity, which is why the exponential wins. The qubit frequency rises from 14.4 E_C to 20.9 E_C, from 3.6 GHz to 5.2 GHz. Try both ratios in the lab to check the numbers.",
        ],
      },
      {
        h: "Other noise the transmon still has",
        list: [
          "Flux noise, for devices whose E_J is tunable with a magnetic flux through a loop.",
          "Photon shot noise from thermal photons in the readout resonator, as I recall.",
          "Energy relaxation by defects in materials and by quasiparticles, which sets T1.",
          "Charge-parity switching, in which a single quasiparticle tunnelling changes n_g by one half, which matters at small dispersion.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading zero charge dispersion as zero noise. Other noise sources remain.",
          "Comparing dispersions at different E_C without rescaling.",
          "Assuming larger E_J/E_C is always better. The anharmonicity falls.",
          "Using the asymptotic formula at ratios below 20.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Charge noise tab", href: "/transmon-lab" },
      { label: "Guide: Driving a transmon and leakage", href: "/transmon-lab/driving-a-transmon-and-leakage" },
      { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
    ],
    faq: [
      { q: "What is the charge dispersion?", a: "The variation of the qubit frequency as the offset charge changes over one period." },
      { q: "Why does it fall exponentially?", a: "Charge sensitivity comes from tunnelling of the phase between neighbouring minima of the cosine potential, and that tunnelling is suppressed exponentially as the barrier grows." },
      { q: "Is the formula exact?", a: "No. It is the leading term of a large-ratio expansion and the lab shows how far it is from the exact value." },
      { q: "Why not make E_J/E_C very large?", a: "Because the anharmonicity falls toward E_C while the frequency grows, making fast selective gates harder." },
      { q: "Are real devices limited by charge noise?", a: "As far as I know, not at transmon ratios. Other mechanisms limit coherence." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "driving-a-transmon-and-leakage", "coherence-times-and-gate-speed"],
  },
  {
    slug: "driving-a-transmon-and-leakage",
    title: "Driving a transmon and leakage",
    summary: "A three-level model of a microwave pulse, what leakage to level 2 looks like in numbers, and what the derivative correction does and does not fix.",
    minutes: 10,
    sections: [
      {
        h: "The three-level model",
        p: [
          "A microwave drive couples neighbouring transmon levels. The matrix element from level n to level n+1 grows as the square root of n+1, so the 1 to 2 coupling is √2 times the 0 to 1 coupling. In the frame rotating at the drive frequency, chosen to match the 0 to 1 transition, level 2 appears detuned by the anharmonicity α. The Hamiltonian is a 3 by 3 matrix: the drive amplitude Ω(t)/2 on the 0-1 element, √2 Ω(t)/2 on the 1-2 element, and α on the diagonal for level 2. This is the rotating-wave approximation, valid when the drive is weak compared with the qubit frequency itself.",
          "The lab integrates this equation with a fourth-order Runge-Kutta method. I checked the final populations against SciPy's adaptive integrator for pulses of 5, 10, 20 and 40 ns, with and without the derivative term, and the populations agree to the six digits printed.",
        ],
        formula: [
          "H = α |2⟩⟨2| + (Ω_x(t)/2) (|0⟩⟨1| + √2 |1⟩⟨2| + h.c.) + (Ω_y(t)/2) (−i |0⟩⟨1| − i√2 |1⟩⟨2| + h.c.)",
          "Gaussian envelope, σ = t_g/4, area π for an X rotation",
        ],
      },
      {
        h: "What the numbers show",
        table: "pulse",
        p: [
          "The table is for α = −300 MHz and a Gaussian π pulse starting in |0⟩. A 5 ns pulse ends with 6.7 percent of the population outside |1⟩, 5.1 percent in |0⟩ and 1.7 percent in |2⟩. A 10 ns pulse leaves 1.5 percent in the wrong state in total, with 0.064 percent in |2⟩. A 20 ns pulse has 0.37 percent wrong and a 40 ns pulse 0.093 percent wrong. So the error falls quickly as the pulse lengthens, because a longer pulse has a narrower spectrum that overlaps less with the 1 to 2 transition.",
          "Most of the error at 10 ns and above is not leakage. The leakage is 6 × 10⁻⁴ at 10 ns, while the population left in |0⟩ is 1.4 percent. The extra error comes from the second level shifting the 0 to 1 transition during the pulse, a dynamic Stark shift, which detunes the drive from resonance and leaves the rotation incomplete. I checked that this is a level-2 effect by enlarging the anharmonicity in the model at a fixed 10 ns pulse: the population error is 1.5 percent at 300 MHz, 0.13 percent at 1 GHz, 0.015 percent at 3 GHz and 0.0013 percent at 10 GHz, falling roughly as one over the square of the anharmonicity. This is a point that is easy to miss when people talk only about leakage.",
        ],
      },
      {
        h: "The derivative correction",
        p: [
          "The DRAG idea, as I recall from the Motzoi et al. paper, adds a second drive quadrature proportional to the time derivative of the first, with a coefficient set by the anharmonicity. In the lab the coefficient is minus the derivative divided by α, with the sign chosen by trying both: in this lab's convention the positive coefficient reduced the error and the negative one made it worse.",
          "The result is mixed. At 5 ns it cuts the leakage from 1.7 percent to 0.38 percent, a factor of 4.4, and the population error from 6.7 percent to 3.8 percent. At 10 ns and above the leakage is unchanged, at 6.4 × 10⁻⁴ plain against 6.9 × 10⁻⁴ with the correction, but the population error halves, from 1.47 to 0.79 percent at 10 ns, 0.37 to 0.19 at 20 ns, and 0.093 to 0.046 at 40 ns. So in this model the first-order correction mainly removes the phase-type error and helps leakage only for very short pulses. A more complete treatment adds a detuning correction too, which I have not included, and the full theory has higher orders. Do not read this lab as a statement about what real devices achieve.",
        ],
        callout: "The numbers belong to a three-level rotating-wave model with a Gaussian pulse. They show trends, and not the performance of a particular chip.",
      },
      {
        h: "Why this limits gate speed",
        p: [
          "The anharmonicity sets a speed limit. A pulse of length t has frequency components of order 1/t. When 1/t approaches |α|/2π, the spectrum overlaps the 1 to 2 transition, and leakage and Stark shifts grow. With α = −300 MHz, 1/t is 100 MHz at t = 10 ns, well below the anharmonicity, and the leakage is at the 10⁻⁴ level. At 5 ns the spectrum reaches 200 MHz and the leakage jumps to the percent level. That scaling is why designers want a large anharmonicity, which pushes the transmon design toward smaller E_J/E_C, the opposite of what charge insensitivity prefers.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Equating leakage with the whole pulse error. In the table the dynamic phase error is larger at longer pulses.",
          "Copying the sign of the derivative term from a paper without checking its convention.",
          "Ignoring higher levels. The model has only three levels, and a fast pulse can reach level 3.",
          "Treating the rotating-wave model as exact for pulses shorter than a few nanoseconds.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Drive and leakage, switch DRAG on and off", href: "/transmon-lab" },
      { label: "Lab: Speed and decoherence", href: "/transmon-lab" },
      { label: "Guide: Coherence times and gate speed", href: "/transmon-lab/coherence-times-and-gate-speed" },
    ],
    faq: [
      { q: "What is leakage?", a: "Population that leaves the two computational levels, here into level 2." },
      { q: "What is the rotating-wave approximation?", a: "Dropping terms that oscillate at twice the drive frequency, valid for weak, near-resonant drives." },
      { q: "Does DRAG remove leakage?", a: "In this model it reduces leakage only for the shortest pulse tested. It halves the other error at longer pulses." },
      { q: "Why is the 1-2 coupling √2 larger?", a: "Because the matrix element between oscillator-like levels grows as the square root of the level number." },
      { q: "Can pulses be made arbitrarily short?", a: "Not without leakage and Stark shifts, because a short pulse has a broad spectrum." },
    ],
    related: ["charge-dispersion-and-anharmonicity", "coherence-times-and-gate-speed", "two-qubit-gates-and-coupling"],
  },
  {
    slug: "coherence-times-and-gate-speed",
    title: "Coherence times and gate speed",
    summary: "How T1 and T2 combine with pulse errors to set a best gate length, with an explicit table and the physical limits on T2.",
    minutes: 9,
    sections: [
      {
        h: "T1 and T2",
        p: [
          "Two times describe how long a qubit keeps its information. T1 is the energy relaxation time: the excited state decays to the ground state with probability 1 − e^{−t/T1} in time t. T2 is the coherence time of superpositions, the time over which the phase relation between 0 and 1 decays. The two are linked by 1/T2 = 1/(2T1) + 1/T_φ, where T_φ is the pure dephasing time. So T2 can never exceed 2T1, and the lab caps it there. The decoherence lab on this site works through the derivation and the fidelity formula in detail.",
          "For an idle qubit the average fidelity of the identity operation over time t is (3 + 2e^{−t/T2} + e^{−t/T1})/6, a formula I verified against an explicit Kraus-operator calculation in the decoherence lab. For short times the error is about t/(3T2) + t/(6T1).",
        ],
      },
      {
        h: "Adding pulse error",
        table: "budget",
        p: [
          "The table adds the π-pulse population error with DRAG at |α| = 300 MHz to the idle error for the same duration. For T1 = T2 = 50 µs the pulse error dominates below about 40 ns: at 12 ns the pulse error is 5.4 × 10⁻³ and decoherence only 1.2 × 10⁻⁴. At 48 ns the pulse error has fallen to 3.2 × 10⁻⁴ and decoherence has risen to 4.8 × 10⁻⁴, so the two are comparable and the total, 8.0 × 10⁻⁴, is close to its minimum. At 96 ns decoherence dominates and the total is 1.04 × 10⁻³. For T1 = T2 = 200 µs the total keeps falling past 96 ns: 3.2 × 10⁻⁴ at 96 ns.",
          "So the best gate time moves to longer durations as the coherence times shorten, and moves to shorter durations as they improve, until the leakage and Stark shifts of short pulses dominate. That is the speed and decoherence trade-off in its simplest form.",
        ],
      },
      {
        h: "What the estimate leaves out",
        list: [
          "It uses the population error 1 − P(|1⟩) of a π pulse, which is not the average gate fidelity. The fidelity over all input states includes phase errors.",
          "It adds the idle error for the pulse duration, which treats decoherence during the pulse as the same as at rest. That is an approximation, since the driven qubit is not idle.",
          "It ignores two-qubit gates, which are slower and noisier than single-qubit gates in superconducting devices, as I recall.",
          "It ignores readout error, crosstalk and drifts in frequency.",
        ],
        callout: "A single-qubit gate error near 10⁻⁴ can be understood from these terms alone. Real devices are limited by additional effects that this lab does not include.",
      },
      {
        h: "Physical sources of the times",
        p: [
          "T1 is set by energy loss: to defects in the materials, which behave like two-level systems that absorb energy near the qubit frequency, to quasiparticles, and to coupling to the readout line through the resonator, called the Purcell effect. T_φ is set by fluctuations of the qubit frequency, from flux noise in tunable qubits and from photons in the readout resonator. I give these as a standard list and not as a diagnosis of any machine. The improvement of coherence times over the years has come from materials, fabrication and design, and I do not quote figures here because they are specific to each device and change quickly. The hardware pages on this site are the place for current numbers.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting T2 greater than 2T1.",
          "Assuming that a longer coherence time always allows a slower gate. Leakage and pulse errors go the other way.",
          "Comparing gate fidelities from different benchmarking methods as if they were the same quantity.",
          "Forgetting that a quantum computer needs two-qubit gates, whose errors are larger.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decoherence tab", href: "/transmon-lab" },
      { label: "Decoherence T1 T2 Lab", href: "/decoherence-t1-t2-lab" },
      { label: "Hardware: IBM Heron", href: "/hardware/ibm-heron" },
    ],
    faq: [
      { q: "What is the maximum T2?", a: "Twice T1, reached when there is no pure dephasing." },
      { q: "Why does the optimum gate time depend on coherence?", a: "Short gates have larger pulse error and long gates have more decoherence, so the minimum of the sum moves with the coherence time." },
      { q: "Is the lab's total error a gate fidelity?", a: "No. It is a simple sum of a pulse population error and an idle decoherence error." },
      { q: "Where do real devices stand?", a: "See the hardware pages. I do not quote device numbers here." },
      { q: "What about two-qubit gates?", a: "They are covered conceptually in the next guide. The lab does not simulate them." },
    ],
    related: ["driving-a-transmon-and-leakage", "two-qubit-gates-and-coupling", "error-sources-in-real-superconducting-devices"],
  },
  {
    slug: "two-qubit-gates-and-coupling",
    title: "Two-qubit gates and coupling",
    summary: "How two coupled transmons exchange energy, why the level-2 state makes a controlled-phase gate possible, and a gate-time estimate from the page's own arithmetic.",
    minutes: 9,
    sections: [
      {
        h: "Coupling two transmons",
        p: [
          "Two transmons placed near each other are coupled, either by a shared capacitor or through an intermediate element such as a resonator or another circuit. In the lowest-order description the coupling exchanges one excitation between the qubits with strength g: it connects the state |01⟩ to |10⟩ with matrix element g. When the two qubit frequencies are the same, an excitation placed on one qubit oscillates between them, completely, at a rate set by g. When the frequencies differ by much more than g, the exchange is suppressed and the states are shifted only slightly. Frequency difference is therefore a switch: far detuned means the qubits are nearly independent, and resonant means they interact strongly.",
          "A transmon is not a perfect two-level system, and the coupling also connects the doubly excited state |11⟩ to the states |02⟩ and |20⟩, in which one qubit is in level 2 and the other in level 0. Because of the harmonic-oscillator-like matrix elements from the previous guide, that coupling is √2 g, not g. This is the key to the most common kind of two-qubit gate for transmons.",
        ],
      },
      {
        h: "The |11⟩ and |02⟩ avoided crossing",
        p: [
          "Suppose qubit B is tuned so that the energy of |02⟩ equals that of |11⟩. This happens when qubit B's frequency is lower than qubit A's by the anharmonicity of B, in magnitude |α_B|. The two states are then coupled with matrix element √2 g, and they form an avoided crossing with splitting 2√2 g between the two eigenstates. If the system starts in |11⟩ and stays at resonance for a time t, the population oscillates between |11⟩ and |02⟩ with angular frequency 2√2 g. After one full cycle, the population is back in |11⟩ but its amplitude has acquired a factor of −1, the same sign change that a spin-1/2 gets from a 2π rotation. The other computational states, |00⟩, |01⟩ and |10⟩, are not at a crossing and do not pick up that sign. The result is a conditional phase of π on |11⟩, which is a controlled-Z gate up to single-qubit phases.",
          "This derivation is the page's own, from the two-level problem formed by |11⟩ and |02⟩. It ignores the more distant |20⟩ state, the small dispersive shifts of the other states, and the details of how the qubit frequency is moved. The gate time is one cycle, t = 1/(2√2 g_f) with g_f = g/2π in frequency units. For g_f = 10 MHz this is 35 ns. For 5 MHz it is 71 ns. These are estimates for a gate of this type, and not the gate times of any specific device.",
        ],
        formula: [
          "H_eff = [[E₁₁, √2 g], [√2 g, E₀₂]],   splitting at resonance = 2√2 g",
          "t_CZ = 2π / (2√2 g) = 1 / (2√2 g_f)",
        ],
      },
      {
        h: "Other approaches, from memory",
        p: [
          "There are other ways to entangle transmons, and I mention them from memory without detail. In a cross-resonance scheme, one qubit is driven at the frequency of its neighbour, which creates an interaction that is not tied to moving frequencies, so it suits devices whose qubits have fixed frequencies. In schemes with a tunable coupler, an extra circuit element between the qubits is adjusted to turn the effective coupling on and off, which lowers unwanted always-on interaction. Each approach has its own error mechanisms and calibration problems, and the choice differs between companies and generations. The hardware pages on this site describe particular processors. Treat any statement of which device uses which scheme as something to check against that device's own documentation.",
        ],
      },
      {
        h: "Why two-qubit gates are harder",
        list: [
          "They are longer: tens to hundreds of nanoseconds in the estimates above, against ten to twenty for a single-qubit pulse, so decoherence during the gate is larger.",
          "They need frequency control or strong drives, both of which add noise channels such as flux noise on a tuned qubit.",
          "They involve the |02⟩ level, so leakage out of the computational space is a design concern.",
          "Neighbouring qubits interact weakly all the time, which produces unwanted phases that have to be calibrated and cancelled.",
        ],
        callout: "A computation's error budget is dominated by two-qubit gates in most superconducting designs, as I recall. That is why the lab on this page stops at the single qubit and leaves the processor to the hardware pages.",
      },
      {
        h: "A worked estimate",
        p: [
          "Take g_f = 8 MHz and T1 = T2 = 100 µs. The CZ time is 1/(2√2 × 8 MHz) = 44 ns. During it, each of the two qubits is exposed to decoherence for 44 ns. Using the idle fidelity formula from the previous guide as a rough proxy, each qubit contributes about 44 ns/100 µs × (1/3 + 1/6) = 2.2 × 10⁻⁴, so the two together contribute about 4.4 × 10⁻⁴. This is the part of the gate error that coherence alone would set. It is a lower bound for the gate error in this simple picture, because it ignores leakage into |02⟩, the sign and frequency of the unwanted phases, and the pulse shape, which add to it. The lab does not simulate this gate, so treat the number as arithmetic and not as a measurement.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that more coupling is always better. Larger g gives faster gates and also stronger unwanted interaction.",
          "Forgetting the √2 in the coupling of |11⟩ to |02⟩.",
          "Treating the avoided crossing as a measurement of g without checking the detuning condition.",
          "Quoting a gate time without saying which scheme produced it.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decoherence", href: "/transmon-lab" },
      { label: "Guide: Coherence times and gate speed", href: "/transmon-lab/coherence-times-and-gate-speed" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
    ],
    faq: [
      { q: "Why does level 2 help make an entangling gate?", a: "Because the |11⟩ state is coupled to |02⟩ with a different matrix element than the other states are coupled to anything, so a controlled phase appears when the system is taken around the avoided crossing." },
      { q: "What does g stand for?", a: "The coupling strength between the qubits, here in angular units. g_f is the same quantity in cycles per second." },
      { q: "Is the 35 ns figure a real gate time?", a: "No. It is the arithmetic for g_f = 10 MHz in a simple two-level model. Real gate times depend on the scheme and device." },
      { q: "Do all transmon devices use this gate?", a: "No. Different devices use different schemes, and I do not list which from memory." },
      { q: "Are two-qubit gates the main error source?", a: "In most superconducting processors that I know of, they are the largest single-gate error, but consult device documentation for specifics." },
    ],
    related: ["coherence-times-and-gate-speed", "error-sources-in-real-superconducting-devices", "driving-a-transmon-and-leakage"],
  },
  {
    slug: "error-sources-in-real-superconducting-devices",
    title: "Error sources in real superconducting devices",
    summary: "A map of what limits real transmon processors beyond the single-qubit model: materials, quasiparticles, crosstalk, readout, and cosmic rays, with careful hedging.",
    minutes: 8,
    sections: [
      {
        h: "What the lab leaves out",
        p: [
          "The lab on this page is a model of one qubit: a perfect circuit, a clean drive, and a simple decoherence estimate. A real processor has dozens to over a hundred qubits on a chip, wired to room-temperature electronics through a refrigerator. The distance between the model and the machine is made up of a list of effects, and this guide names them. It does not give numbers for any particular device, because those change from generation to generation and between chips on the same wafer. For current published figures, read the hardware pages on this site and, better, the manufacturer's own documentation.",
        ],
      },
      {
        h: "Energy loss and the materials",
        p: [
          "Energy relaxation in the best qubits is thought to be dominated by loss in the materials near the qubit. Surfaces and interfaces between the metal, the substrate and the air have thin layers of oxide and adsorbed material, and some of these host defects that behave as two-level systems and absorb energy at the qubit frequency. As I recall, a large part of the progress in coherence over the past decade has come from cleaner fabrication, better surface treatment, and the use of different metals such as tantalum, and I cite this as the general picture and not as a result I have checked. Because the defects are individual, a qubit's T1 can change over time and from one cooldown to another.",
          "Quasiparticles, which are broken Cooper pairs, are another source of loss. They are created by stray radiation and by thermal effects, and they can tunnel through the junction and absorb energy. Shielding and filtering of the lines reduce them.",
        ],
      },
      {
        h: "Dephasing and the environment",
        list: [
          "Flux noise: in tunable qubits, the frequency depends on a magnetic flux, so noise in that flux dephases the qubit.",
          "Photon noise: thermal photons in the readout resonator shift the qubit frequency through the dispersive coupling, as I recall.",
          "Charge-parity switching: a single quasiparticle changes the offset charge by half a Cooper pair, which matters when the charge dispersion is not small, as in the lab's lower ratios.",
          "Temperature: if the effective temperature of the qubit is above the refrigerator's, there is thermal population of the excited state.",
        ],
      },
      {
        h: "Control and crosstalk",
        p: [
          "On a chip with many qubits, a drive meant for one qubit also reaches its neighbours, with reduced strength, and the qubits' frequencies are often spaced only a few hundred megahertz apart. Compensation pulses and careful frequency allocation limit the effect. The electronics generate pulses with finite resolution and some noise, and the cables and filters distort them, so the pulse that reaches the qubit differs from the pulse that was programmed. Calibration compensates for this and has to be repeated, because device parameters drift. The pulse model on this page assumes a perfect Gaussian pulse with exact timing, and the real pulse errors from the electronics are not in it.",
        ],
        callout: "Gate errors measured on a device combine every item on this page. The lab explains only the ones that come from the qubit's own level structure and from relaxation.",
      },
      {
        h: "Readout",
        p: [
          "The state of a transmon is read by coupling it to a resonator and measuring the resonator's response. The resonator's frequency depends on the qubit state, and a microwave pulse at the right frequency returns a different signal for 0 and 1. Errors arise from relaxation during the measurement, from the noise of the amplifiers, and from the measurement itself disturbing the qubit. Readout is typically slower than gates and has an error that is larger than single-qubit gate error, as I recall, which is why mid-circuit measurement and feedback are harder than gates.",
        ],
      },
      {
        h: "Correlated events",
        p: [
          "A different kind of error is one that hits many qubits at once. High-energy particles, including cosmic-ray muons and radioactivity in the materials, deposit energy in the substrate and create bursts of quasiparticles that spread across the chip and degrade many qubits for a short time. Such events are a particular problem for error correction, which assumes that errors on different qubits are largely independent. Google's reports on its error-correction experiments mention this issue, as I recall, and I cite it from memory without details. Mitigations include shielding, changes to the chip design and operating underground.",
        ],
      },
      {
        h: "How to read a device claim",
        list: [
          "Ask which quantity: T1, T2, single-qubit gate error, two-qubit gate error, or readout error. They differ by orders of magnitude.",
          "Ask whether it is a median, a mean, or the best qubit on the chip.",
          "Ask how it was measured: randomised benchmarking, interleaved benchmarking, or process tomography, which measure somewhat different things.",
          "Ask when: parameters drift, and a number measured last week may not hold today.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the best qubit's coherence time as the device's.",
          "Attributing all errors to the qubit when control, readout and crosstalk contribute.",
          "Assuming errors on different qubits are independent.",
          "Taking a number from a news article without the benchmarking method.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: IBM Heron", href: "/hardware/ibm-heron" },
      { label: "Hardware: Google Willow", href: "/hardware/google-willow" },
      { label: "Research: Sivak et al., 2023", href: "/research/sivak-error-correction-beyond-break-even-2023" },
    ],
    faq: [
      { q: "What limits T1 in good qubits?", a: "As far as I know, loss in the materials near the qubit, notably defects at surfaces and interfaces, with quasiparticles and the readout coupling also contributing." },
      { q: "Why do coherence times vary between qubits?", a: "Because individual defects and local fabrication details differ from one qubit to the next." },
      { q: "What is crosstalk?", a: "A control or measurement signal for one qubit that also affects another." },
      { q: "Why are cosmic rays a problem?", a: "They can disturb many qubits at the same time, which breaks the assumption of independent errors used in error-correction analysis." },
      { q: "Where can I find actual numbers?", a: "On the hardware pages here, and in the manufacturer's documents. They change, so check the date." },
    ],
    related: ["two-qubit-gates-and-coupling", "coherence-times-and-gate-speed", "reproduce-the-transmon-lab-in-python"],
  },
  {
    slug: "reproduce-the-transmon-lab-in-python",
    title: "Reproduce the transmon lab in Python",
    summary: "A short NumPy and SciPy script that diagonalises the Cooper-pair-box Hamiltonian and integrates a driven three-level transmon, with the output it gave.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script below reproduces the two main computations of the lab with standard libraries. It builds the 31 by 31 charge-basis Hamiltonian for E_J/E_C = 50 and E_C = 1, diagonalises it for several values of the gate charge n_g, and reports the qubit frequency, the anharmonicity and the charge dispersion. It then integrates a three-level driven transmon with a Gaussian π pulse of 10 ns and anharmonicity −300 MHz, using SciPy's adaptive integrator, and prints the final populations. It is a separate implementation from the one in the lab, and agreeing with it is the check that both are right.",
          "I ran this script and the lab's engine on the same inputs, and the printed values below are the output of the script. The site's lab uses a fixed-step Runge-Kutta integrator in TypeScript, which gives the same populations to the six digits printed. The pulse is area-normalised and truncated at the ends, as described in the drive guide.",
        ],
        code: DEMO,
      },
      {
        h: "Reading the output",
        p: [
          "The script printed the following for the spectrum: f₀₁ = 18.941919 and α = −1.149223, in units of E_C, with a charge dispersion of the qubit frequency of 3.963 × 10⁻⁵ E_C. For the pulse it printed populations of 1.40610 × 10⁻² in |0⟩, 0.985298 in |1⟩ and 6.41 × 10⁻⁴ in |2⟩. These match the lab's spectrum table at E_J/E_C = 50 and its pulse table at 10 ns with no derivative term.",
          "To test a change, edit one number and rerun. Setting the ratio to 20 should give a frequency of about 11.555 and a dispersion of about 1.7 × 10⁻² E_C, as in the table. Shortening the pulse to 5 ns should raise the population left in |0⟩ and the leakage to |2⟩ substantially. Making the anharmonicity larger in magnitude should reduce both, which is the speed limit discussed in the drive guide.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add the derivative quadrature, with the coefficient proportional to the time derivative of the envelope divided by the anharmonicity, and compare the leakage at 5 ns and 10 ns with the plain pulse. Check the sign by trying both.",
          "Add a fourth level, with matrix element √3 to level 3, and see how much the answer changes for short pulses.",
          "Compute the dispersion of levels 0 and 1 separately and compare with the large-ratio formula in the dispersion guide.",
          "Replace the Gaussian with a cosine-squared envelope and compare the pulse error.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Forgetting that the rotating frame removes the qubit frequency and leaves the anharmonicity as a diagonal term for level 2.",
          "Mixing units: angular frequency in rad/ns against frequency in GHz differ by a factor of 2π.",
          "Using too few charge states. Fifteen on each side is more than enough here, but five on each side is not at a ratio of 1.",
          "Not normalising the pulse area, which gives a rotation angle different from π.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Energy levels tab", href: "/transmon-lab" },
      { label: "Lab: compare with the Drive and leakage tab", href: "/transmon-lab" },
      { label: "Guide: Driving a transmon and leakage", href: "/transmon-lab/driving-a-transmon-and-leakage" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why does the output match to six digits?", a: "Both integrators are accurate to better than that for this pulse, so the printed populations agree." },
      { q: "Is the script a model of a real chip?", a: "No. It reproduces the lab's model, which is a single transmon with a rotating-wave drive." },
      { q: "How do I get the charge dispersion?", a: "Diagonalise at n_g = 0 and n_g = 0.5, take the difference of the transition frequencies, and compare with the lab." },
      { q: "Can I use this for other levels?", a: "Yes. Change the number of levels kept in the drive model, and the matrix elements follow the square-root pattern." },
    ],
    related: ["the-cooper-pair-box-hamiltonian", "driving-a-transmon-and-leakage", "charge-dispersion-and-anharmonicity"],
  },
];

export function getGuide(slug: string): TransmonGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
