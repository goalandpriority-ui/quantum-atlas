export const ION_REVIEWED = "December 2026";

export type ISection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "modes" | "gate" | "robust" | "speed";
};

export type IonGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ISection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "J. I. Cirac and P. Zoller, “Quantum computations with cold trapped ions,” Physical Review Letters (1995)", note: "The proposal that started trapped-ion quantum computing. Also listed in this site's research section.", href: "/research/cirac-zoller-trapped-ions-1995" },
  { label: "A. Sørensen and K. Mølmer, “Quantum computation with ions in thermal motion,” Physical Review Letters (1999)", note: "The gate analysed in this lab. Also listed in this site's research section.", href: "/research/molmer-sorensen-hot-ions-1999" },
  { label: "D. Kielpinski, C. Monroe and D. J. Wineland, “Architecture for a large-scale ion-trap quantum computer,” Nature (2002)", note: "The moving-ions architecture. Also listed in this site's research section.", href: "/research/kielpinski-ion-trap-architecture-2002" },
  { label: "D. F. V. James, “Quantum dynamics of cold trapped ions with application to quantum computation,” Applied Physics B (1998)", note: "The standard treatment of ion-chain normal modes. Cited from memory." },
  { label: "D. Leibfried, R. Blatt, C. Monroe and D. Wineland, “Quantum dynamics of single trapped ions,” Reviews of Modern Physics (2003)", note: "A review of ion-trap physics and the Lamb-Dicke regime. Cited from memory." },
  { label: "H. Häffner, C. F. Roos and R. Blatt, “Quantum computing with trapped ions,” Physics Reports (2008)", note: "A review of the experimental state of the field at that date. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.optimize import fsolve
from scipy.integrate import solve_ivp

# 1. Equilibrium positions and axial normal modes (units: l and nu)
def chain(N):
    def force(u):
        return [u[i] - sum(np.sign(u[i] - u[k]) / (u[i] - u[k])**2 for k in range(N) if k != i) for i in range(N)]
    u = fsolve(force, (np.arange(N) - (N - 1) / 2) * 2.0 / N**0.559, xtol=1e-13)
    A = np.zeros((N, N))
    for i in range(N):
        for k in range(N):
            if k != i:
                A[i, k] = -2 / abs(u[i] - u[k])**3
                A[i, i] += 2 / abs(u[i] - u[k])**3
        A[i, i] += 1
    return np.sort(u), np.sqrt(np.linalg.eigvalsh(A))

for N in (2, 3):
    u, w = chain(N)
    print(N, "positions", np.round(u, 5), "modes", np.round(w, 5))

# 2. Two ions, centre-of-mass mode only: Moelmer-Soerensen gate with a Fock-space solver
T, eta, eps = 20.0, 0.1, 0.0
delta = 2 * np.pi * (1 / T + eps)            # detuning of the lasers from the mode, per trap period
g1 = 0.5 * eta * np.sqrt(0.5)                # coupling per ion for Omega = 1: eta * b / 2, b = 1/sqrt(2)
theta_unit = 2 * g1 * g1 * (T / (2 * np.pi / T) - 0)   # sin(delta T) = 0 at closure
s = np.sqrt(np.pi / (4 * theta_unit))        # laser scale that gives pair phase pi/4
print("Omega / nu =", s / (2 * np.pi))

nmax = 30
a = np.diag(np.sqrt(np.arange(1, nmax)), 1)
def evolve(F, d, T):
    def rhs(t, y):
        return -1j * F * (a @ y * np.exp(-1j * d * t) + a.T @ y * np.exp(1j * d * t))
    y0 = np.zeros(nmax, complex); y0[0] = 1
    return solve_ivp(rhs, [0, T], y0, rtol=1e-10, atol=1e-12).y[:, -1]

def fidelity(d):
    spins = [(1, 1), (1, -1), (-1, 1), (-1, -1)]
    psi = [evolve(s * g1 * (xi + xj), d, T) for xi, xj in spins]
    rho = np.array([[0.25 * np.vdot(psi[b], psi[a_]) for b in range(4)] for a_ in range(4)])
    tgt = np.array([0.5 * np.exp(1j * np.pi / 4 * xi * xj) for xi, xj in spins])
    return np.real(np.conj(tgt) @ rho @ tgt)

print("error, loop closed        ", 1 - fidelity(2 * np.pi / T))
print("error, detuning off 0.002 ", 1 - fidelity(2 * np.pi * (1 / T + 0.002)))`;

export const guides: IonGuide[] = [
  {
    slug: "what-a-trapped-ion-qubit-is",
    title: "What a trapped-ion qubit is",
    summary: "An individual charged atom held in an electric trap, with two internal states as the qubit, controlled and read out with lasers.",
    minutes: 9,
    sections: [
      {
        h: "An atom as the qubit",
        p: [
          "A trapped-ion qubit is a single atom that has lost one electron, which makes it charged, and is held in place in vacuum by electric fields. Two of its internal energy levels are chosen as the qubit states 0 and 1. Because every ion of one isotope is identical, there is no fabrication spread between qubits: the levels are fixed by atomic physics, not by how a device was made. That is the main attraction. The price is that the ions must be isolated in ultra-high vacuum, cooled with lasers, and controlled by laser beams or microwaves that have to be aimed, timed and stabilised.",
          "Species commonly used, as I recall, include ytterbium, calcium, barium and beryllium ions. The choice depends on which transitions are available to lasers that are practical to build. I name them as examples and do not claim a ranking.",
        ],
      },
      {
        h: "Holding the ion: the Paul trap",
        p: [
          "A static electric field cannot trap a charge in all three directions at once. A Paul trap solves this with an oscillating radio-frequency field that, on average, makes a restoring force toward the trap centre. The ion then moves in a nearly harmonic potential. Along the trap axis it oscillates at a frequency that is set by the electrode voltages, typically of order a megahertz, as I recall. This oscillation is the motion that carries entanglement between ions, and its frequency ν sets the unit of time in the lab: one trap period is 1/ν, which is one microsecond when ν/2π is 1 MHz.",
        ],
      },
      {
        h: "Two kinds of qubit level",
        list: [
          "Hyperfine qubit: two sublevels of the ground state, separated by a microwave frequency of several gigahertz in the species that use it, as I recall. These states are very long lived because the upper one cannot decay by emitting light. Gates use two laser beams (a Raman transition) or microwaves.",
          "Optical qubit: a ground state and a long-lived excited state, separated by an optical frequency. The excited state lives for about a second, as I recall, which is long compared with gate times but limits coherence more than a hyperfine qubit does. Gates use a single narrow laser.",
        ],
        callout: "The lab does not depend on which type is used. It models the motion-mediated two-qubit interaction, which works the same way in both.",
      },
      {
        h: "Preparing, controlling and reading the qubit",
        p: [
          "The procedure has the same four steps for most ion qubits. First the ion is cooled, first by Doppler cooling with a laser tuned slightly below a strong transition, and then, for gates that depend on motion, to near the motional ground state by sideband cooling. Then the qubit is set to a known state by optical pumping, a laser cycle that ends in one level and stays there. Gates are applied as timed laser or microwave pulses. Finally the state is read out by shining a laser on a transition that scatters many photons if the ion is in state 1 and none if it is in state 0, and counting the photons that a camera or detector sees. These are the standard steps, described here from the general literature and not from a particular machine.",
        ],
      },
      {
        h: "The Lamb-Dicke parameter: how light talks to motion",
        p: [
          "Light carries momentum, and when an ion absorbs it the ion recoils. The ratio of the ion's ground-state motional spread to the light's wavelength is the Lamb-Dicke parameter η. In formula form, η = k x₀ where k is the effective wavevector of the light and x₀ = √(ħ/2mν) is the width of the motional ground state. As this page's own arithmetic, for an ion of mass 171 atomic units, a 1 MHz trap and a Raman beam pair with effective wavevector √2 × 2π/355 nm, x₀ is 5.4 nm and η is 0.136. The lab's default of 0.1 is the same order of magnitude. The assumed numbers are mine and are examples, not a description of a specific apparatus.",
          "When η is small, light mostly changes the internal state, and motion is changed only weakly: this is the Lamb-Dicke regime. The two-qubit gate is built from that weak coupling, summed over many photons, and the lab's model is the first-order version of it.",
        ],
        formula: ["η = k x₀,   x₀ = √(ħ / 2 m ν)"],
      },
      {
        h: "What this lab does and does not model",
        list: [
          "It models the axial normal modes of an ion chain and a laser-driven entangling gate between two chosen ions.",
          "It does not model laser cooling, optical pumping, readout, single-qubit gates, the radio-frequency trap dynamics or the radial motion.",
          "It does not describe a specific company's machine. For those, see the hardware pages.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking the ion's identity makes errors vanish. Identical qubits have no fabrication spread, but control errors are still there.",
          "Confusing the trap frequency ν with the qubit frequency. They differ by thousands of times.",
          "Assuming the Lamb-Dicke condition holds at any temperature. It requires η√(2n̄+1) to be small.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ion chain tab", href: "/trapped-ion-lab" },
      { label: "Dictionary: trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
      { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    ],
    faq: [
      { q: "Why is the ion charged?", a: "Because electric fields can hold a charged particle. A neutral atom needs optical or magnetic traps, which the neutral-atom lab on this site covers." },
      { q: "What is the trap frequency?", a: "The frequency at which a single ion oscillates along the trap axis. It sets the time unit of the lab." },
      { q: "Why are all ions of one species the same?", a: "Their internal levels are determined by atomic physics, so qubits have the same frequency, apart from small shifts from fields at the ion's location." },
      { q: "Does the lab need an ion species?", a: "No. Only the mass enters, through the Lamb-Dicke parameter, which the lab takes as an input." },
      { q: "What is optical pumping?", a: "A laser cycle that moves population into one chosen level and leaves it there, used to initialise the qubit." },
    ],
    related: ["ion-crystals-and-normal-modes", "the-molmer-sorensen-gate", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "ion-crystals-and-normal-modes",
    title: "Ion crystals and normal modes",
    summary: "Where the ions sit and how a line of them vibrates, with the exact frequencies that appear in the lab.",
    minutes: 10,
    sections: [
      {
        h: "Balancing two forces",
        p: [
          "Put N ions in a trap that is much tighter in two directions than along the axis. They line up along the axis. Each ion feels the trap's restoring force, which pulls it toward the centre in proportion to its distance, and the Coulomb repulsion of every other ion. At equilibrium the two balance on every ion. In units of the length scale l = (e²/4πε₀mν²)^(1/3), the equilibrium condition for ion i is u_i = Σ_{k≠i} sign(u_i − u_k)/(u_i − u_k)². There is no closed-form solution for general N, so the lab solves it by Newton's method.",
          "For two ions the answer is exact: they sit at ±(1/2)^(2/3) = ±0.62996 in these units. For three, the outer ions are at ±1.07722 and the middle ion at zero. For ten, the outer ions are at ±2.87083 and the centre pair is only 0.5642 apart, much closer than the outer pairs: a trapped chain is not evenly spaced. The spacing shrinks toward the middle because the trap's pull compresses the chain there, and the table below lists the closest spacing for several N. These positions match those from SciPy's root finder for N of 2, 3, 5 and 10, to the five digits printed.",
        ],
      },
      {
        h: "Small motions: the mode matrix",
        p: [
          "Displacing the ions slightly from equilibrium gives a restoring force that is a linear function of the displacements. Writing the force matrix, its diagonal elements are 1 + 2 Σ_{k≠i} 1/|u_i − u_k|³ and its off-diagonal elements are −2/|u_i − u_j|³. The eigenvectors of this symmetric matrix are the normal modes: patterns in which all the ions oscillate at one common frequency. The square roots of the eigenvalues are the mode frequencies, in units of ν.",
        ],
        formula: [
          "A_ii = 1 + 2 Σ_{k≠i} |u_i − u_k|⁻³,   A_ij = −2 |u_i − u_j|⁻³",
          "ω_m = √(eigenvalue_m of A),   modes b_m = eigenvectors",
        ],
      },
      {
        h: "The two modes that never change",
        p: [
          "The lowest mode is always the centre-of-mass mode, in which all ions move together as a rigid line. The Coulomb force between ions is internal and does nothing to a rigid shift, so only the trap acts, and the mode frequency is exactly ν for every N. The second mode is the breathing mode, in which the ions move out in proportion to their distance from the centre, and its frequency is exactly √3 ν for every N. Both facts are visible in the table. Above these, the frequencies depend on N: for three ions the third mode is √(29/5) = 2.40832, which the lab reproduces and which I checked against the closed form. For ten ions the highest mode is at 6.57575.",
        ],
        table: "modes",
      },
      {
        h: "Why this matters for gates",
        p: [
          "Two ions are entangled through a normal mode that both of them take part in. A pair of ions in the middle of the chain is coupled to the centre-of-mass mode with strength proportional to 1/√N, because the mode vector has N equal components. As the chain grows, that coupling drops, so the laser power must grow to get the same entangling phase in the same time. Modes also crowd. The distance of the centre-of-mass mode to the breathing mode is 0.73 ν for any N, and the gap between higher modes is typically smaller than that: for ten ions neighbouring mode frequencies are between 0.55 and 0.73 ν apart. A laser tuned near one mode excites the others slightly, and the next guides measure the consequence.",
        ],
      },
      {
        h: "A worked example",
        p: [
          "For ytterbium-171 at ν/2π = 1 MHz, the length unit works out to l = 2.74 µm as this page's own arithmetic from the formula above with a mass of 171 atomic units. Two ions then sit 2 × 0.62996 × 2.74 = 3.45 µm apart. Ten ions have a centre spacing of 0.5642 × 2.74 = 1.55 µm. A laser beam focused to address one ion therefore has to be narrower than about 1.5 µm in a ten-ion chain at this trap frequency, and crosstalk to the neighbours becomes a concern. That is one reason that single-addressing gets harder with longer chains, a point I make as general reasoning and not as a measurement.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Assuming the ions are evenly spaced. They are not, in a harmonic trap.",
          "Forgetting that the lab covers axial modes only. Radial modes exist and matter, for example as a source of dephasing, as I recall.",
          "Treating the mode frequencies as fixed. They drift with trap voltage, and the gate guides show how a small drift becomes error.",
          "Using the lab's N = 1 case, which has no entangling partner.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ion chain, pick a mode", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab/the-molmer-sorensen-gate" },
      { label: "Research: Cirac and Zoller, 1995", href: "/research/cirac-zoller-trapped-ions-1995" },
    ],
    faq: [
      { q: "Why is the centre-of-mass frequency always the trap frequency?", a: "Because the ions move rigidly, the Coulomb forces between them cancel, and only the trap's pull remains." },
      { q: "Why is the breathing mode at square root of 3?", a: "A symmetric stretch of the chain doubles the trap's restoring force relative to the centre-of-mass motion by a factor that works out to 3 in the frequency squared, independent of N." },
      { q: "Does the chain bend?", a: "At high N or weak radial confinement a line becomes a zigzag. The lab assumes the line is stable." },
      { q: "What are radial modes?", a: "Motions perpendicular to the axis. They are not in the lab." },
      { q: "How many ions can a chain hold?", a: "It depends on the trap. The lab goes to ten, and published experiments, as I recall, have used chains of more." },
    ],
    related: ["what-a-trapped-ion-qubit-is", "the-molmer-sorensen-gate", "spectator-modes-and-gate-speed"],
  },
  {
    slug: "the-molmer-sorensen-gate",
    title: "The Mølmer-Sørensen gate",
    summary: "How two laser tones push the ions around closed loops in phase space and leave an entangling phase, with the formulas and the gate-time arithmetic.",
    minutes: 11,
    sections: [
      {
        h: "The idea in one paragraph",
        p: [
          "Two ions share a vibrational mode. A laser pair makes a force on that mode whose sign depends on the ions' internal states: if the ions are in a spin pattern that makes the force larger, the motion is pushed further. If the laser frequency is slightly off resonance from the mode, the push does not build up forever; it makes the motion circle around the origin of phase space and return. At the end of one circle the motion is back where it started, so it carries no information about the spins, but the circle has left a phase on the spin pattern that is proportional to the area it enclosed. Different patterns enclose different areas, so the spins have become entangled with each other, with the motion left out of it. That is the Mølmer-Sørensen gate, from the 1999 paper listed in the sources, and it is the entangling gate this lab simulates.",
        ],
      },
      {
        h: "The model",
        p: [
          "In the first-order Lamb-Dicke model, with the rotating-wave approximation, the interaction in a frame that removes the free motion is H(t) = Σ_m F_m (a_m e^{−iδ_m t} + a_m† e^{iδ_m t}), where F_m = Σ_j g_{mj} σˣ_j is a spin operator. The sum over j runs over the driven ions. The coupling g_{mj} = η_m b_{mj} Ω/2 depends on the Lamb-Dicke parameter of mode m, on how much ion j takes part in it, and on the laser Rabi frequency Ω. The detuning δ_m is the distance of the laser tone from mode m.",
          "This Hamiltonian can be solved exactly because the spin operators all commute. Take a spin pattern with F equal to a number f. The motion then sees a driven oscillator, whose evolution is a displacement by α(t) = −f (e^{iδt} − 1)/δ times a phase Φ(t) = f² (t/δ − sin(δt)/δ²). I verified these against numerical solution of the Schrödinger equation for the two-ion case in a truncated Fock space using SciPy, for vacuum and thermal motion, and the gate errors agree to the digits printed in the tables.",
        ],
        formula: [
          "α(t) = −f (e^{iδt} − 1) / δ",
          "Φ(t) = f² (t/δ − sin(δt)/δ²)",
          "closed loop at t = 2π/δ, where α = 0 and Φ = 2π f² / δ²",
        ],
      },
      {
        h: "From phase to gate",
        p: [
          "For two ions on a single mode with equal couplings g, the operator f is g(σˣ₁ + σˣ₂), which takes values 2g, 0, 0 and −2g on the four spin patterns. Squaring it gives f² = g²(2 + 2σˣ₁σˣ₂). The constant part is a global phase. The rest is a phase on the spin pair of 2Φ σˣ₁σˣ₂, and at closure 2Φ = 4π g²/δ². A π/4 rotation about the σˣσˣ axis makes the Bell-type state (|00⟩ − i|11⟩)/√2 from |00⟩. Setting 4π g²/δ² = π/4 gives g = δ/4, and the gate time is t = 2π/δ = π/(2g).",
          "The loop is a circle. For the patterns with f = ±2g, the circle's radius is 2g/δ, which is 1/2 when g = δ/4, and the enclosed area is π/4. The phase of π/2 between the patterns with spin sum ±2 and the patterns with sum 0 is twice the area. This is this page's own check, and it matches the formula.",
        ],
        formula: ["g = δ/4,    t = 2π/δ = π/(2g)"],
      },
      {
        h: "How long does it take?",
        p: [
          "For two ions and the centre-of-mass mode, b = 1/√2 for each, so g = ηΩ/(2√2) in the lab's convention. Putting this into g = δ/4 and t = 2π/δ gives a gate time in trap periods of T = 1/(√2 η x), where x = Ω/2πν is the Rabi frequency as a fraction of the trap frequency. For η = 0.1 and x = 0.354 this is 20 trap periods, which is what the lab's default calibration finds (Ω/ν = 0.346 with the other mode included). So the gate time is set by how large the Rabi frequency can be, and that is limited because the model ignores the transition that does not change the motion, which becomes important when Ω approaches ν. If Ω is capped at half the trap frequency, the shortest gate at η = 0.1 is about 14 periods, which is 14 µs at 1 MHz. This is a rough estimate from the model and not a statement about a device.",
        ],
        table: "gate",
      },
      {
        h: "Reading the table and the lab",
        p: [
          "The table lists two ions at η = 0.1 with the laser tuned near the centre-of-mass mode and both modes included. Errors of 1.2 × 10⁻³ at 20 periods, 4.7 × 10⁻³ at 10 and 2.5 × 10⁻² at 5 show how the gate gets worse as it is made faster. All of that error comes from the second mode, because with the centre-of-mass mode alone the error is zero to rounding at every time. The faster gates also need a Rabi frequency of 0.68 ν at 10 periods and 1.28 ν at 5, which the lab flags as outside the model.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading the gate as a cross-resonance or a Cirac-Zoller gate. The Cirac-Zoller gate in the 1995 proposal is different: it needs the ion motion to be cooled to the ground state, and the Mølmer-Sørensen gate does not, in the single-mode first-order model.",
          "Forgetting that the loop closes only if the gate time and detuning satisfy t = 2π/δ.",
          "Taking the area-and-phase picture as exact beyond the first Lamb-Dicke order.",
          "Treating Ω as free. It is limited by the carrier coupling and by laser power at the ion.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entangling gate tab, watch the loops close", href: "/trapped-ion-lab" },
      { label: "Research: Mølmer and Sørensen, 1999", href: "/research/molmer-sorensen-hot-ions-1999" },
      { label: "Guide: Phase-space loops and robustness", href: "/trapped-ion-lab/phase-space-loops-and-robustness" },
    ],
    faq: [
      { q: "Why does the motion not matter?", a: "At closure the loop returns the motion to its start whatever the spin pattern, so no information is left in it. In the single-mode first-order model this is exact for any phonon number." },
      { q: "Is the gate a CNOT?", a: "It makes a maximally entangling operation, exp(−iπ/4 σxσx), which equals a CNOT up to single-qubit rotations." },
      { q: "What is the rotating-wave approximation here?", a: "Dropping terms that oscillate at about twice the qubit frequency, valid when Ω is much smaller than the qubit frequency." },
      { q: "Why two laser tones?", a: "A red and a blue sideband tone together make a force that depends on a spin operator that commutes with itself, which is what allows exact closure." },
      { q: "What did Mølmer and Sørensen show?", a: "That this kind of gate works with ions in a thermal state, as I recall, so ground-state cooling is not required in the model they analysed." },
    ],
    related: ["ion-crystals-and-normal-modes", "phase-space-loops-and-robustness", "spectator-modes-and-gate-speed"],
  },
  {
    slug: "phase-space-loops-and-robustness",
    title: "Phase-space loops and robustness",
    summary: "Why the gate does not care how hot the motion is in the single-mode model, and what happens when the loop fails to close.",
    minutes: 10,
    sections: [
      {
        h: "The claim",
        p: [
          "The Mølmer-Sørensen gate is often described as insensitive to the motional state. In the lab's single-mode model this is exactly true. The motion's displacement depends only on the spin pattern and the time, not on the number of phonons, because a displacement operator acts the same on every Fock state up to a phase, and the phase that matters is the same for all of them. The lab confirms this: with the centre-of-mass mode alone, the gate error is zero to rounding for n̄ = 0, 1 and 5, as the table in this guide shows. I also checked the thermal result against a full Fock-space solution in SciPy, with mean phonon numbers of 1 and 3 and a detuning error of 0.002 ν. Using a large enough Fock space and enough thermal weights, the fidelities agree to about nine digits (0.97195500 and 0.94659012).",
        ],
      },
      {
        h: "When the loop does not close",
        p: [
          "The claim depends on the loop closing at the gate time. If the laser frequency is off from its intended value by ε, in units of ν, the detuning from the mode is δ + 2πε instead of δ. The motion is then not back at the origin at time T, and the leftover displacement carries information about the spins. This is an error. The leftover displacement is proportional to the force and to how far the loop is from closing, and its effect depends on the motion's width, so hotter motion makes it worse.",
          "The second table gives the error for the centre-of-mass mode with the laser power calibrated at zero error and then the frequency shifted. At n̄ = 0 an error of ε = 0.001 gives a gate error of 2.8 × 10⁻³, and ε = 0.002 gives 1.06 × 10⁻², which is about four times as much for twice the shift. So the error is quadratic in the detuning error, as expected for a leftover displacement. For a trap at 1 MHz, ε = 0.001 means a frequency error of 1 kHz. At n̄ = 5 the same 1 kHz error gives 2.1 × 10⁻², about 7.5 times the n̄ = 0 value, because the thermal motion widens the cloud that the leftover displacement spoils.",
        ],
        table: "robust",
      },
      {
        h: "Why a larger detuning helps and costs",
        p: [
          "The loop radius is 2g/δ and the gate time is 2π/δ. The leftover displacement caused by a fixed frequency error ε is about the loop radius times 2π ε times the gate time, which scales as g ε/δ². With g = δ/4 this goes as ε/δ. A larger δ, meaning a shorter gate, makes the gate more tolerant of a given frequency error. But a shorter gate needs a larger Rabi frequency, which hits the carrier limit, and it brings the spectator modes closer, as the next guide shows. This is the trade-off that sets gate speed in practice.",
        ],
      },
      {
        h: "Thermal motion with spectator modes",
        p: [
          "Real ions have more than one mode. In the lab the second mode of a two-ion crystal is a spectator that is never exactly closed. The error it causes depends on n̄: at T = 20 the two-ion error is 1.21 × 10⁻³ at n̄ = 0, 3.6 × 10⁻³ at 1 and 1.3 × 10⁻² at 5. This page's own observation is that these values follow (2n̄ + 1) times the n̄ = 0 value to within about 3 percent over n̄ from 0 to 10, as the Gaussian form of the thermal displacement factor suggests. So the claim of insensitivity to motion holds for the mode the laser is tuned to, and not for the other modes.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Higher orders in the Lamb-Dicke parameter. They make the gate depend on the phonon number even for one mode. The lab warns when η√(2n̄+1) exceeds 0.3.",
          "Heating during the gate, which changes n̄ in time and adds noise to the force.",
          "Drift of the mode frequency during the gate, which acts as a time-dependent ε.",
          "Fluctuations of the laser power, which change g and so the enclosed area.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Quoting the insensitivity to temperature without saying it holds at lowest order in η and for one mode.",
          "Assuming the error is linear in the frequency error. It is quadratic for small errors.",
          "Treating n̄ as a single number when different modes have different temperatures.",
          "Ignoring the calibration step: the power is fixed at the nominal frequency, and the error is then measured.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Errors and motion tab", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab/the-molmer-sorensen-gate" },
      { label: "Guide: Spectator modes and gate speed", href: "/trapped-ion-lab/spectator-modes-and-gate-speed" },
    ],
    faq: [
      { q: "Is the gate really independent of temperature?", a: "Only for one mode and at lowest order in the Lamb-Dicke parameter. The lab shows both limits." },
      { q: "What is n̄?", a: "The mean number of motional quanta in the mode. Zero means the motional ground state." },
      { q: "How accurate must the laser frequency be?", a: "In the lab's example, a 1 kHz error at a 1 MHz trap gives an error of about 3 × 10⁻³ for a 20-period gate. Real requirements depend on the design." },
      { q: "Does the loop have to be a circle?", a: "No. Shaped pulses make other closed paths. They are mentioned in the speed guide, and the lab does not simulate them." },
      { q: "Why is the error quadratic in the detuning error?", a: "Because the leftover displacement is linear in it, and the infidelity depends on the square of the displacement." },
    ],
    related: ["the-molmer-sorensen-gate", "spectator-modes-and-gate-speed", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "spectator-modes-and-gate-speed",
    title: "Spectator modes and gate speed",
    summary: "Why a longer chain makes a fast gate harder, with the lab's numbers for chains of 2 to 10 ions.",
    minutes: 10,
    sections: [
      {
        h: "Modes that you did not mean to use",
        p: [
          "The gate in the previous guides uses one mode: the laser tone is placed near the centre-of-mass frequency, at a distance δ above it. Every other mode is also driven, by the same tone, but from farther away. For a spectator mode m the detuning is δ_m = 2π(μ − ω_m), which is much larger than δ and has its own loop. That loop closes only if the gate time is a whole number of periods 2π/δ_m, which is generally not true. So when the gate ends, each spectator mode is left with a small displacement that depends on the spin pattern, which is an error. The lab computes the effect of all of them together, exactly within the model.",
          "The spectators matter more as the gate gets shorter. A shorter gate needs a larger δ, which brings the tone closer to the breathing mode at √3 ν. For two ions at T = 20 trap periods the tone is at 1.05 ν and the breathing mode at 1.732 ν, so the spectator detuning is about 14 δ. At T = 5 the tone is at 1.2 ν and the spectator detuning is only 2.7 δ, and each spectator loop is bigger relative to its size.",
        ],
      },
      {
        h: "Error against time: the numbers",
        table: "speed",
        p: [
          "The table lists the error for the two central ions of chains of 2, 4, 6, 8 and 10 ions, at four gate times, with the Rabi frequency the lab needed for each. For two ions the error falls from 2.5 × 10⁻² at 5 periods to 4.7 × 10⁻³ at 10, 1.2 × 10⁻³ at 20 and 2.1 × 10⁻⁴ at 40. That is roughly the inverse square of the gate time, with a steeper fall at the long end. For ten ions the error at 40 periods is 1.2 × 10⁻³, with a Rabi frequency of 0.57 ν, and at 20 periods it is 7.5 × 10⁻³ with a Rabi frequency of 1.2 ν, which is outside the model.",
          "So with this simple scheme, a ten-ion chain at T = 40 has about the same error as a two-ion chain at T = 20, so it needs a gate about twice as slow for equal error. If the Rabi frequency is also to stay near or below ν/2, the ten-ion chain needs a gate longer than 40 periods, against about 14 to 20 for two ions. This is the page's own reading of the table, for one laser scheme with one laser tone and constant amplitude. It is not a statement about what can be done with shaped pulses.",
        ],
      },
      {
        h: "Why the Rabi frequency grows with chain length",
        p: [
          "Two reasons. First, the centre-of-mass mode has equal amplitude 1/√N on every ion, so the coupling of a pair to it falls as 1/N for the product g_i g_j, and the gate phase, which is proportional to that product, falls with it. Second, the spectator modes carry phases of both signs, and for some pairs they partly cancel the centre-of-mass contribution. The lab's calibration compensates by raising Ω. For six ions at T = 40 the central pair needs 0.28 ν, and the second and fifth ions need 0.39 ν. The two outermost ions need 0.86 ν, and the first two ions of the chain, which are neighbours, need 1.9 ν, which is outside the model. These are lab results, and they depend on the laser scheme assumed.",
        ],
      },
      {
        h: "What is done in practice, from memory",
        p: [
          "Practical long-chain gates, as I recall, change the laser amplitude during the pulse, or use several tones, so that all modes close at the same time rather than only one. This is called pulse shaping or amplitude modulation, and it trades more complicated control for speed. I describe it from general knowledge and have not simulated it here. A second approach avoids long chains: keep chains short and move ions between zones, which is the subject of the connectivity guide.",
        ],
      },
      {
        h: "Using the lab",
        list: [
          "Open Chain size and speed, set η = 0.1, n̄ = 0, and read the error of each curve at T = 20 and T = 40.",
          "Raise n̄ to 5 and see which chain length is hurt most. The error scales as 2n̄ + 1 for the spectators.",
          "Lower η to 0.05 and see the Rabi frequency table jump: a smaller η needs more laser power to get the same phase.",
          "Compare with the Entangling gate tab, where you can check the same numbers for two ions.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Reading the table as a prediction for a device. The model has one tone, constant amplitude and first-order Lamb-Dicke.",
          "Ignoring the Rabi frequency column. A low error with Ω above ν is not a valid result.",
          "Taking the 1/T² scaling as a law. It is an observation from a few points.",
          "Forgetting that the laser sits near the centre-of-mass mode. Other choices give other numbers.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Chain size and speed tab", href: "/trapped-ion-lab" },
      { label: "Guide: Ion crystals and normal modes", href: "/trapped-ion-lab/ion-crystals-and-normal-modes" },
      { label: "Guide: Connectivity and moving ions", href: "/trapped-ion-lab/all-to-all-connectivity-and-moving-ions" },
    ],
    faq: [
      { q: "What is a spectator mode?", a: "A normal mode that the gate does not intend to use but which is driven anyway." },
      { q: "Why does a longer chain slow the gate?", a: "Each ion takes a smaller share of each mode, so more laser power is needed, and modes sit closer together so spectators matter more." },
      { q: "Does more laser power fix it?", a: "Only up to the limit where the carrier transition and off-resonant scattering take over. The lab flags this with the Rabi frequency column." },
      { q: "Is the 1/T² scaling exact?", a: "No. It is the rough trend of a few table values." },
      { q: "What does pulse shaping do?", a: "It closes several modes at the same time by varying the laser amplitude, as I recall. The lab does not simulate it." },
    ],
    related: ["phase-space-loops-and-robustness", "all-to-all-connectivity-and-moving-ions", "error-sources-in-trapped-ion-systems"],
  },
  {
    slug: "all-to-all-connectivity-and-moving-ions",
    title: "All-to-all connectivity and moving ions",
    summary: "Why any two ions in a chain can be entangled directly, what it costs, and how moving ions between zones tries to scale it.",
    minutes: 9,
    sections: [
      {
        h: "Connectivity from a shared mode",
        p: [
          "In a superconducting chip two qubits interact only if they are physically wired together. In an ion chain the interaction runs through a vibrational mode that every ion shares, so a gate can in principle be applied to any pair by pointing the lasers at those two ions. This is called all-to-all connectivity, and it matters in practice because a circuit that needs two-qubit gates between distant qubits does not have to insert swap gates to bring them together. Fewer gates means less accumulated error.",
          "The lab shows that the claim is true in the model but not free. For six ions at a gate time of 40 trap periods and η = 0.1, the central pair (ions 3 and 4) needs a Rabi frequency of 0.28 ν and has an error of 2.3 × 10⁻⁴. The pair 2 and 5 needs 0.39 ν and has an error of 5.2 × 10⁻⁴. The end pair, ions 1 and 6, needs 0.86 ν and has an error of 2.4 × 10⁻³. Neighbours at the very end, ions 1 and 2, need 1.9 ν, which is outside the model. So every pair can be coupled, but their costs differ by a lot. These are results of this page's model with a single constant-amplitude tone, and I do not claim that the pattern holds for other schemes.",
        ],
      },
      {
        h: "The cost of a long chain",
        p: [
          "The previous guide explained why: more modes, closer together. For many tens of ions in a single chain, as I recall, the modes become so crowded that gates slow down, and the temperature of many modes needs to be controlled. That is a scaling limit of a single long chain, not of the physics of ions. It does not mean that tens of ions cannot be used. It means the simple scheme in the lab does not scale far without shaped pulses or other changes.",
        ],
        table: "modes",
      },
      {
        h: "Moving ions: the QCCD idea",
        p: [
          "The 2002 paper by Kielpinski, Monroe and Wineland proposed a different route, as I recall: build a trap with many zones, keep only a few ions in each, and physically move ions between zones by changing the electrode voltages. Gates are done in a gate zone where two ions are brought together, and memory ions wait elsewhere. This is called the quantum charge-coupled device architecture, and this site's dictionary entry on it has the definition. Short chains keep gates fast and well controlled. The cost is transport time, extra heating from moving the ions, and the complexity of a chip with many electrodes and the control electronics for them.",
          "The two designs are not exclusive, and, as far as I know, current machines use some mix of both ideas. For which machine does what, I leave the hardware pages on this site and the manufacturers' own documents as the reference, since the details change from one generation to the next.",
        ],
      },
      {
        h: "Counting gates",
        p: [
          "As this page's arithmetic, a circuit of 20 qubits that needs a two-qubit gate between every pair has 190 pairs. On a line-connected chip, a gate between qubits 1 and 20 needs about 18 swaps to bring them next to each other, each swap being three two-qubit gates, so on the order of 54 extra gates for that pair alone. With all-to-all connectivity the cost is zero extra gates. The saving is largest for circuits that are not local, such as the arithmetic inside Shor's algorithm. The gate in a line-connected chip is faster, and the real comparison involves gate time as well as gate count, which is why the answer depends on the device and the circuit.",
        ],
      },
      {
        h: "Two ways to read a connectivity claim",
        list: [
          "Is it all-to-all within a zone, or across the whole machine, including after moving ions?",
          "What is the two-qubit error for the worst pair, not the best pair?",
          "How long does a gate take, including transport and recooling, where applicable?",
          "How many qubits can the connectivity extend to without slowing down?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming all pairs have the same error. The lab shows they do not.",
          "Counting only gate fidelity and not the time the circuit takes, which for ions is dominated by slow gates and by transport.",
          "Treating the architecture as one design. Chains and zones are combined in different ways.",
          "Confusing connectivity with qubit count. They scale differently.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Entangling gate, change the chain length", href: "/trapped-ion-lab" },
      { label: "Dictionary: QCCD architecture", href: "/dictionary/qccd-architecture" },
      { label: "Research: Kielpinski et al., 2002", href: "/research/kielpinski-ion-trap-architecture-2002" },
    ],
    faq: [
      { q: "Does all-to-all mean zero crosstalk?", a: "No. Laser beams aimed at one ion also touch its neighbours a little, and that is a separate error." },
      { q: "What is QCCD?", a: "A trap with many zones in which ions are shuttled around, in the way charge is moved across a camera sensor." },
      { q: "Is shuttling slow?", a: "It takes time that adds to the circuit duration and also heats the ions, so recooling is needed, as I recall." },
      { q: "Do all ion machines use shuttling?", a: "No. See the hardware pages and the manufacturers' documents for each machine." },
      { q: "Why does connectivity help?", a: "It removes swap gates, each of which would add three two-qubit gates and their error." },
    ],
    related: ["spectator-modes-and-gate-speed", "error-sources-in-trapped-ion-systems", "reproduce-the-trapped-ion-lab-in-python"],
  },
  {
    slug: "error-sources-in-trapped-ion-systems",
    title: "Error sources in trapped-ion systems",
    summary: "A map of what limits real ion gates beyond the lab's model, with careful hedging and the lab's own error budget terms.",
    minutes: 9,
    sections: [
      {
        h: "What the lab includes and what it does not",
        p: [
          "The lab includes three sources of error: a laser frequency that is off by ε, spectator modes that are not closed, and thermal motion in those modes. All three are errors of the gate's design and its control, in a model with no noise in time. The lab does not include the sources that make real gates worse, and this guide names them. I list them from the general literature as a map and not as a ranking, and I give no numbers for any particular machine. Which of them dominates varies with the apparatus, the species and the year, and the hardware pages on this site and the manufacturers' documents are the place for current values.",
        ],
      },
      {
        h: "Motional heating",
        p: [
          "The ions' motion slowly picks up energy from noisy electric fields at the electrode surfaces. This heats the motional modes by a rate that depends strongly on the distance to the electrodes and on surface cleanliness, as I recall. Heating hurts a Mølmer-Sørensen gate in two ways. It raises n̄ before the gate, which in the lab increases the spectator-mode error in proportion to 2n̄ + 1. It also adds random pushes during the gate, which the lab does not model. The remedy is recooling between gates, which takes time, and traps designed with cleaner surfaces or larger ion-electrode distances.",
        ],
      },
      {
        h: "Laser and microwave control",
        list: [
          "Intensity noise: the coupling g is proportional to the laser power at the ion, and the enclosed area, which sets the phase, scales as g². Power fluctuations therefore become phase errors.",
          "Frequency and phase noise: the lab's frequency error ε is a static version of this. Real noise varies during the gate and also dephases the qubit.",
          "Pointing and crosstalk: a beam aimed at one ion also reaches its neighbours. The lab's example in the crystal guide puts the centre spacing of a ten-ion chain near 1.5 µm at 1 MHz, which makes this hard.",
          "Spontaneous scattering: the laser has a small chance of scattering a photon from the ion, which resets or scrambles the qubit. This sets a floor for Raman gates that is lower for larger laser detunings and larger laser power, as I recall.",
        ],
      },
      {
        h: "Environment",
        p: [
          "Magnetic fields shift the qubit levels. Hyperfine qubit states that have a transition frequency independent of the field to first order are chosen for that reason, as I recall, but fluctuating fields still cause dephasing. Trap voltage noise shifts the motional frequency, so the laser detuning from the mode drifts. In the lab this appears as ε, with the numbers in the robustness table: a 1 kHz shift at a 1 MHz trap gives 2.8 × 10⁻³ for a 20-period gate, and the error is quadratic, so 3 kHz gives about 2.5 × 10⁻² by quadratic scaling, a rough estimate that I did not compute. Calibration is therefore repeated, and drift limits how long a calibration can be used.",
        ],
        table: "robust",
      },
      {
        h: "Beyond the model's approximations",
        list: [
          "Higher-order Lamb-Dicke terms. They are small when η√(2n̄+1) is small, and they make the gate depend on phonon number.",
          "Radial modes. The lab uses axial modes only, but the laser couples to radial motion too, and radial modes can heat and dephase.",
          "The carrier and off-resonant transitions. The lab's Rabi-frequency column shows where this becomes important.",
          "Readout and state preparation errors, which are separate from gate errors.",
        ],
        callout: "Gate times for ions are long compared with those of superconducting qubits, tens to hundreds of microseconds in published experiments, as I recall. Ion coherence times are also long, so the ratio is a separate question from either number alone.",
      },
      {
        h: "How to read an ion-gate claim",
        list: [
          "Which pair, and which chain length or zone?",
          "How many repetitions, and how is the error extracted: randomised benchmarking, or a Bell-state fidelity that includes readout error?",
          "Is the error for the gate alone, or does it include transport and recooling?",
          "What is the gate time? A very low error at a very long time can mean something different from a low error at a short one.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Equating a Bell-state fidelity with a gate fidelity. Bell-state numbers include preparation and readout.",
          "Believing that the temperature independence of the gate removes the need for cooling. It does not, once there are several modes, and heating still adds noise.",
          "Comparing gate errors without comparing gate times.",
          "Quoting one pair's error as the machine's.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Errors and motion tab", href: "/trapped-ion-lab" },
      { label: "Hardware: IonQ Forte", href: "/hardware/ionq-forte" },
      { label: "Hardware: Quantinuum H2", href: "/hardware/quantinuum-h2" },
    ],
    faq: [
      { q: "What heats the ions?", a: "Noisy electric fields near the electrodes, whose origin is not fully understood, as I recall." },
      { q: "Why are hyperfine qubits chosen?", a: "They are long lived, and some levels are insensitive to magnetic-field changes to first order." },
      { q: "Is spontaneous scattering a hard floor?", a: "It is a floor for a given scheme and laser setting, and it can be lowered by choosing the scheme and detuning, as I recall." },
      { q: "How does the lab's error compare with real devices?", a: "It is an error from the model's own approximations only. It is not a prediction for real devices." },
      { q: "Where are real numbers?", a: "On the hardware pages here and in the manufacturers' documents, with their dates." },
    ],
    related: ["phase-space-loops-and-robustness", "spectator-modes-and-gate-speed", "reproduce-the-trapped-ion-lab-in-python"],
  },
  {
    slug: "reproduce-the-trapped-ion-lab-in-python",
    title: "Reproduce the trapped-ion lab in Python",
    summary: "A short NumPy and SciPy script that finds ion positions and normal modes and checks the gate by solving the Schrödinger equation in a Fock space.",
    minutes: 9,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script has two parts. The first finds the equilibrium positions of N ions with SciPy's root finder and builds the matrix of small-oscillation forces, whose eigenvalues give the mode frequencies. It prints the results for two and three ions. The second part solves the gate as a differential equation. For each of the four spin patterns of two ions, it integrates the driven oscillator of the centre-of-mass mode in a Fock space of 30 levels with SciPy's adaptive solver, forms the reduced spin density matrix from the overlaps of the four final motional states, and computes the overlap with the ideal entangled state. It does this once with the laser tuned so that the loop closes and once with a 0.002 ν frequency error.",
          "It is an independent implementation. The lab does not integrate a differential equation at all: it uses the closed-form displacement and phase from the gate guide. Agreement between the two is the check on the closed form. I ran this script. The printed output is below, and the numbers also appear in the lab's tables.",
        ],
        code: DEMO,
      },
      {
        h: "Reading the output",
        p: [
          "The positions and modes for two ions are ±0.62996 and 1, 1.73205, and for three ions they are ±1.07722 and 0, with modes 1, 1.73205 and 2.40832. The last matches the closed form √(29/5). The laser scale that gives a pair phase of π/4 comes out as Ω/ν = 0.35355, which is the value 1/(√2 η T) for η = 0.1 and T = 20 that the gate guide derives. With the loop closed, the error is 1.2 × 10⁻¹¹, which is the solver's tolerance and so zero for practical purposes. With a frequency error of 0.002 ν, the error is 1.0642 × 10⁻², matching the 1.06 × 10⁻² in the lab's robustness table.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add a second mode: the stretch mode at √3 ν for two ions. Build a Fock space for both, and compare the error with the first row of the gate table (1.21 × 10⁻³ at T = 20, in the lab, where the laser power is calibrated with both modes).",
          "Make the motion thermal: loop over initial Fock states n with weights n̄ⁿ/(n̄+1)ⁿ⁺¹ and average the density matrices. Use a Fock space large enough for the thermal weights, and about 90 states of weight at n̄ = 3.",
          "Add the next order in the Lamb-Dicke parameter by writing the interaction as the full exponential of the position operator, and see how the result begins to depend on n̄ for a single mode.",
          "Try a laser tuned off the loop-closing condition and read how much of the error is the displacement, using the final motional states.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Mixing the gate-time unit. The script uses trap periods, and angular frequencies are in radians per trap period.",
          "Forgetting that the target state's sign depends on the sign of the pair phase. The wrong sign gives a fidelity near zero, as I saw when testing.",
          "Truncating the Fock space too early for thermal states. The displaced states need levels well above n̄.",
          "Forgetting the global phase. The overlap is computed with a state whose phase relations between spin patterns are what matter, so a constant phase cancels.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Entangling gate tab", href: "/trapped-ion-lab" },
      { label: "Guide: The Mølmer-Sørensen gate", href: "/trapped-ion-lab/the-molmer-sorensen-gate" },
      { label: "Guide: Phase-space loops and robustness", href: "/trapped-ion-lab/phase-space-loops-and-robustness" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why is the closed-loop error 1e-11 and not zero?", a: "The adaptive solver has a finite tolerance. The exact error is zero in this model." },
      { q: "Why 30 Fock levels?", a: "For vacuum motion with small displacement it is plenty. Thermal states need more." },
      { q: "Can I run this for more ions?", a: "Yes, by adding more modes and more ions' spin patterns. Cost grows with the Fock space of each mode." },
      { q: "Is the script a model of a real machine?", a: "No. It checks the lab's model against a numerical solution of the same model." },
    ],
    related: ["the-molmer-sorensen-gate", "ion-crystals-and-normal-modes", "phase-space-loops-and-robustness"],
  },
];

export function getGuide(slug: string): IonGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
