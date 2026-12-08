export const SPIN_REVIEWED = "December 2026";

export type SqSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "swap" | "cz" | "noise" | "coherence";
};

export type SpinGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: SqSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots,” Physical Review A (1998)", note: "The proposal to use electron spins in quantum dots as qubits, with exchange producing a square-root-of-swap gate. Also listed in this site's research section.", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
  { label: "X. Xue et al., “Quantum logic with spin qubits crossing the surface code threshold,” Nature (2022)", note: "A silicon spin-qubit processor with gate fidelities near the level needed for the surface code. Also listed in this site's research section.", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
  { label: "D. P. DiVincenzo, “The physical implementation of quantum computation,” Fortschritte der Physik (2000)", note: "The standard list of requirements for a physical quantum computer. Also listed in this site's research section.", href: "/research/divincenzo-physical-implementation-2000" },
  { label: "J. R. Petta et al., “Coherent manipulation of coupled electron spins in semiconductor quantum dots,” Science (2005)", note: "An early experiment on exchange between two electron spins in a double dot, in gallium arsenide. Cited from memory." },
  { label: "M. Russ et al., “High-fidelity quantum gates in Si/SiGe double quantum dots,” Physical Review B (2018)", note: "A theory paper on exchange gates with a field difference between the dots. I recall that it treats controlled-phase gates of this kind. Cited from memory, so check the authors and the exact statements." },
  { label: "M. Veldhorst et al., “A two-qubit logic gate in silicon,” Nature (2015)", note: "An early silicon two-qubit gate. Cited from memory." },
  { label: "F. A. Zwanenburg et al., “Silicon quantum electronics,” Reviews of Modern Physics (2013)", note: "A review of silicon spin qubits up to that date. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm

sx = np.array([[0, 1], [1, 0]], dtype=complex)
sy = np.array([[0, -1j], [1j, 0]])
sz = np.array([[1, 0], [0, -1]], dtype=complex)
I2 = np.eye(2)
S1 = [np.kron(s, I2) / 2 for s in (sx, sy, sz)]
S2 = [np.kron(I2, s) / 2 for s in (sx, sy, sz)]

def H(J, dE, dsum=0.0, ddiff=0.0):
    e1 = (dsum + dE + ddiff) / 2
    e2 = (dsum - dE - ddiff) / 2
    heis = sum(a @ b for a, b in zip(S1, S2)) - np.eye(4) / 4
    return J * heis + e1 * S1[2] + e2 * S2[2]

def U(J, dE, t, dsum=0.0, ddiff=0.0):
    return expm(-2j * np.pi * H(J, dE, dsum, ddiff) * t)

# Basis order: up-up, up-down, down-up, down-down. Energies in MHz, times in microseconds.

# 1. Exchange oscillation against the closed form
J, dE, t = 10.0, 30.0, 0.012
u = U(J, dE, t)
om = np.hypot(J, dE)
print("swap probability", round(abs(u[2, 1]) ** 2, 6),
      "closed form", round((J / om) ** 2 * np.sin(np.pi * om * t) ** 2, 6))

# 2. Square root of swap at dE = 0, J t = 1/4
u = U(10.0, 0.0, 0.025)
target = np.array([[1, 0, 0, 0], [0, .5 + .5j, .5 - .5j, 0], [0, .5 - .5j, .5 + .5j, 0], [0, 0, 0, 1]])
print("square root of swap, largest difference", float(np.abs(u - target).max()))

# 3. Controlled-Z with J t = 1/2 and dE = J sqrt(4 n^2 - 1)
def best_fidelity(u):
    best, arg = 0.0, (0.0, 0.0)
    for a in np.linspace(0, 2 * np.pi, 181):
        for b in np.linspace(0, 2 * np.pi, 181):
            T = np.diag([np.exp(1j * a), np.exp(1j * b), np.exp(-1j * b), -np.exp(-1j * a)])
            f = abs(np.trace(T.conj().T @ u)) ** 2 / 16
            if f > best:
                best, arg = f, (a, b)
    return best, arg

J, n = 5.0, 1
dE, t = J * np.sqrt(4 * n * n - 1), 1 / (2 * J)
u = U(J, dE, t)
d = np.diag(u)
print("dE", round(dE, 4), "pulse length (ns)", 1000 * t,
      "conditional phase (turns)", round((np.angle(d[0] * d[3] / (d[1] * d[2])) / (2 * np.pi)) % 1, 6))
f0, (a, b) = best_fidelity(u)
print("noiseless infidelity", 1 - f0)

# 4. Quasi-static nuclear noise, averaged over random draws
T = np.diag([np.exp(1j * a), np.exp(1j * b), np.exp(-1j * b), -np.exp(-1j * a)])
rng = np.random.default_rng(1)
sigma = 0.1
acc = []
for _ in range(4000):
    d1, d2 = rng.normal(0, sigma, 2)
    v = U(J, dE, t, d1 + d2, d1 - d2)
    acc.append(abs(np.trace(T.conj().T @ v)) ** 2 / 16)
print("infidelity at sigma = 0.1 MHz", 1 - np.mean(acc), "+-", np.std(acc) / np.sqrt(len(acc)))
print("T2* (microseconds)", 1 / (np.sqrt(2) * np.pi * sigma))
`;

const OUT = `swap probability 0.086335 closed form 0.086335
square root of swap, largest difference 1.1102230246251565e-16
dE 8.6603 pulse length (ns) 100.0 conditional phase (turns) 0.5
noiseless infidelity 0.0
infidelity at sigma = 0.1 MHz 0.001711373159720475 +- 2.7821111415183262e-05
T2* (microseconds) 2.2507907903927653`;

export const guides: SpinGuide[] = [
  {
    slug: "what-a-spin-qubit-is",
    title: "What a spin qubit is: an electron spin in a quantum dot",
    summary: "How one electron spin becomes a qubit, what the numbers J, ΔE and σ in the lab mean as magnetic fields, and why silicon is the favourite material.",
    minutes: 5,
    sections: [
      {
        h: "The qubit",
        p: [
          "An electron carries a spin of one half. In a magnetic field B its two spin states, called up and down, have different energies, and the gap between them is the Zeeman splitting. The state |↑⟩ is the lower one and |↓⟩ the upper one, and together they make a qubit. The splitting corresponds to a frequency f = g μB B / h, where μB is the Bohr magneton and g is the electron g-factor. For an electron in silicon g is close to 2, so the frequency is about 28 GHz for every tesla of field.",
          "A spin qubit is therefore a very small compass needle. Its two states are separated by a microwave frequency, and a microwave pulse at exactly that frequency rotates it between them. This is the same idea as in magnetic resonance imaging, applied to one electron instead of billions of protons.",
        ],
        formula: ["f = g μB B / h ≈ 28 GHz × B (in tesla), for g = 2"],
      },
      {
        h: "A quantum dot holds one electron",
        p: [
          "To use a single electron as a qubit you must trap it and keep it still. A quantum dot does this. Metal gate electrodes on top of a semiconductor chip produce a small electric well, a few tens of nanometres across, and a voltage on a neighbouring gate controls how many electrons sit in it. The dot is tuned to hold exactly one electron. Its charge is then fixed, and the only thing left to use is its spin.",
          "This matters because charge is a poor carrier of quantum information. Electric noise from the surroundings moves charges and destroys their state quickly. Spin couples only weakly to electric noise, so a spin tends to keep its state longer than a charge does. The Loss and DiVincenzo proposal of 1998, listed in this site's research section, is built on that idea.",
          "Two neighbouring dots form a double dot. Lowering the barrier between the dots lets the two electrons feel each other, and this produces the exchange coupling J that is the second main character of the lab. Raising the barrier switches it off.",
        ],
      },
      {
        h: "What the lab's numbers mean as magnetic fields",
        p: [
          "The lab quotes every energy in megahertz, because on a spin qubit an energy is a frequency. With g = 2, one millitesla of field difference corresponds to 28 MHz, so a frequency can be turned into a field by dividing by 28,000 MHz per tesla. This is this page's arithmetic.",
        ],
        list: [
          "The field difference between the two dots, ΔE. In the controlled-Z example of the lab, J = 5 MHz needs ΔE = 8.66 MHz, which is a field difference of 0.31 millitesla between neighbouring dots.",
          "The nuclear field spread σ. A value of 0.1 MHz, which the lab uses as its default, is a field of 3.6 microtesla, millions of times smaller than the applied field. It is small, and it still decides how long the qubit lasts, as the guide on dephasing shows.",
          "The exchange J. This is an energy set by the electrical barrier, not by a magnetic field, and it is switched with a gate voltage. Values of a few megahertz to tens of megahertz give gates of tens to hundreds of nanoseconds.",
        ],
      },
      {
        h: "Worked example: temperature and the Zeeman gap",
        p: [
          "At a field of 0.5 tesla the qubit frequency is 14 GHz. The temperature that corresponds to this gap is h f / kB = 0.67 K, using the standard constants. For the spin to sit in its lower state with high probability, the sample must be much colder than that. A dilution refrigerator at a few tens of millikelvin satisfies the condition easily. This is this page's arithmetic. Some groups have also reported working at higher temperatures, as I recall, and the Dilution Refrigerator entry in the dictionary explains the usual cooling.",
          "The same gap shows why the field cannot be chosen freely. A higher field gives a larger splitting and a higher frequency, which makes the control electronics more demanding. A lower field makes the spin harder to read and to keep in its lower state. Real devices pick a compromise.",
        ],
      },
      {
        h: "Why silicon",
        p: [
          "The surroundings of the electron decide how long its spin lives. In gallium arsenide, every nucleus of both elements has a spin, and the electron spin feels their changing field, which limits its dephasing time to the order of nanoseconds to tens of nanoseconds, as I recall. Silicon is better because the most common isotope, silicon-28, has no nuclear spin. Natural silicon contains about 4.7 percent of silicon-29, which does have one. Growing silicon from purified silicon-28 removes almost all of them. The research page on this site describing the 2022 Delft work notes that the device used isotopically purified silicon-28 for this reason.",
          "Silicon has a second advantage that has little to do with physics. Transistors are made from silicon in huge numbers, and a spin-qubit chip is a modified transistor chip. The site's page on silicon spin qubits describes the hope that quantum chips could be built in existing factories.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "The spin is not a tiny rotating ball. It has no classical picture, and the compass needle is only a way to think about the two energy levels.",
          "Spin qubits are not immune to noise. They are less sensitive to electric noise than charge qubits, and they are sensitive to magnetic noise from nuclei, as the lab shows.",
          "The lab models two spins in an ideal double dot. It does not model the dot itself, the valley structure of silicon, the readout, or the wiring.",
          "A qubit frequency of 14 GHz does not mean the gate takes 70 picoseconds. Gate times come from the control pulse and from J, and in the lab they are 25 to 500 nanoseconds.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: change J and ΔE on the Exchange oscillations tab", href: "/spin-qubit-lab" },
      { label: "Guide: Exchange and the swap gate", href: "/spin-qubit-lab/exchange-interaction-and-the-swap-gate" },
      { label: "Dictionary: spin qubit", href: "/dictionary/spin-qubit" },
    ],
    faq: [
      { q: "Is a spin qubit the same as a silicon qubit?", a: "Not exactly. A spin qubit stores information in the spin of an electron. Silicon is one material for it, and gallium arsenide is another. Silicon spin qubits are the most studied now." },
      { q: "Why do I need a magnetic field at all?", a: "Without a field the two spin states have the same energy, and there is no frequency to drive. The field creates the gap that makes the two states distinguishable." },
      { q: "How is a spin qubit rotated?", a: "By a microwave pulse at the qubit frequency, applied either as a magnetic field from an on-chip antenna or as an electric field in a device with a nearby micromagnet. The control guide describes both." },
      { q: "How many electrons does a dot hold?", a: "For a spin qubit, one. The voltages are set so that exactly one electron sits in each dot." },
      { q: "Does the lab simulate a real device?", a: "No. It simulates two ideal spins with an exchange and a field difference, and it adds simple noise. It quotes no device results." },
    ],
    related: ["exchange-interaction-and-the-swap-gate", "nuclear-spins-and-dephasing", "control-readout-and-scaling-of-spin-qubits"],
  },
  {
    slug: "exchange-interaction-and-the-swap-gate",
    title: "Exchange and the swap gate: from J to the square root of swap",
    summary: "How the exchange coupling between two spins works, the formula for the swap probability, the square root of swap, and what a field difference does to it.",
    minutes: 6,
    sections: [
      {
        h: "The Hamiltonian",
        p: [
          "When the barrier between two dots is lowered, the two electrons can hop between the dots virtually. The Pauli exclusion principle allows this hopping only for a particular spin pairing, and the result is a coupling between the spins called the exchange. Written for two spins of one half, it takes a simple form.",
          "The operator S1·S2 equals one half of the total spin squared minus three quarters. The three triplet states, with total spin 1, give S1·S2 = +1/4, and the singlet, with total spin 0, gives −3/4. The lab uses the form J(S1·S2 − 1/4), which puts the triplets at zero and the singlet at −J, in the same units as the rest of the lab: megahertz.",
        ],
        formula: ["H = J (S1·S2 − 1/4) + Ez1 S1z + Ez2 S2z", "triplet energy 0, singlet energy −J, for the exchange part"],
      },
      {
        h: "Only two states matter for the swap",
        p: [
          "The magnetic field leaves |↑↑⟩ and |↓↓⟩ alone apart from a phase, because exchange does not act on the triplet pair. The two opposite-spin states |↑↓⟩ and |↓↑⟩ are different. In that two-state space the exchange acts as a sideways coupling of strength J/2, and the field difference ΔE = Ez1 − Ez2 acts as an energy offset of ±ΔE/2. This is the same mathematics as any two-level system driven off resonance.",
          "The result is a rotation at the frequency Ω = √(J² + ΔE²). A spin pair that starts as |↑↓⟩ oscillates into |↓↑⟩ and back. The probability of finding it swapped after a pulse of length t is the standard off-resonant formula.",
        ],
        formula: ["Ω = √(J² + ΔE²)", "P(↑↓ → ↓↑) = (J/Ω)² sin²(π Ω t)"],
      },
      {
        h: "Worked example: no field difference",
        p: [
          "Set ΔE = 0 and J = 10 MHz. Then Ω = J, and the swap probability is sin²(π J t). It reaches 0.5 at t = 25 ns and 1 at t = 50 ns. At 50 ns the two spins have exchanged states completely, which is a swap gate. At 25 ns the state is halfway between |↑↓⟩ and |↓↑⟩, which is the square root of swap.",
          "The square root of swap is a two-qubit gate that can entangle the spins. Applied twice, it gives the swap. The Loss and DiVincenzo paper listed on this site notes that it, together with single-spin rotations, forms a universal gate set. A separate SciPy matrix exponential of the full four-by-four Hamiltonian reproduces the gate matrix, which has entries (1 ± i)/2 in the middle block, to about 10⁻¹⁶.",
        ],
      },
      {
        h: "Worked example: a field difference spoils the swap",
        p: [
          "Now keep J = 10 MHz and add ΔE = 30 MHz, a field difference of about one millitesla. Then Ω = 31.6 MHz, the period of the oscillation is 31.6 ns, and the largest swap probability is (J/Ω)² = 0.1. The spin pair never gets far from where it started, because the field difference holds each spin in place. With ΔE = 100 MHz the largest swap probability is 0.0099, close to 1 percent.",
          "This is why the exchange gate is natural when the two dots are alike, and why a device with a deliberate field difference, for example from a micromagnet that makes each dot's frequency distinct, needs a different gate. The next guide shows that gate. In a device where the dots have different fields, a swap needs J much larger than ΔE, or a pulse that moves the field difference away.",
        ],
        table: "swap",
      },
      {
        h: "How small a field difference can the square root of swap take?",
        p: [
          "A pulse that is calibrated for ΔE = 0 but is used with a small leftover ΔE has an error. The table shows the infidelity of the square-root-of-swap pulse at J = 10 MHz for several ΔE. At ΔE = 0.5 MHz the infidelity is 6.2 × 10⁻⁴, at 1 MHz it is 2.5 × 10⁻³, and at 2 MHz it is 1.0 × 10⁻². Those numbers follow (ΔE/J)²/4 closely for small ΔE, which is an observation from the table and not a derivation. For the pulse to reach an infidelity of 10⁻³, the field difference has to be below about 0.6 MHz at J = 10 MHz.",
          "The scaling is quadratic, the same as for most small calibration errors. Halving the field difference cuts the error by four.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Exchange is not magnetic. It comes from electrostatics and the exclusion principle, and it is controlled by a gate voltage, not by a magnetic field.",
          "J depends exponentially on the barrier gate voltage, so a small voltage error is a large J error. The lab treats a J error as a random relative spread, and it does not model the voltage.",
          "The lab uses perfectly square pulses. Real pulses have rise times, and a rise time that is not short compared with the pulse changes the result.",
          "A swap is not always a gate you want. In a quantum processor with several spins, an unwanted exchange on idle pairs is an error, and it is a main reason that J must be switched fully off.",
          "The two-state picture assumes two electrons in two dots. It leaves out the doubly occupied states, which matter when J is large compared with the dot energy spacing.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Exchange oscillations tab, set ΔE = 0 then 30", href: "/spin-qubit-lab" },
      { label: "Guide: The controlled-Z gate and the gradient", href: "/spin-qubit-lab/the-controlled-z-gate-and-the-gradient" },
      { label: "Dictionary: qubit connectivity", href: "/dictionary/qubit-connectivity" },
    ],
    faq: [
      { q: "Why is it called the square root of swap?", a: "Applying it twice gives the swap gate. The state after half the swap time is halfway between the starting arrangement and the swapped one." },
      { q: "Is the square root of swap enough for a quantum computer?", a: "With single-spin rotations it is universal, as the Loss and DiVincenzo proposal pointed out. Controlled-Z gates are often used instead because the pulses are simpler to calibrate when there is a field difference." },
      { q: "What does J = 10 MHz mean in energy?", a: "A frequency of 10 MHz corresponds to an energy of h × 10 MHz, about 41 nanoelectronvolts. This is this page's arithmetic from the Planck constant." },
      { q: "Why does the field difference reduce the swap?", a: "Because the two opposite-spin states then have different energies, and the exchange can only mix states that are close in energy. The mixing is weaker the bigger the difference is compared with J." },
      { q: "Does the swap work between spins that are far apart?", a: "Not directly. The coupling comes from overlap of the electron wave functions, so it exists between neighbouring dots only." },
    ],
    related: ["what-a-spin-qubit-is", "the-controlled-z-gate-and-the-gradient", "noise-and-gate-error-in-spin-qubits"],
  },
  {
    slug: "the-controlled-z-gate-and-the-gradient",
    title: "The controlled-Z gate and the gradient: J t = 1/2 and ΔE = J√(4n² − 1)",
    summary: "Why exchange with a field difference gives a controlled-Z gate, the exact conditional phase, the calibration condition for a square pulse, and how calibration errors cost fidelity.",
    minutes: 7,
    sections: [
      {
        h: "What a controlled-Z gate asks for",
        p: [
          "A controlled-Z gate multiplies one of the four two-spin basis states by −1, a phase of one half turn, and leaves the other three alone. In a device the exchange pulse produces this phase together with some extra phases on individual spins. Those extra phases are rotations of single spins about z. Single-spin z rotations are cheap in a spin processor, because they can be applied in software by redefining the reference of each qubit's phase. A gate that is a controlled-Z up to such rotations is therefore a full controlled-Z gate for practical purposes. The lab scores gates in that way.",
          "A deliberate field difference between the dots is common in silicon devices, since it gives each qubit its own frequency and lets them be addressed one by one. When ΔE is much larger than J, the swap is suppressed, as the previous guide showed, and what is left is mostly a phase that depends on the spin pair. That is the controlled phase.",
        ],
      },
      {
        h: "The conditional phase is exactly 2π J t",
        p: [
          "In the space of opposite spins the evolution is a rotation. The diagonal entries of the evolution operator for |↑↓⟩ and |↓↑⟩ share a common phase factor e^{iπJt}, which comes from the −J/2 shift of the exchange. Each is multiplied by a complex number, and these two numbers are complex conjugates of each other, because ΔE enters with opposite signs. In the product of the two entries their phases cancel, and the common factor squared, e^{2πiJt}, is left. The states |↑↑⟩ and |↓↓⟩ are not shifted by the exchange, so the combined phase is 2π J t. The combined phase is the phase of |↑↑⟩ times that of |↓↓⟩, divided by the product of the phases of the two opposite-spin states. This holds for any ΔE and for a square pulse.",
          "The lab prints this number as the conditional phase. It is 0.5 turn exactly when J t = 1/2, for example 100 ns at J = 5 MHz. This is this page's derivation, and the lab's engine and an independent SciPy calculation both give 0.5 for the calibrated gates. What this number does not guarantee is that the gate has no swap error. For that, the second condition is needed.",
        ],
        formula: ["conditional phase = 2π J t (square pulse, any ΔE)", "target: J t = 1/2"],
      },
      {
        h: "The swap must close: ΔE = J√(4n² − 1)",
        p: [
          "At the end of the pulse, the two-state rotation must have returned to its starting point, or some of |↑↓⟩ has been left in |↓↑⟩. The rotation completes whole turns when Ω t is a whole number n. With t = 1/(2J) this means Ω = 2nJ. Since Ω² = J² + ΔE², the field difference must be ΔE = J√(4n² − 1).",
          "The smallest solution, n = 1, is ΔE = √3 J = 1.73 J. The next ones are √15 J = 3.87 J for n = 2, √35 J = 5.92 J for n = 3, and √63 J = 7.94 J for n = 4. This is a known kind of condition for a square pulse, and I recall that the paper by Russ and colleagues listed in the sources discusses controlled-phase gates of this kind, but the formula in this page is its own derivation, checked against a SciPy matrix exponential.",
        ],
        formula: ["Ω t = n and J t = 1/2 give Ω = 2 n J", "ΔE = J √(4 n² − 1): 1.73 J, 3.87 J, 5.92 J, 7.94 J, ..."],
      },
      {
        h: "Worked example: J = 5 MHz",
        p: [
          "Take J = 5 MHz. The pulse length is 1/(2 × 5 MHz) = 100 ns. For n = 1 the field difference is 8.66 MHz, for n = 2 it is 19.36 MHz and for n = 3 it is 29.58 MHz. In the lab each of these gives an infidelity of zero to machine precision, and a conditional phase of exactly 0.5 turn.",
          "What does the engine give when ΔE/J is not at one of those values? The table shows it. At ΔE/J = 1 the infidelity is 0.166. At 2 it is 0.013, at 3 it is 0.047 and at 5 it is 0.019. The error is not a simple falling curve. It oscillates, because the swap oscillation closes only at the calibrated ratios. At ΔE/J = 11 the oscillation is between turns (5.52 turns), and the infidelity is 0.0041. At 21 it is 0.0011. A large field difference makes the leftover swap small, with infidelity near 0.5/(ΔE/J)² at the points halfway between calibrated ones, but never zero in a square pulse unless the ratio is one of the calibrated values. That 0.5 coefficient is an observation from the table (0.47 at ΔE/J = 5, 0.49 at 11 and 0.50 at 21), not a derivation.",
        ],
        table: "cz",
      },
      {
        h: "Worked example: calibration errors",
        p: [
          "The second table in the page above lists errors when one parameter is off by 1, 2 or 5 percent. For n = 1 at J = 5 MHz, a J that is 1 percent too large costs 7.0 × 10⁻⁵, 2 percent costs 2.8 × 10⁻⁴ and 5 percent costs 1.8 × 10⁻³. A pulse that is 1 percent too long costs 1.9 × 10⁻⁴ and 5 percent costs 4.6 × 10⁻³. A field difference that is 1 percent off costs 6.9 × 10⁻⁵ for n = 1, 1.1 × 10⁻⁴ for n = 2 and 1.1 × 10⁻⁴ for n = 3.",
          "All of these are quadratic: doubling the error multiplies the infidelity by about four. To stay at 10⁻⁴ infidelity, the pulse length must be held within about 0.7 percent and J within about 1.2 percent, which follow from the quadratic scaling and are this page's arithmetic. In a real device J is controlled by a gate voltage through an exponential relation, so a percent-level control of J needs a very stable voltage.",
        ],
      },
      {
        h: "What the lab does not model",
        list: [
          "Smooth pulses. A square pulse is the simplest case. Shaped pulses with a slow turn-on can reach the same target, and as I understand it, when ΔE is very large a slow pulse follows the eigenstates and gives a controlled phase with a small swap error. The lab's numbers apply only to square pulses.",
          "The change of ΔE during the pulse. In a real device, changing the voltage on the barrier gate shifts the dots' fields slightly too.",
          "Crosstalk to other spins. The lab has two spins only.",
          "Single-spin gates. A controlled-Z gate is useful only together with them.",
        ],
        callout: "A larger gradient does not make the square-pulse gate better, but it does make the qubits easier to tell apart. The lab shows that the n = 1, 2 and 3 pulses are equally exact without noise, and with noise the larger n costs about 10 percent more error. The gradient is chosen for addressing, and the gate is calibrated to match it.",
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-Z gate tab, set n = 1, 2 and 3", href: "/spin-qubit-lab" },
      { label: "Lab: Noise tab, compare n = 1 with n = 3", href: "/spin-qubit-lab" },
      { label: "Guide: Noise and gate error in spin qubits", href: "/spin-qubit-lab/noise-and-gate-error-in-spin-qubits" },
    ],
    faq: [
      { q: "Why must the swap close?", a: "Because a leftover swap moves part of the state from |↑↓⟩ to |↓↑⟩. The calibration makes that rotation complete a whole number of turns, so nothing is left over." },
      { q: "Why is the conditional phase exact for any field difference?", a: "Because the diagonal entries for the two opposite-spin states have opposite phase contributions from the field difference, which cancel in the product. What remains is the phase from the exchange shift, 2π J t." },
      { q: "Is the lab's controlled-Z up to single-spin rotations realistic?", a: "Yes in the sense that z rotations are applied in software in many spin processors. The lab does not model how the rotations are tracked." },
      { q: "Can I use any n?", a: "Yes, as long as the field difference matches J√(4n² − 1). Larger n means a larger gradient for the same J, which affects addressing and crosstalk, and the lab does not model those." },
      { q: "What is the process infidelity?", a: "One minus the entanglement fidelity, |Tr(T†U)|²/16. For four-level systems the average-gate infidelity is 4/5 of this number." },
    ],
    related: ["exchange-interaction-and-the-swap-gate", "noise-and-gate-error-in-spin-qubits", "control-readout-and-scaling-of-spin-qubits"],
  },
  {
    slug: "nuclear-spins-and-dephasing",
    title: "Nuclear spins and dephasing: where T2* comes from",
    summary: "Why a spin qubit loses its phase in a fraction of a microsecond to tens of microseconds, the quasi-static noise model, and the conversion between a field spread σ and the time T2*.",
    minutes: 6,
    sections: [
      {
        h: "A field that is the same in one run and different in the next",
        p: [
          "The electron in a dot does not sit in a perfectly known magnetic field. Besides the applied field, it feels the field of the nuclei that overlap with its wave function. Each nucleus with a spin has a tiny magnetic moment, and their sum is a random field, called the Overhauser field. It changes slowly, because the nuclear spins interact weakly with each other and with their surroundings. Over the length of one gate the field is nearly constant, but from one run of the experiment to the next it takes a different value.",
          "The simplest model of this is quasi-static noise. In each run, the spin sees a constant frequency shift δ drawn from a Gaussian distribution with spread σ, in megahertz. The shift is constant inside the run, and it is independent between runs. The lab uses this model for both spins, with independent shifts. This is a model, and real noise is more complicated, as the guide on Ramsey and echo explains.",
        ],
      },
      {
        h: "From σ to T2*",
        p: [
          "A spin that starts on the equator of the Bloch sphere, in the state (|↑⟩ + |↓⟩)/√2, rotates around the z axis at a frequency δ. After a time t it has turned by the phase 2πδt. Averaged over the Gaussian spread, the signal that remains is the average of cos(2πδt), which for a Gaussian is exp(−(2πσt)²/2). Writing this as exp(−(t/T2*)²) defines the dephasing time T2* = 1/(√2 π σ).",
          "Two features are worth noting. The decay is Gaussian in time, not exponential, which comes directly from the static noise. And T2* is a property of an ensemble of runs, not of one run. Any single run is a perfect rotation by an unknown angle.",
        ],
        formula: ["signal(t) = exp(−(2π σ t)² / 2) = exp(−(t/T2*)²)", "T2* = 1 / (√2 π σ), σ in MHz, T2* in µs"],
      },
      {
        h: "Worked examples",
        p: [
          "A spread of σ = 0.1 MHz gives T2* = 2.25 µs. At t = 1 µs the signal is exp(−(1/2.25)²) = 0.82, which the lab's Ramsey table gives as 0.8209, and at 2 µs it is 0.454. At 5 µs it is 0.0072, so the qubit has lost nearly all of its phase.",
          "A spread of 0.02 MHz gives T2* = 11.3 µs, and 0.5 MHz gives 0.45 µs. As a field, 0.1 MHz is 3.6 microtesla, so a spread of a few microtesla in the field is enough to limit the qubit to a few microseconds.",
          "These are this page's arithmetic from the formula. A random-sampling check in Python with 200,000 Gaussian draws gave 0.457 for the signal at 2 µs, against 0.454 from the formula, which is within the sampling error.",
        ],
      },
      {
        h: "Where do the nuclear spins come from?",
        p: [
          "Natural silicon contains about 4.7 percent of the isotope silicon-29, which has a nuclear spin of one half. The other isotopes, mainly silicon-28, have none. A device made from natural silicon therefore has a nuclear field from the 29Si atoms near each dot. Growing the silicon from material enriched in silicon-28 reduces the number of 29Si atoms by orders of magnitude, and with them the noise. The Delft work described on this site's research page used purified silicon-28 in a silicon-germanium structure.",
          "In gallium arsenide, every atom has a nuclear spin, and the dephasing time is much shorter. I recall values of the order of 10 nanoseconds from the early experiments, such as that of Petta and colleagues, and silicon values of microseconds to tens of microseconds in purified material. These come from memory, so check them against the papers before using them. The lab does not take them as input.",
        ],
      },
      {
        h: "Other sources of dephasing",
        p: [
          "Nuclei are not the only noise. Electric noise from charges moving near the dot changes J, and in a device with a micromagnet it also changes the qubit frequency, because the electron sits in a field gradient and the motion of its position changes the field it feels. This is why devices with a micromagnet can have a shorter T2* than their nuclear environment alone would suggest, as I understand it. The lab includes the exchange part, as a relative spread in J, and it does not include the electric-noise part for single-spin frequencies.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Calling T2* the lifetime of the qubit. It is the time over which an unknown but constant phase error makes an average signal decay. A spin echo can recover most of the signal, as the guide on echo shows.",
          "Using the exponential decay exp(−t/T) for static noise. The Gaussian form follows from the model, and a fit to an exponential gives a different time.",
          "Mixing T2* with the time a gate takes. The error of a gate depends on the ratio of the two, as the next guide shows.",
          "Assuming σ is the same for both spins and all runs. The lab does so for simplicity. In a real device the two dots can differ.",
          "Treating the 4.7 percent as exact for every material. It is the natural abundance of the isotope, and enriched wafers are described by their own residual fractions.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey and echo tab, move σ and read T2*", href: "/spin-qubit-lab" },
      { label: "Guide: Ramsey, echo and the limits of the static model", href: "/spin-qubit-lab/ramsey-echo-and-the-limits-of-static-noise" },
      { label: "Dictionary: coherence time", href: "/dictionary/coherence-time" },
    ],
    faq: [
      { q: "What is the difference between T2* and T2?", a: "T2* is the decay time of a Ramsey signal, which includes the effect of slowly varying noise. T2 is usually the decay time of a spin echo, in which a constant error is cancelled. T2 is longer than T2* when the noise is slow." },
      { q: "Why is the decay Gaussian?", a: "Because the phase error in each run is proportional to time and has a Gaussian spread, and the average of the cosine of a Gaussian variable is a Gaussian function of time." },
      { q: "Does a larger magnetic field help?", a: "It does not change the nuclear field spread directly. It changes other things, such as how readily the nuclei flip, the readout, and the qubit frequency. The lab does not model these." },
      { q: "How much of a nuclear field is 0.1 MHz?", a: "For g = 2, 3.6 microtesla. That is the arithmetic of dividing by 28,000 MHz per tesla." },
      { q: "Can nuclear noise be removed?", a: "It can be reduced by purifying the silicon, by echo sequences, or by measuring the field and correcting for it. The lab shows the effect of the first two only through the choice of σ and the echo." },
    ],
    related: ["what-a-spin-qubit-is", "noise-and-gate-error-in-spin-qubits", "ramsey-echo-and-the-limits-of-static-noise"],
  },
  {
    slug: "noise-and-gate-error-in-spin-qubits",
    title: "Noise and gate error in spin qubits: why a faster gate is a better gate",
    summary: "How quasi-static nuclear noise and exchange noise turn into gate infidelity, the scaling with pulse length, and an error budget for a target fidelity.",
    minutes: 7,
    sections: [
      {
        h: "From a spread in frequency to a gate error",
        p: [
          "A gate is a pulse of fixed length. If the spin frequencies differ from their nominal values by a random constant amount, the pulse produces the wrong unitary, and the error depends on how far the frequencies move during the pulse. For frequency shifts δ1 and δ2 on the two spins, the phase errors are 2π δ t, so the error scale is σ t, the product of the spread and the pulse length. Because errors in the phase add as squares in the fidelity, the infidelity is proportional to (σ t)².",
          "The lab averages over the spread on a fixed grid of noise values, and its numbers are verified against random sampling in Python. For the controlled-Z gate at J = 5 MHz and σ = 0.1 MHz, the grid gives an infidelity of 1.72 × 10⁻³. A random-sampling check with 6,000 draws gave 1.70 × 10⁻³ with a sampling error of 0.02 × 10⁻³.",
        ],
      },
      {
        h: "The (σ t)² law",
        p: [
          "In the lab, doubling σ multiplies the infidelity by 4.00, 4.00 and 3.98 in the three doublings from 0.025 to 0.2 MHz. The coefficient in infidelity = c (σ t)² is 17.25 for n = 1, 19.1 for n = 2, 19.4 for n = 3 and 19.6 for n = 4 and 6. For the square root of swap with J = 10 MHz and a 25 ns pulse, c = 17.9. These coefficients are observations from the engine and are not derived here.",
          "Written with T2* instead of σ, using σ = 1/(√2 π T2*), the controlled-Z error is close to 0.87 (t/T2*)² for n = 1. A gate that takes one tenth of T2* has an error near 0.9 percent, and a gate that takes one thirtieth has an error near 0.1 percent. These ratios are this page's arithmetic from the coefficient.",
        ],
        formula: ["infidelity ≈ c (σ t)², c ≈ 17 to 20", "infidelity ≈ 0.87 (t / T2*)² for the n = 1 controlled-Z"],
      },
      {
        h: "Worked example: speed",
        p: [
          "Because the gate time is 1/(2J) for the controlled-Z, a larger J shortens the pulse and reduces the error. At σ = 0.1 MHz the engine gives an infidelity of 4.2 × 10⁻² at J = 1 MHz with a 500 ns pulse, 1.1 × 10⁻² at J = 2 MHz, 1.7 × 10⁻³ at 5 MHz, 4.3 × 10⁻⁴ at 10 MHz and 1.1 × 10⁻⁴ at 20 MHz with a 25 ns pulse. Doubling J cuts the error by four.",
          "The practical limit is not in this model. A large J needs a low barrier, which makes the gate more sensitive to charge noise, because J depends exponentially on the gate voltage. The lab includes this through a random relative error in J, and it does not link the size of J to the noise level.",
        ],
        table: "noise",
      },
      {
        h: "Worked example: an error budget",
        p: [
          "Suppose the target is a controlled-Z infidelity of 10⁻³ with a 100 ns pulse. From infidelity = 17.25 (σ t)², the spread must satisfy σ t ≤ 7.6 × 10⁻³, so σ ≤ 0.076 MHz, which corresponds to T2* = 2.96 µs. The engine confirms this: at σ = 0.0761 MHz it gives 9.99 × 10⁻⁴. For a target of 10⁻⁴, σ must be 0.024 MHz and T2* about 9.4 µs, and the engine gives 9.9 × 10⁻⁵ at that spread. These are this page's arithmetic, checked with the lab's engine.",
          "The same arithmetic applies to the other target. For a given gate time, every factor of ten in the infidelity needs a factor of 3.2 in σ. This is why purifying the silicon, which can reduce σ by large factors, was so important for the first high-fidelity two-qubit gates, as the Delft paper on this site's research page, which used purified silicon-28, illustrates.",
        ],
      },
      {
        h: "Exchange noise",
        p: [
          "The exchange J also fluctuates, because it responds exponentially to the barrier voltage and charge noise changes the barrier. The lab models this as a Gaussian relative spread σJ in J, constant during a gate. For the controlled-Z gate at n = 1, the engine gives an infidelity of 9.3 × 10⁻⁷ at σJ = 0.1 percent, 9.3 × 10⁻⁵ at 1 percent and 2.3 × 10⁻³ at 5 percent, which is close to 0.93 σJ² for small σJ. For the square root of swap it is about half of this, 0.46 σJ². These coefficients are observations from the engine.",
          "The two kinds of noise add. With σ = 0.1 MHz and σJ = 0 the controlled-Z infidelity is 1.72 × 10⁻³, with σJ = 1 percent alone it is 9.3 × 10⁻⁵, and with both the engine gives 1.8 × 10⁻³, the same as the sum. This is a result of the model and only holds when the errors are small.",
        ],
      },
      {
        h: "What the model leaves out",
        list: [
          "Fast noise. The model assumes the noise is constant during the pulse. A noise with fast components damages the gate in a different way, and the (σ t)² law does not apply to it.",
          "Relaxation and leakage. There is no energy decay and no coupling to states outside the four-level space.",
          "Frequency-dependent errors from the control electronics, such as pulse distortion.",
          "Errors from single-spin gates and measurement. A computation needs those too.",
          "Charge noise acting on ΔE. The lab treats ΔE as fixed apart from the nuclear shifts.",
        ],
        callout: "The (σ t)² law shows the benefit of speed and of a quiet material. It is a result for a particular model, and it is not a prediction for a device. Measured device fidelities are given by the papers, and this site's research page on the 2022 Delft work quotes about 99.65 percent for its two-qubit gate.",
      },
    ],
    tryIt: [
      { label: "Lab: Noise and gate error tab, change J and σ", href: "/spin-qubit-lab" },
      { label: "Lab: compare n = 1 with n = 3 at the same σ", href: "/spin-qubit-lab" },
      { label: "Research: Xue et al., 2022", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
    ],
    faq: [
      { q: "Does a larger gradient reduce the noise error?", a: "Not in this model. The error for n = 2 and 3 is about 10 percent higher than for n = 1 at the same J and σ. The gradient is chosen for addressing, and the lab does not model crosstalk." },
      { q: "Why does a faster gate not always win in practice?", a: "A faster gate needs a larger J, which comes with a lower barrier and more sensitivity to charge noise, and a shorter pulse needs electronics with a wider bandwidth. The lab does not model these." },
      { q: "Is the 17.25 coefficient exact?", a: "It is the value measured from the engine for n = 1. The ratio to 4π² is close to 7/16, but the lab does not rely on a closed form for it." },
      { q: "Why does the grid average give the same answer as random sampling?", a: "Because the noise is smooth, a fixed grid of weighted points gives the same average as many random samples, without the sampling error. The lab checks this against random draws." },
      { q: "What fidelity does a device need?", a: "That depends on the error-correcting code. The research page on this site quotes about 99 percent for the surface code in the Delft paper, and the error correction guides on this site discuss thresholds." },
    ],
    related: ["the-controlled-z-gate-and-the-gradient", "nuclear-spins-and-dephasing", "ramsey-echo-and-the-limits-of-static-noise"],
  },
  {
    slug: "ramsey-echo-and-the-limits-of-static-noise",
    title: "Ramsey, echo and the limits of the static-noise model",
    summary: "How a Ramsey experiment and a Hahn echo measure a spin's coherence, why the echo cancels a constant error, and what the lab's drift model can and cannot say.",
    minutes: 6,
    sections: [
      {
        h: "Two experiments",
        p: [
          "A Ramsey experiment puts the spin on the equator of the Bloch sphere, lets it evolve freely for a time t, and then measures how much of the phase is still known. It is the experiment that measures T2*. If the frequency has a constant but unknown error in each run, the signal decays as a Gaussian, which the previous guides covered.",
          "A Hahn echo adds one step. Halfway through, at t/2, a pulse flips the spin by half a turn. The phase that built up before the flip is then undone by the phase that builds up afterwards, as long as the frequency error was the same in the two halves. Any error that is constant during the run cancels exactly, and only the part of the error that changes during the run remains. For the static noise model of the earlier guides, the echo signal does not decay at all.",
        ],
      },
      {
        h: "A model with drift",
        p: [
          "Real fields do change during a run, so a model with only static noise is too optimistic for the echo. The lab adds the simplest change: a linear drift. The frequency error is δ(t) = δ0 + g t, where δ0 is Gaussian with spread σ, as before, and the drift rate g is Gaussian with spread σg in megahertz per microsecond.",
          "For the Ramsey experiment the phase is 2π(δ0 t + g t²/2), whose variance gives a signal exp(−(2π)²(σ²t² + σg² t⁴/4)/2). For the echo, the constant part cancels, and the leftover phase is 2π g (t/2)², so the signal is exp(−(2π σg (t/2)²)²/2). The time at which the echo signal drops to 1/e is t = √(4√2/(2π σg)). These formulas are this page's own derivation, and a random-sampling calculation with explicit integration of the field over the run gives 0.9604 for the echo signal at 3 µs and σg = 0.02, against 0.9608 from the formula.",
        ],
        formula: ["Ramsey: exp(−(2π)² (σ² t² + σg² t⁴ / 4) / 2)", "Echo: exp(−(2π σg (t/2)²)² / 2)", "echo 1/e time = √(4√2 / (2π σg))"],
      },
      {
        h: "Worked example",
        p: [
          "Take σ = 0.1 MHz, so T2* = 2.25 µs, and drift spreads of 0.002, 0.005, 0.01 and 0.02 MHz per microsecond. The echo signal falls to 1/e at 21.2, 13.4, 9.5 and 6.7 µs. With σg = 0.002 the echo lasts about 9.4 times as long as T2*. With σg = 0.02 it lasts about three times as long.",
          "The table lists the signals. At 5 µs, a Ramsey signal with no drift is 0.0072 and the echo with σg = 0.005 is 0.981. At 10 µs the echo with σg = 0.005 is 0.735, and with σg = 0.02 it is 0.007. The two Ramsey columns are close, because with these numbers the static part dominates the Ramsey decay for as long as there is any signal left. At 3 µs they give 0.169 and 0.168.",
        ],
        table: "coherence",
      },
      {
        h: "Reading the model honestly",
        p: [
          "A constant spread plus a linear drift is a toy model. It has two parameters and a closed form, which makes it easy to understand. Real noise has a spectrum, and the loss of coherence under an echo depends on that spectrum. I recall that the noise in many spin-qubit devices is dominated by low frequencies, with a spectrum that rises toward low frequency, and that the echo then recovers much of the signal. I also recall that echo times in silicon are reported to be much longer than T2*, in some purified-silicon devices hundreds of microseconds or more. These statements are from memory, and the lab does not predict any such number.",
          "The echo shows an idea that holds more generally. If noise is slow compared with the pulse sequence, a sequence of flips can cancel it. This is the basis of dynamical decoupling, in which many flips are applied in a row. As I recall, sequences with more pulses can extend the coherence further, for noise with a spectrum that falls at high frequency. The lab has no sequences beyond the single echo.",
        ],
      },
      {
        h: "Echo and two-qubit gates",
        p: [
          "A controlled-Z gate is not an echo, and it has no built-in refocusing. Its phase builds up for the whole pulse, so the nuclear noise enters as in the previous guide. A circuit can add echo pulses on idle qubits to protect them while another gate acts, and the cost is extra gates. The lab does not simulate multi-qubit circuits.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that an echo cancels all noise. It cancels only what is the same on both sides of the flip.",
          "Comparing a T2* from a Ramsey measurement with an echo time as if both were lifetimes of the same quantity. They answer different questions.",
          "Reading the lab's echo times as device numbers. The drift spread is a free parameter of a toy model.",
          "Forgetting that the flip pulse itself is imperfect. A real echo has the error of the flip, which the lab does not include.",
          "Using a Gaussian for the echo decay in general. The Gaussian form comes from the linear drift. Other noise gives other shapes.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Ramsey and echo tab, set drift to 0.002 and 0.02", href: "/spin-qubit-lab" },
      { label: "Guide: Nuclear spins and dephasing", href: "/spin-qubit-lab/nuclear-spins-and-dephasing" },
      { label: "Dictionary: decoherence", href: "/dictionary/decoherence" },
    ],
    faq: [
      { q: "Why does the echo flip halfway?", a: "So that the phase gained in the second half has the opposite sign from the phase gained in the first half. A constant error then cancels exactly." },
      { q: "Is the echo time the same as T2?", a: "In this model the echo time plays the role of T2. In real devices T2 depends on how the noise is distributed in frequency, and the number is read from an echo experiment." },
      { q: "What is dynamical decoupling?", a: "A sequence of many flips that cancels slow noise more completely than a single echo does. The lab does not simulate it." },
      { q: "Why is the Ramsey signal Gaussian but the echo signal also Gaussian?", a: "Both come from a phase error with a Gaussian spread. In the Ramsey case the error grows linearly with time for the static part, and in the echo case the leftover error from the drift grows as the square of the time." },
      { q: "What is the unit of σg?", a: "Megahertz per microsecond. It is the spread of the rate at which the spin's frequency drifts during the run." },
    ],
    related: ["nuclear-spins-and-dephasing", "noise-and-gate-error-in-spin-qubits", "reproduce-the-spin-qubit-lab-in-python"],
  },
  {
    slug: "control-readout-and-scaling-of-spin-qubits",
    title: "Control, readout and scaling: what the lab leaves out of a spin-qubit processor",
    summary: "How single spins are rotated and read out, why the field difference is also an addressing tool, and what limits the scale-up of a spin-qubit chip.",
    minutes: 6,
    sections: [
      {
        h: "A processor needs more than a two-qubit gate",
        p: [
          "The lab simulates one thing, a pair of spins with exchange. A quantum processor also needs a way to rotate each spin alone, a way to read it out, a way to put it in a known state at the start, and a way to do all of this for many qubits at once. DiVincenzo's list of requirements, which has an entry on this site's research section, makes the same point: the two-qubit gate is only one item of five. This guide describes the other items in outline, using what I recall from the literature, and the lab does not simulate any of it.",
        ],
      },
      {
        h: "Rotating a single spin",
        p: [
          "A single-spin rotation is a resonant microwave pulse at the qubit frequency. There are two common ways to apply it, and both are described in the literature as I recall it. In electron spin resonance, an on-chip antenna carries an oscillating current, which makes an oscillating magnetic field at the spin. In electric-dipole spin resonance, an oscillating voltage on a gate shakes the electron back and forth through a field gradient, and the spin sees an oscillating field in its own frame. The gradient comes from a micromagnet near the dots, and it is the same kind of field difference as the ΔE used in the lab's controlled-Z gate.",
          "That gives the field difference two jobs. It makes each qubit's frequency distinct, so a pulse at one frequency rotates only one spin, and it enables the controlled-Z gate of the earlier guide. The same difference that makes addressing easy makes a swap harder. In the lab's numbers, a J of 5 MHz calls for a ΔE of 8.7 MHz, so with n = 1 the frequencies of neighbouring qubits differ by less than twice the exchange. A pulse that is short in time has a wide frequency spread, of the order of 1/t, which is 10 MHz for a 100 ns pulse. A fast single-spin rotation can therefore also disturb a neighbour whose frequency is only a few megahertz away. This crosstalk problem is not modelled in the lab.",
        ],
      },
      {
        h: "Reading a spin out",
        p: [
          "Spin is hard to measure directly, so most schemes convert it to charge first. In one scheme, called Pauli spin blockade, two electrons in a double dot can move between the dots only when their spins are in a certain pairing, and a nearby charge sensor detects whether they moved. In another, an electron is allowed to leave its dot only if its spin has the higher energy, and the sensor detects the electron leaving. Both are described as I recall, and both turn the spin into a charge signal. The Loss and DiVincenzo paper on this site discusses this idea, spin-to-charge conversion, as the way to read out.",
          "Readout takes time, because the charge sensor signal is small and must be averaged, and the readout fidelity is a separate error that adds to the gate error. A two-qubit gate fidelity quoted in a paper usually comes from a protocol that separates the errors of state preparation and measurement from those of the gate, for example the gate set tomography used in the Delft work, as this site's research page describes.",
        ],
      },
      {
        h: "What the 2022 results showed",
        p: [
          "The research page on this site on the Delft paper by Xue and colleagues lists single-qubit gate fidelities of about 99.8 percent and a two-qubit gate fidelity of about 99.65 percent in an isotopically purified silicon device, near the level the surface code needs. It states that this was one of three papers published together in 2022. For the lab, the point is the order of magnitude: an infidelity of 3.5 × 10⁻³ for 99.65 percent is of the same order as the 1.7 × 10⁻³ that the lab gives at σ = 0.1 MHz and J = 5 MHz. The two numbers are not comparable in detail, because the lab includes only one error source, the device has others, and the fidelity measures differ.",
        ],
      },
      {
        h: "Scaling up",
        p: [
          "The site's page on silicon spin qubits describes the main hope, that a chip made with transistor processes could hold very many qubits, and the main difficulties: uniform devices, short control lines and local control electronics. A few of these can be put in numbers from the lab's own arithmetic.",
        ],
        list: [
          "Wiring. Each dot needs several gate lines, and the qubits sit at a very low temperature. The dilution refrigerator in the dictionary has limited space and cooling power, and the number of lines to the room-temperature electronics becomes a bottleneck. Putting control electronics on or near the chip is one idea, as I recall, and its heat load is a problem.",
          "Uniformity. The lab assumes that J and ΔE can be set to chosen values. In a real array each dot has its own offsets from disorder, and each device is tuned separately. Variation in the energy splitting between silicon's valleys is one such source, as I recall.",
          "Connectivity. Exchange works only between neighbouring dots, so a spin processor has nearest-neighbour connectivity unless there are links. The dictionary entry on qubit connectivity explains the cost of that.",
          "Calibration. Every gate has the sensitivity shown in the guide on the controlled-Z gate. In the lab's model a 1 percent error in J costs 7 × 10⁻⁵ of fidelity in each gate, and an array of a million spins has a very large number of such parameters to tune, so calibration is itself a large task.",
        ],
      },
      {
        h: "Limits of this guide",
        list: [
          "The descriptions of control and readout are qualitative and are written from memory of the literature. They are not simulated, and the details differ between devices.",
          "No claim is made about any company's roadmap. The Diraq and RIKEN hardware pages on this site describe specific systems.",
          "The comparison of the lab's number with a measured fidelity is for orientation only.",
          "The guide does not say that spin qubits are better or worse than other kinds. The comparison guide on this site sets the main approaches side by side.",
        ],
      },
    ],
    tryIt: [
      { label: "Hardware: Diraq Core 1", href: "/hardware/diraq-core1" },
      { label: "Future: silicon spin qubits", href: "/future/silicon-spin-qubits-future" },
      { label: "Guide: Comparison of qubit types", href: "/learn/superconducting-vs-trapped-ion-vs-photonic-vs-neutral-atom" },
    ],
    faq: [
      { q: "Do spin qubits need a micromagnet?", a: "Not always. A micromagnet gives a field gradient for electric driving and addressing. Other devices use microwave magnetic fields from an antenna and different ways to make the qubit frequencies distinct." },
      { q: "Why is readout done through charge?", a: "A single spin has a tiny magnetic moment that is hard to detect directly, while a single electron's charge can be sensed by a nearby transistor-like device." },
      { q: "Is 99.65 percent good enough?", a: "It is close to the level the surface code needs in the usual estimates, as the site's research page says. A useful computation needs far more than that, and the error correction guides discuss why." },
      { q: "Why are spin qubits small?", a: "A dot is tens of nanometres across, as I recall, much smaller than a superconducting circuit. Smaller qubits give a denser chip but make wiring and uniformity harder." },
      { q: "Does the lab show crosstalk?", a: "No. It has two spins and no neighbours." },
    ],
    related: ["what-a-spin-qubit-is", "the-controlled-z-gate-and-the-gradient", "reproduce-the-spin-qubit-lab-in-python"],
  },
  {
    slug: "reproduce-the-spin-qubit-lab-in-python",
    title: "Reproduce the spin-qubit lab in Python with SciPy",
    summary: "A short script that rebuilds the lab's exchange, controlled-Z and noise results from the full four-by-four Hamiltonian and a matrix exponential, with its output.",
    minutes: 7,
    sections: [
      {
        h: "Why check the lab against a different method",
        p: [
          "The lab uses closed formulas for the two-spin evolution. The two-state rotation in the space of opposite spins is solved by hand, the other two states only pick up phases, and the whole four-by-four matrix is assembled from them. This is fast, and it is also a place where a sign or a factor of two could hide. A matrix exponential of the full Hamiltonian is a different calculation of the same thing. If the two agree, the hand-derived formulas are right.",
          "The script below builds the Hamiltonian from Pauli matrices, exponentiates it with SciPy and compares the results with the closed forms of the earlier guides. It needs NumPy and SciPy. Everything is in megahertz and microseconds, so a phase is 2π times an energy times a time.",
        ],
      },
      {
        h: "The script",
        code: DEMO,
      },
      {
        h: "Output from one run",
        p: [
          "This is the output when the script was run for this guide. The random part uses a fixed seed, so a rerun gives the same number on the same library versions.",
        ],
        code: OUT,
      },
      {
        h: "What each part of the script does",
        p: [
          "The function H builds the Hamiltonian of the lab, J(S1·S2 − 1/4) plus a Zeeman term for each spin, from the Pauli matrices. The two Zeeman energies are written in terms of their sum and difference, because that is how the lab splits them. The sum only gives single-spin phases, and the difference is the ΔE of the lab. The nuclear shifts enter in the same way, one added to the sum and one to the difference.",
          "The function U exponentiates this Hamiltonian for a time t. The factor −2πi turns an energy in megahertz and a time in microseconds into a phase. Nothing else is needed: no rotating-wave approximation, no two-state reduction, and no assumption about which states matter. This is why it is a useful check of the lab's formulas, which do use the two-state reduction.",
          "The function best_fidelity looks for the single-spin z rotations that make the evolution as close as possible to a controlled-Z. It tries a grid of 181 by 181 angle pairs and keeps the best. The target is a diagonal matrix, so the search needs only the diagonal of the evolution, and the quantity it maximises is the entanglement fidelity |Tr(T†U)|²/16. The lab does the same search with a finer refinement step.",
          "In the noise block the rotations found for the noiseless gate are kept fixed, and each noisy evolution is compared with that fixed target. This matches how the lab scores noisy gates. A rotation that was re-tuned for each noisy run would hide part of the error, which no experiment can do, because the noise is not known in advance.",
        ],
      },
      {
        h: "How to read it",
        list: [
          "The first line compares the swap probability from the matrix exponential with the formula (J/Ω)² sin²(πΩt). They agree to six digits.",
          "The second line shows that the matrix exponential gives the square root of swap, with entries (1 ± i)/2, to rounding error.",
          "The third line gives the calibrated controlled-Z for J = 5 MHz and n = 1: ΔE = 8.6603 MHz, a pulse of 100 ns and a conditional phase of exactly 0.5 turn. The search over single-spin z rotations then finds an infidelity of zero.",
          "The fourth block averages over 4,000 random nuclear fields with σ = 0.1 MHz. The result, 1.71 × 10⁻³ with a sampling error of 0.03 × 10⁻³, agrees with the lab's grid value of 1.72 × 10⁻³.",
          "The last line converts σ to T2* with the formula 1/(√2 π σ).",
        ],
      },
      {
        h: "Things to try",
        list: [
          "Change n to 2 and 3 and confirm that ΔE = J√(4n² − 1) still gives a conditional phase of 0.5 and an infidelity of zero.",
          "Multiply ΔE by 1.01 and compare the infidelity with the table in the controlled-Z guide, which gives 6.9 × 10⁻⁵ for n = 1.",
          "Add a relative random error to J inside the loop, for example J * (1 + rng.normal(0, 0.01)), and check the value near 9 × 10⁻⁵ from the guide on noise.",
          "Replace the static shifts with a drift by splitting the pulse into many short steps, each with its own field, and compare the single-spin echo with the formula of the guide on echo.",
        ],
      },
      {
        h: "Limits and common mistakes",
        list: [
          "Using a different ordering of the basis. The script uses up-up, up-down, down-up, down-down. The tensor product of two matrices follows that order.",
          "Using hertz and seconds in one place and megahertz and microseconds in another. A mismatch gives an error of a factor of a million.",
          "Forgetting the 2π. The matrix exponential needs the angular frequency, so the energy in megahertz is multiplied by 2π.",
          "Forgetting that the best-fidelity search is done over the single-spin z rotations. Without it, a correct controlled-Z looks wrong.",
          "Expecting the random average to match the grid average to many digits. A sampling error of the size printed is normal.",
          "Treating the check as validation of the physics. It confirms that the lab's formulas solve the model correctly. It does not show that the model describes a device.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Controlled-Z gate tab", href: "/spin-qubit-lab" },
      { label: "Lab: compare with the Noise and gate error tab", href: "/spin-qubit-lab" },
      { label: "Guide: The controlled-Z gate and the gradient", href: "/spin-qubit-lab/the-controlled-z-gate-and-the-gradient" },
    ],
    faq: [
      { q: "Do I need SciPy?", a: "Yes, for the matrix exponential. The four-by-four exponential can also be written by hand, as the lab does, which is what the script checks." },
      { q: "How long does the script take?", a: "Under a second on an ordinary computer, as it was run for this guide. The z-rotation search is the slowest step." },
      { q: "Why does the infidelity print as 0.0?", a: "Because the calibrated gate is exact in the model, so the remainder is at rounding level, and the line prints the rounded value. The lab treats such values as zero." },
      { q: "Is the random result the same on every machine?", a: "It uses a fixed seed, so it is the same for the same NumPy version. A different version of the random generator can give slightly different draws." },
      { q: "Can I use this for a real device?", a: "Not directly. The script covers two ideal spins and static noise, and a device has more levels and more noise." },
    ],
    related: ["the-controlled-z-gate-and-the-gradient", "noise-and-gate-error-in-spin-qubits", "ramsey-echo-and-the-limits-of-static-noise"],
  },
];

export function getGuide(slug: string): SpinGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
