export const NEUTRAL_REVIEWED = "December 2026";

export type NSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  code?: string;
  table?: "blockade" | "gate" | "tradeoff" | "array";
};

export type NeutralGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: NSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "D. Jaksch et al., “Fast quantum gates for neutral atoms,” Physical Review Letters (2000)", note: "The proposal to use Rydberg blockade for gates. Also listed in this site's research section.", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
  { label: "M. Endres et al., “Atom-by-atom assembly of defect-free one-dimensional cold atom arrays,” Science (2016)", note: "Rearranging loaded atoms into a regular array. Also listed in this site's research section.", href: "/research/endres-atom-by-atom-assembly-2016" },
  { label: "S. Ebadi et al., “Quantum phases of matter on a 256-atom programmable quantum simulator,” Nature (2021)", note: "An analog Rydberg-array experiment. Also listed in this site's research section.", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
  { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral-atom quantum computer,” Nature (2023)", note: "Digital gates on an atom array. Also listed in this site's research section.", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
  { label: "D. Bluvstein et al., “Logical quantum processor based on reconfigurable atom arrays,” Nature (2024)", note: "Error-corrected logical operations on an atom array. Also listed in this site's research section.", href: "/research/bluvstein-logical-quantum-processor-2023" },
  { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms,” Reviews of Modern Physics (2010)", note: "The standard review of Rydberg-atom quantum information, including the blockade gate and its error budget. Cited from memory." },
];

const DEMO = `import numpy as np
from scipy.linalg import expm
from scipy.stats import binom

tp = 2 * np.pi
# Two atoms, three levels each: 0, 1, r. Only 1 <-> r is driven. V acts on |rr>.
s1 = np.zeros((3, 3)); s1[1, 2] = s1[2, 1] = 1.0
nr = np.diag([0.0, 0.0, 1.0]); I3 = np.eye(3)

def cz(omega_mhz, v_mhz, tau_us):
    Om, V, g = tp * omega_mhz, tp * v_mhz, 1.0 / tau_us
    def H(ctl, tgt):
        h = V * np.kron(nr, nr) - 0.5j * g * (np.kron(nr, I3) + np.kron(I3, nr))
        if ctl: h = h + 0.5 * Om * np.kron(s1, I3)
        if tgt: h = h + 0.5 * Om * np.kron(I3, s1)
        return h
    U = np.eye(9, dtype=complex)
    for t, c, d in [(np.pi / Om, 1, 0), (2 * np.pi / Om, 0, 1), (np.pi / Om, 1, 0)]:
        U = expm(-1j * t * H(c, d)) @ U
    comp = [0, 1, 3, 4]                       # |00>, |01>, |10>, |11> in the 9-level basis
    m = np.array([U[i, i] * s for i, s in zip(comp, [1, -1, -1, -1])])
    fid = (np.sum(abs(m) ** 2) + abs(m.sum()) ** 2) / 20
    return 1 - fid, m

err, m = cz(2.0, 50.0, 100.0)
print("error", err)
print("diagonal", np.round(m, 4))
print("decay-only formula 7 pi / (4 Omega tau):", 7 * np.pi / (4 * tp * 2.0 * 100.0))
print("tweezers for 95%% of 100 atoms: %d" % next(M for M in range(100, 400) if binom.sf(99, M, 0.5) >= 0.95))`;

export const guides: NeutralGuide[] = [
  {
    slug: "what-a-neutral-atom-qubit-is",
    title: "What a neutral-atom qubit is",
    summary: "An uncharged atom held by a focused laser beam, with two long-lived ground-state levels as the qubit, in an array that can be rearranged.",
    minutes: 9,
    sections: [
      {
        h: "An atom held by light",
        p: [
          "A neutral-atom qubit is a single uncharged atom, held in place by a tightly focused laser beam called an optical tweezer. A beam tuned to a frequency slightly below an atomic transition attracts atoms to the point of highest intensity, so a focused spot a micrometre or so wide acts as a small trap. Many spots made from one laser, by an acousto-optic deflector or a spatial light modulator, make an array of traps, and each trap can hold one atom. Because the atom is neutral, nothing in the array repels its neighbours at the distances used for storage, and atoms can be placed a few micrometres apart.",
          "The atoms used, as I recall, are alkali atoms such as rubidium and caesium and alkaline-earth atoms such as strontium and ytterbium. They are chosen for practical reasons: transitions at wavelengths where good lasers exist, and a ground-state structure that gives a long-lived qubit. I name them as examples, not as a ranking.",
        ],
      },
      {
        h: "The qubit levels",
        p: [
          "The qubit is usually two hyperfine sublevels of the ground state, separated by a microwave frequency of a few gigahertz or, for some species, a nuclear-spin state. The levels are long lived because they have no way to emit light and decay. A third level, a Rydberg state, is used only during entangling gates. In a Rydberg state the outer electron is far from the nucleus, the atom is huge compared with normal, and two such atoms interact strongly at distances of micrometres. That interaction is the source of two-qubit gates in this lab. The lab models the qubit as a ground state |1⟩ coupled by a laser to a Rydberg state, and a second ground state |0⟩ that the laser does not touch.",
        ],
      },
      {
        h: "The four steps of an experiment",
        list: [
          "Load: a cloud of cold atoms is made and some atoms fall into the tweezers. Loading is random, and, as I recall, about half of the traps end up with exactly one atom in the usual scheme.",
          "Image and rearrange: a camera sees which traps are filled. Moving tweezers then shift atoms into a regular, defect-free pattern. The arrays guide works through the arithmetic of why this is necessary.",
          "Compute: laser pulses act on the atoms. Single-qubit gates rotate the qubit, and entangling gates use the Rydberg state.",
          "Read out: the atoms are imaged again. A laser makes atoms in one qubit state scatter light and the camera records which traps are bright. In many implementations, as I recall, atoms in the other state are removed or are dark, so loss and state are partly mixed together in the readout.",
        ],
      },
      {
        h: "Why people build them: scale and geometry",
        p: [
          "Two features set neutral atoms apart. The first is that a tweezer array can be made large: arrays of hundreds of atoms have been reported in the research listed on this site, and the number is limited by laser power and by the loading statistics rather than by the wiring of a chip. The second is that the array can be reconfigured. Atoms can be moved between traps during a computation, so a qubit can be brought next to any other, and the geometry of the interaction is a choice made in software. The costs are slow cycles, because loading, imaging and rearrangement take milliseconds or longer, and atom loss, since an atom that is lost cannot be put back by a gate.",
        ],
      },
      {
        h: "What this lab does and does not model",
        list: [
          "It models the interaction of two driven atoms with a Rydberg shift, the three-pulse controlled-phase gate with decay, and arithmetic about blockade radius and array loading.",
          "It does not model laser cooling, single-qubit gates, readout, atom motion, laser noise or the optics that makes the array.",
          "It does not model any named company's machine. Use the hardware pages for those.",
        ],
        callout: "A statement such as hundreds of qubits describes the number of traps. It does not say how many are used in a given computation, or how well.",
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming that an atom in a tweezer is at rest. It moves in the trap, and the motion shifts the laser frequency it sees.",
          "Treating loading as reliable. It is random, which is why arrays are oversized.",
          "Confusing the number of traps with the number of working qubits.",
          "Comparing gate times without counting the long cycle needed for imaging and rearrangement.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Arrays and loading", href: "/neutral-atom-lab" },
      { label: "Dictionary: neutral-atom qubit", href: "/dictionary/neutral-atom-qubit" },
      { label: "Dictionary: optical tweezers", href: "/dictionary/optical-tweezers" },
    ],
    faq: [
      { q: "Why is a neutral atom held by light?", a: "A focused beam tuned below an atomic resonance attracts the atom to the beam's brightest point, so each focus acts as a small trap." },
      { q: "How many atoms can an array hold?", a: "The research pages list arrays of a few hundred, and the limit comes from laser power and loading statistics." },
      { q: "What is a Rydberg state?", a: "A state with the outer electron in a very high orbit, which makes the atom huge and strongly interacting." },
      { q: "Do neutral atoms have fixed connections?", a: "No. The array can be rearranged, so the connections are chosen in software." },
      { q: "What is the main limit?", a: "Several together: gate errors, atom loss, and the long cycle time. The error-source guide gives the map." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "arrays-loading-and-rearrangement", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "rydberg-atoms-and-the-blockade",
    title: "Rydberg atoms and the blockade",
    summary: "Why two nearby Rydberg atoms cannot both be excited, the √2 enhancement that signals it, and how big the blockade radius is.",
    minutes: 10,
    sections: [
      {
        h: "A giant atom with a strong interaction",
        p: [
          "In a Rydberg state, the outer electron has a large principal quantum number n. The size of the atom grows as n², and the interaction between two such atoms at a distance R is, for the van der Waals case, V = C₆/R⁶ with a coefficient C₆ that grows very steeply with n, as I recall roughly as n¹¹. Atoms a few micrometres apart in ground states do not notice each other. In Rydberg states they interact with energies of order tens of megahertz or more. This is a very large range of strengths, and it can be switched on by exciting the atoms and off by returning them to the ground state.",
        ],
      },
      {
        h: "The blockade",
        p: [
          "Take two atoms, both driven on resonance by one laser, from the ground state g to the Rydberg state r with Rabi frequency Ω. If the atoms did not interact, each would oscillate on its own, and the state with both excited would be reached after a time π/Ω. If the doubly excited state has an extra energy V, the laser is no longer resonant with the step from one excited atom to two, because it costs V extra. When V is much larger than Ω, that step is blocked. The pair can reach only the shared state W = (gr + rg)/√2, in which one of the two is excited, but it is not known which.",
          "This changes the oscillation frequency. The coupling from gg to W is √2 times the single-atom coupling, because the state W has two ways to be reached, and so the pair oscillates at √2 Ω rather than Ω. The lab's first tab shows this: for V/Ω of 10 or 30, the shared state first reaches 0.9935 and 0.9993 at t = 2.22/Ω, which is π/(√2 Ω). The doubly excited state reaches at most 0.0057 and 0.0006. For comparison, V = 0 gives a state in which both atoms are excited with probability 1 at some time. A √2 enhancement is the experimental signature of the blockade, and it is also the basis of the fast collective gate and of making states such as W.",
        ],
        formula: [
          "H = (Ω/2) Σᵢ (|g⟩⟨r|ᵢ + h.c.) + V |rr⟩⟨rr|",
          "gg ↔ W coupling = √2 Ω / 2,   oscillation at √2 Ω for V ≫ Ω",
        ],
        table: "blockade",
      },
      {
        h: "How big is the blockade radius?",
        p: [
          "The blockade is effective when V exceeds Ω, so the radius is where C₆/R⁶ = ħΩ, that is R_b = (C₆/ħΩ)^(1/6). The sixth root makes it insensitive to the inputs: a factor of 5 in Ω changes R_b by 5^(1/6) = 1.31. As this page's arithmetic with an example C₆/h of 500 GHz·µm⁶, Ω/2π = 2 MHz gives R_b = 7.94 µm and Ω/2π = 10 MHz gives 6.07 µm. I stress that the C₆ value is an illustration and is not the coefficient for a specific state, which depends on the species, the level and the geometry. The blockade-radius calculator on this site lets you try other inputs.",
          "At a distance of 5 µm, with the same example C₆, the interaction is 32 MHz. At 3 µm it is 686 MHz and at 8 µm it is 1.9 MHz. The sixth power makes the interaction fall off quickly, and the 8 µm value of 1.9 MHz is just below a 2 MHz Rabi frequency, which is why 7.94 µm is the blockade radius for that Rabi frequency.",
        ],
      },
      {
        h: "What blockade is good for",
        list: [
          "Entangling gates: the three-pulse gate in the next guide uses blockade directly.",
          "Collective states: the shared state W is an entangled state made in one pulse, with its fast collective rate.",
          "Many-body physics: with many atoms, blockade means that only a limited number of atoms inside a radius can be excited. The analog-simulation guide takes this up.",
        ],
      },
      {
        h: "Limits of the picture",
        p: [
          "The two-atom picture above assumes that V is the same for the whole doubly excited state and that the atoms see identical laser fields. Real interactions depend on the angle between the atoms and the Rydberg state, since the interaction between states of nonzero angular momentum has directional structure. A finite blockade leaves a small chance of double excitation, and the next guides quantify it. In the lab the doubly excited probability falls roughly as 0.5 to 0.6 times (Ω/V)².",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Believing that blockade means no interaction. It means that the interaction is large enough to shift the doubly excited state out of resonance.",
          "Quoting a blockade radius without the Rabi frequency used. It depends on it, weakly.",
          "Using the same C₆ for different Rydberg states.",
          "Forgetting that the blockaded pair has a faster rate by √2, which changes the pulse area needed.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Blockade tab, vary V over Ω", href: "/neutral-atom-lab" },
      { label: "Calculator: Rydberg blockade radius", href: "/calculators/rydberg-blockade-radius-calculator" },
      { label: "Dictionary: Rydberg state", href: "/dictionary/rydberg-state" },
    ],
    faq: [
      { q: "Why does the pair oscillate at √2 times the single-atom rate?", a: "Because the shared state is reached from the ground state with a coupling √2 times larger, from two equivalent ways to excite one atom." },
      { q: "What is the blockade radius?", a: "The distance at which the interaction equals the Rabi coupling, so that two atoms closer than that cannot both be excited." },
      { q: "Does C6 depend on the state?", a: "Yes, strongly, and it rises steeply with the principal quantum number, as I recall about as the eleventh power." },
      { q: "Is the blockade perfect?", a: "No. The doubly excited probability is small and falls as the square of Ω over V in the lab." },
      { q: "Do all atoms in an array interact?", a: "Only those inside the blockade radius, plus weaker long-range tails." },
    ],
    related: ["what-a-neutral-atom-qubit-is", "the-pi-2pi-pi-controlled-phase-gate", "analog-and-digital-neutral-atom-machines"],
  },
  {
    slug: "the-pi-2pi-pi-controlled-phase-gate",
    title: "The π, 2π, π controlled-phase gate",
    summary: "How three laser pulses give a controlled-Z gate, where every sign comes from, and what the lab's error numbers mean.",
    minutes: 10,
    sections: [
      {
        h: "The protocol",
        p: [
          "The gate, proposed in the 2000 paper by Jaksch and others, uses two atoms, a control and a target, each with a qubit state |0⟩ that the laser leaves alone and a state |1⟩ that the laser couples to a Rydberg state r. It has three steps. A π pulse on the control takes |1⟩ to r. A 2π pulse on the target takes |1⟩ through r and back to |1⟩. A final π pulse on the control brings it back to |1⟩. Each pulse acts only on the atom it is aimed at, so the atoms must be addressed individually.",
        ],
      },
      {
        h: "Where the signs come from",
        p: [
          "A π pulse on a two-level atom takes |1⟩ to −i|r⟩, and a second π pulse takes −i|r⟩ to −|1⟩. A 2π pulse takes |1⟩ to −|1⟩. These are the standard facts about a resonant pulse: a 2π rotation of a spin-1/2 gives a minus sign. Now go through the four inputs.",
        ],
        list: [
          "|00⟩: neither atom has anything to drive. The state is unchanged: +1.",
          "|01⟩: the control is in |0⟩ and idle, and the target gets a 2π pulse: −1.",
          "|10⟩: the control makes two π pulses, one on each side of the target pulse, which together are a 2π rotation: −1. The target is in |0⟩ and idle.",
          "|11⟩: the control goes to r. The target pulse is blocked if V is large, so the target does nothing, and the control returns with −1. Overall: −1.",
        ],
        formula: ["U = diag(1, −1, −1, −1) = CZ · (Z ⊗ Z),   CZ = diag(1, 1, 1, −1)"],
      },
      {
        h: "Is that a controlled-Z?",
        p: [
          "The ideal CZ gate is diag(1, 1, 1, −1). The Rydberg gate is diag(1, −1, −1, −1). They differ by the product of a Z operation on each qubit, which gives diag(1, −1, −1, 1), because diag(1,1,1,−1) times diag(1,−1,−1,1) equals diag(1,−1,−1,−1). Single-qubit Z rotations are cheap, so the gate is a CZ for the purposes of computation. The key point is that the entangling content comes from only one input, |11⟩, acquiring a different relative phase from what the single-qubit rule would give. In the blocked case, the target's 2π pulse is missing, and the missing sign makes the two-qubit phase.",
        ],
      },
      {
        h: "Reading the gate table",
        p: [
          "The table shows the lab's simulation for V/2π = 50 MHz and a Rydberg lifetime of 100 µs, both example values. At Ω/2π = 2 MHz the gate takes 1.0 µs, since the three pulses total 4π/Ω, and the error is 4.95 × 10⁻³. Of that, 4.4 × 10⁻³ is decay and 5.9 × 10⁻⁴ is imperfect blockade. At 0.5 MHz the gate takes 4 µs and the error is 1.7 × 10⁻², almost all decay. At 10 MHz it takes 0.2 µs, decay is down to 8.7 × 10⁻⁴ and blockade has grown to 1.5 × 10⁻², so the total is 1.6 × 10⁻². The next guide explains the trade-off. These values are a model result, with no laser noise or atomic motion.",
        ],
        table: "gate",
      },
      {
        h: "What the imperfection looks like",
        p: [
          "In the lab's per-input table, the effect of a finite blockade is a phase error on |11⟩ rather than a loss. At V/Ω of 25 the phase of |11⟩ is off by 3.6 degrees (0.0625 radians for the imaginary part divided by about 0.994 real part). The error comes from the target atom being not perfectly blocked: it is slightly shifted in energy by the control's interaction, and the target pulse gives a small light shift. The decay error appears instead as lost probability for the inputs that spend time in the Rydberg state, mostly |10⟩ and |11⟩, where the control sits in r during the 2π target pulse.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Thinking the gate needs the target to reach the Rydberg state. In the blocked case the target stays put.",
          "Forgetting that |10⟩ gets a sign from the control's two pulses.",
          "Calling the diag(1,−1,−1,−1) form a CZ without the Z rotations.",
          "Using this protocol without individual addressing. Some gates use global pulses instead, as I recall, and they are a different design.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-phase gate tab", href: "/neutral-atom-lab" },
      { label: "Research: Jaksch et al., 2000", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
      { label: "Guide: Blockade error and decay", href: "/neutral-atom-lab/blockade-error-and-the-decay-trade-off" },
    ],
    faq: [
      { q: "Why three pulses?", a: "The first and last move the control into and out of the Rydberg state, and the middle one is the target operation that the control either allows or blocks." },
      { q: "Where does the entangling phase come from?", a: "From the target's 2π pulse being blocked only when the control is in |1⟩." },
      { q: "Is this the only Rydberg gate?", a: "No. There are other protocols, some with global pulses or with shaped pulses, as I recall. The lab models this one." },
      { q: "What if V is infinite?", a: "Then there is no blockade error, and the error is only decay in this model, which the lab computes by setting V very large." },
      { q: "How do I get CZ from the lab's gate?", a: "Apply a Z rotation of π to each qubit afterwards, which maps diag(1,−1,−1,−1) to diag(1,1,1,−1)." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "blockade-error-and-the-decay-trade-off", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "blockade-error-and-the-decay-trade-off",
    title: "Blockade error and the decay trade-off",
    summary: "Two competing errors, derived and measured in the lab: decay of the Rydberg state, which favours fast gates, and imperfect blockade, which favours slow ones.",
    minutes: 11,
    sections: [
      {
        h: "Error one: the Rydberg state decays",
        p: [
          "A Rydberg atom does not stay excited for ever. It decays to other states, and its lifetime τ is, as I recall, tens to hundreds of microseconds for commonly used states at room temperature, depending on the level. A decay moves the atom out of the qubit space, which spoils the gate. The probability of a decay is the decay rate 1/τ times the time spent in the Rydberg state, so the error depends on how long the atoms are excited, summed over the four inputs.",
          "This page's derivation goes as follows. Time in the Rydberg state, for each input: for |00⟩ none. For |01⟩, the target's 2π pulse has the target excited half the time on average, giving π/Ω. For |10⟩ the control spends the two π pulses at half on average, which is π/Ω in total, plus the whole 2π/Ω of the target pulse in r, giving 3π/Ω in all. For |11⟩ the control does the same, 3π/Ω, and the blocked target adds almost nothing. The sum over the four inputs is 7π/Ω. The average gate fidelity of a diagonal operation with small losses is 1 − (average time in r)/τ, which gives an error of 7π/(4Ωτ).",
        ],
        formula: ["error from decay ≈ 7π / (4 Ω τ)   (Ω in rad per unit time)"],
      },
      {
        h: "Checking the formula against the simulation",
        p: [
          "For Ω/2π = 1 MHz, τ = 50 µs and perfect blockade, the formula gives 0.0175 and the lab's simulation gives 0.0173. For Ω/2π = 2 MHz, τ = 100 µs, the formula gives 4.375 × 10⁻³ and the simulation gives 4.36 × 10⁻³. The formula is within about one percent. This is the same form as quoted in the review by Saffman, Walker and Mølmer, as I recall, which is a useful cross-check but I cannot quote the paper's exact statement. The decay error falls as 1/Ω, so a faster gate helps.",
        ],
      },
      {
        h: "Error two: the blockade is not perfect",
        p: [
          "If V is finite, then when the control is in the Rydberg state, the target's 2π pulse is slightly off resonance by V rather than blocked. Two effects follow. A small amplitude reaches the doubly excited state, and the target acquires a light shift that changes the phase of |11⟩. The lab computes this exactly, with decay switched off. Its scaling is remarkably clean: the error times (V/Ω)² is 0.369, 0.370, 0.370, 0.370 and 0.370 at V/Ω of 5, 10, 20, 40 and 80. So, within this model, the error from imperfect blockade is about 0.37 (Ω/V)². That value is an observation from the lab's numbers, not a derived constant, and it applies to this three-pulse sequence.",
          "The consequence is that the blockade error grows as the square of Ω, while the decay error falls as 1/Ω. A faster gate has less decay and more blockade error.",
        ],
      },
      {
        h: "The best Rabi frequency for a given interaction",
        p: [
          "The sum of the two terms has a minimum. Setting the derivative of 7π/(4Ωτ) + 0.37 Ω²/V² to zero gives an optimum Ω that grows as V^(2/3) τ^(−1/3), and the minimum error scales as V^(−2/3) τ^(−2/3), up to constants. The lab's search for τ = 100 µs agrees with this form. For V/2π = 10 MHz the best Ω/2π is 1.0 MHz, with an error of 1.24 × 10⁻² and a gate time of 2 µs. For 50 MHz it is 2.95 MHz and 4.25 × 10⁻³. For 300 MHz it is 10 MHz and 1.29 × 10⁻³ with a 0.2 µs gate. The ratio V/Ω at the optimum rises from 10 to 30 across this range. So a stronger interaction both lowers the minimum error and speeds up the gate.",
        ],
        table: "tradeoff",
      },
      {
        h: "What this says about hardware",
        p: [
          "Within the model, getting an error near 10⁻³ needs both a strong interaction, of order hundreds of megahertz, which means atoms a few micrometres apart in a suitable Rydberg state, and a long Rydberg lifetime. Whether a given machine reaches that depends on its atoms, geometry and lasers, and the hardware pages and manufacturers' documents are the place to look. The page's model also excludes the larger practical errors: laser noise, atomic motion and the Doppler shift, as the error-source guide explains. Reported gate errors in the literature are therefore not directly comparable with the lab's lower bound.",
        ],
      },
      {
        h: "Common mistakes and limits",
        list: [
          "Using the 0.37 (Ω/V)² result for other pulse sequences. It was measured on this one.",
          "Taking the optimum as a design rule. Real design adds laser power limits and noise.",
          "Quoting a lifetime without the temperature and the level. Both matter for the decay rate.",
          "Ignoring decay into other Rydberg states, which can still blockade or can cause errors in neighbouring atoms. The lab treats decay as simple loss.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Speed and decay tab", href: "/neutral-atom-lab" },
      { label: "Guide: The π, 2π, π gate", href: "/neutral-atom-lab/the-pi-2pi-pi-controlled-phase-gate" },
      { label: "Hardware: QuEra Aquila", href: "/hardware/quera-aquila" },
    ],
    faq: [
      { q: "Why does a faster gate have less decay error?", a: "Because the atoms spend less time in the Rydberg state, and the decay probability is the rate times that time." },
      { q: "Why does it have more blockade error?", a: "A stronger laser makes the Rabi frequency closer to V, so the blockade is less effective." },
      { q: "Is the optimum sharp?", a: "No. In the gate table at V/2π = 50 MHz the error is 4.95 × 10⁻³ at 2 MHz and 5.44 × 10⁻³ at 5 MHz, against a minimum of 4.25 × 10⁻³ near 3 MHz." },
      { q: "Can shaped pulses do better?", a: "As I recall, optimised pulse shapes reduce both errors. The lab does not simulate them." },
      { q: "What is the 0.37?", a: "A fitted coefficient from the lab's numbers for this sequence, constant over the V/Ω range 5 to 80." },
    ],
    related: ["the-pi-2pi-pi-controlled-phase-gate", "error-sources-in-neutral-atom-systems", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "arrays-loading-and-rearrangement",
    title: "Arrays, loading and rearrangement",
    summary: "Why atom arrays are loaded at random and rearranged, with the binomial arithmetic for how many tweezers are needed and how loss compounds.",
    minutes: 9,
    sections: [
      {
        h: "Random loading",
        p: [
          "When a cloud of cold atoms is exposed to a tweezer array, each tweezer captures an atom or not, at random. In the common scheme, as I recall, two atoms in one tweezer are quickly lost by collisions induced by the light, so each tweezer ends up with zero or one atom, and the chance of one is near one half. The lab takes this probability as a slider with 0.5 as the default. The loaded pattern is therefore random, with about half of the traps filled, and no one pattern is wanted: the computer needs a specific set of qubits in a specific arrangement.",
        ],
      },
      {
        h: "Oversizing: the binomial arithmetic",
        p: [
          "If you need N atoms and have M tweezers, each loaded with probability p independently, the number loaded is binomial. The chance of at least N is a binomial tail. With p = 0.5 and exactly N tweezers, that chance is practically zero for large N: 8.9 × 10⁻¹⁶ for N = 50. With twice as many tweezers it is only about 0.54 for 50 atoms, 0.53 for 100 and 0.52 for 200, because the mean is exactly N and half the time you fall just short. To be 95 percent sure of enough atoms, the lab finds 117 tweezers for 50 atoms, 224 for 100 and 434 for 200. I checked these against SciPy's binomial survival function. The overhead is a factor of 2.3, 2.2 and 2.2.",
        ],
        table: "array",
      },
      {
        h: "Rearrangement",
        p: [
          "After loading, a camera image shows which traps are filled. A second set of movable tweezers then picks up atoms from the surplus traps and places them in the empty traps of the target pattern. The 2016 work of Endres and coauthors, listed in the sources, did this for a line of atoms, and later work extended it to two- and three-dimensional patterns, as I recall. The process takes time and is itself imperfect, because every move can lose an atom. For a target of N atoms, a loss probability per atom per move accumulates, and the all-survive probability is s^N where s is the per-atom survival.",
        ],
      },
      {
        h: "Loss compounds",
        p: [
          "The last three columns of the table show how fast. With a per-atom survival of 0.99 per image, 100 atoms all survive with probability 0.366. At 0.995 it is 0.606 and at 0.999 it is 0.905. For 200 atoms the same values are 0.134, 0.367 and 0.819. A 1 percent loss rate per image is small for one atom and decisive for hundreds, which is why, as I recall, work on atom arrays puts effort into very low loss and into refilling arrays during a computation. The lab's model assumes independent loss. Real losses can be correlated, for example when a power drop affects many traps at once.",
        ],
      },
      {
        h: "Geometry from the array",
        p: [
          "The array gives a geometry that other platforms cannot easily match. The lab's arithmetic example on a 5 µm square lattice with R_b of 7.94 µm gives eight neighbours inside the blockade radius: the four nearest at 5 µm and the four diagonal at 7.07 µm. At a spacing of 2 µm the same radius includes 44 neighbours. The lattice spacing can be chosen to set how many atoms interact, and atoms can be moved between operations, so a circuit does not need to be mapped onto a fixed wiring. That flexibility is the main advantage, and it comes with the time cost of moving.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming loading is deterministic. It is random, and arrays are oversized for that reason.",
          "Counting qubits as tweezers. Only the filled and rearranged ones are qubits.",
          "Quoting survival per atom without the number of atoms. The compounded value is what matters.",
          "Treating rearrangement as free. It takes time and loses atoms.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Arrays and loading tab", href: "/neutral-atom-lab" },
      { label: "Research: Endres et al., 2016", href: "/research/endres-atom-by-atom-assembly-2016" },
      { label: "Dictionary: optical tweezers", href: "/dictionary/optical-tweezers" },
    ],
    faq: [
      { q: "Why are only half the traps loaded?", a: "As I recall, light-assisted collisions remove pairs, leaving zero or one atom per trap, with a probability of one near one half." },
      { q: "How many extra tweezers are needed?", a: "At p = 0.5 and a 95 percent target, about 2.2 times the number of atoms, from the lab's calculation." },
      { q: "What does rearranging do?", a: "It moves atoms from surplus traps into empty traps of the desired pattern." },
      { q: "Why does loss matter so much?", a: "Survival compounds as a power of the atom number, so small per-atom losses become large for hundreds of atoms." },
      { q: "Can atoms be replaced during a computation?", a: "As I recall, that is an active area of work, and I cannot say which machines do so." },
    ],
    related: ["what-a-neutral-atom-qubit-is", "analog-and-digital-neutral-atom-machines", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "analog-and-digital-neutral-atom-machines",
    title: "Analog and digital neutral-atom machines",
    summary: "Two ways to use a Rydberg array: let the interaction run as a simulator, or apply discrete gates, with what the lab does and does not tell you about each.",
    minutes: 9,
    sections: [
      {
        h: "Analog: the array as a simulator",
        p: [
          "If you illuminate all the atoms with one laser and let the Hamiltonian evolve, you are running an analog quantum simulation. The Hamiltonian is H = (Ω/2) Σᵢ σˣᵢ − Δ Σᵢ nᵢ + Σ_{i<j} V_ij nᵢ nⱼ, where nᵢ is 1 if atom i is in the Rydberg state, Δ is the laser detuning, and V_ij = C₆/r_ij⁶. This is the Rydberg-Ising model, and its ground states, as I recall, include ordered patterns in which Rydberg atoms alternate with ground-state atoms, since blockade forbids two neighbouring excitations. The 2021 experiment of Ebadi and coauthors, listed in the sources, studied such phases on a 256-atom array. I cite it from memory and give no details.",
          "The blockade of the lab's first tab is the two-atom version of the same physics: the shared state W and the √2 enhancement are the smallest example of a constrained many-body state. The lab does not simulate the many-atom Hamiltonian.",
        ],
        formula: ["H = (Ω/2) Σᵢ σˣᵢ − Δ Σᵢ nᵢ + Σ_{i<j} (C₆ / r_ij⁶) nᵢ nⱼ"],
      },
      {
        h: "Digital: gates and circuits",
        p: [
          "In the digital mode, the atoms store qubits in ground states, single-qubit gates rotate them with individually addressed beams or microwaves, and two-qubit gates use blockade. The lab's controlled-phase gate is an example. Circuits are built from these gates. The 2023 papers on parallel entangling gates and on logical processors, listed in the sources, belong to this mode, as I recall: they use global laser pulses to entangle many pairs at once, and move atoms between zones for storage and gates. I give no performance numbers for them. Read the papers.",
        ],
      },
      {
        h: "How the two modes differ",
        list: [
          "What you program: an analog run chooses atom positions and sweeps of Ω and Δ. A digital run chooses a sequence of gates.",
          "What it can compute: analog runs are good at the physics of the model they implement. Digital runs can in principle run any circuit.",
          "What it needs: analog runs tolerate some errors because the observable may be robust. Digital circuits with many gates need low errors on every gate, or error correction.",
          "How to check it: analog runs are checked against classical methods at sizes where they are possible. Digital runs are checked by benchmarking gates and by testing small circuits.",
        ],
        callout: "A claim about a large atom array should say which mode it is. A 256-atom analog simulation and a 256-atom digital computer are different things.",
      },
      {
        h: "Geometry numbers from the lab",
        p: [
          "For the lab's example C₆, a 5 µm spacing and Ω/2π = 2 MHz, the blockade radius is 7.94 µm, so each atom blockades its 8 nearest neighbours, and the neighbour interaction is 32 MHz, which is 16 times Ω. Decreasing the spacing to 3 µm raises the neighbour interaction to 686 MHz. In an analog run the ratio of V to Ω and Δ sets which phase the system is in, and in a digital run the same ratio sets the blockade error through the 0.37 (Ω/V)² result. These are this page's arithmetic from an example coefficient.",
        ],
      },
      {
        h: "What a user should ask",
        list: [
          "Is the claimed number of qubits a number of traps, of loaded atoms, or of atoms used in the result?",
          "Was the experiment analog or digital, and what was verified?",
          "For gates, which gate, how many pairs in parallel, and what error on which benchmark?",
          "How many atoms were lost during the run?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Reading an analog simulation result as a general-purpose computation.",
          "Assuming the blockade picture is accurate for atoms at very different distances.",
          "Comparing an analog fidelity with a gate fidelity.",
          "Forgetting that the interaction depends on the Rydberg state and geometry, and not only on the distance.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Blockade and Arrays tabs", href: "/neutral-atom-lab" },
      { label: "Research: Ebadi et al., 2021", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
      { label: "Hardware: Pasqal Fresnel", href: "/hardware/pasqal-fresnel" },
    ],
    faq: [
      { q: "What is analog quantum simulation?", a: "Letting a controllable quantum system evolve under a Hamiltonian that mimics the one you want to study, without breaking it into gates." },
      { q: "What is the Rydberg-Ising model?", a: "A many-body model of two-level atoms with a strong shift for neighbouring excitations, which the lab's two-atom blockade is the smallest case of." },
      { q: "Can the same array do both?", a: "As I recall, some machines can be used in both ways. Check the hardware pages." },
      { q: "Does the lab simulate many atoms?", a: "No. It treats two atoms exactly and does arithmetic for arrays." },
      { q: "Why is the distinction important?", a: "Because errors, verification and usefulness differ between the two modes." },
    ],
    related: ["rydberg-atoms-and-the-blockade", "arrays-loading-and-rearrangement", "error-sources-in-neutral-atom-systems"],
  },
  {
    slug: "error-sources-in-neutral-atom-systems",
    title: "Error sources in neutral-atom systems",
    summary: "Beyond decay and imperfect blockade: Doppler shifts, laser noise, atom loss and the rest, with the lab's sensitivity numbers for detuning and amplitude errors.",
    minutes: 9,
    sections: [
      {
        h: "What the lab includes",
        p: [
          "The lab's gate model includes decay of the Rydberg state, imperfect blockade, a fractional error in the Rabi frequency and a static detuning error. Everything else that makes real gates worse is outside it. This guide names the other sources from the general literature, with no numbers for any particular machine, and gives the lab's sensitivity to the two errors it does include. Device numbers are on the hardware pages and in the manufacturers' documents.",
        ],
      },
      {
        h: "Motion and the Doppler shift",
        p: [
          "An atom in a tweezer is cold but not still. A moving atom sees the laser frequency shifted by k·v, and for the two-photon excitation to a Rydberg state the effective wavevector is large. As this page's arithmetic with assumed numbers, a rubidium-87 atom at 10 µK has a thermal speed of 0.031 m/s, and with an effective wavelength of 300 nm the Doppler shift is 0.10 MHz. The shift is different from shot to shot, so it acts as random detuning noise. In the lab, a 0.1 MHz detuning error at Ω/2π = 2 MHz raises the gate error from 4.95 × 10⁻³ to 4.5 × 10⁻², and 0.05 MHz raises it to 1.6 × 10⁻². At Ω/2π = 10 MHz and V/2π = 300 MHz, 0.1 MHz raises the error from 1.3 × 10⁻³ to 3.5 × 10⁻³. So fast gates are less sensitive to Doppler shifts, which is another reason for a large Rabi frequency, and cooling further reduces the shift. The atom's motion also changes the distance to its partner and so the interaction V.",
        ],
        table: "gate",
      },
      {
        h: "Laser errors",
        list: [
          "Intensity noise and inhomogeneity: the Rabi frequency is not exactly the same on every atom or every shot. In the lab, a 2 percent amplitude error raises the Ω/2π = 2 MHz gate error from 4.95 × 10⁻³ to 6.95 × 10⁻³, and a 5 percent error raises it to 1.73 × 10⁻².",
          "Phase and frequency noise: laser phase noise decorrelates the drive and also acts as detuning noise. It is typically a limit for the highest-fidelity gates, as I recall, and it is one of the reasons for building lasers with narrow linewidth.",
          "Intermediate-state scattering: when Rydberg states are excited in two steps through an intermediate level, scattering from that level is a source of loss. It is reduced by large detuning of the intermediate level, which requires more laser power.",
          "Power: reaching a large Rabi frequency for a short gate needs a lot of laser power at the atoms, which is limited.",
        ],
      },
      {
        h: "Environment and the atoms themselves",
        p: [
          "Blackbody radiation at room temperature drives transitions between nearby Rydberg levels and shortens the effective lifetime, as I recall. Stray electric fields shift Rydberg levels strongly, because Rydberg atoms are very polarisable, and fluctuating fields give dephasing. Magnetic-field noise shifts the qubit levels. Ground-state qubits are relatively insensitive, which is the reason they are used, but not immune. Atom loss, covered in the arrays guide, is a different kind of error: it is an erasure, in the sense that the position of the missing atom is known after an image, and, as I recall, that fact is useful for error correction.",
        ],
      },
      {
        h: "Crosstalk and addressing",
        p: [
          "Individually addressed gates need beams focused to a micrometre or less on atoms a few micrometres apart. Light leaking onto neighbours changes their phase. Global gates avoid addressing by acting on all atoms and relying on other means to choose which interact, and they bring their own limits. The lab's gate assumes perfect addressing.",
        ],
        callout: "The lab's gate error is a lower bound within its model. The largest real contributions, as far as I know from the literature, come from the effects in this guide that the lab leaves out, so do not read the lab's numbers as the performance of a machine.",
      },
      {
        h: "How to read a claim",
        list: [
          "Is the error for a single gate, a layer of parallel gates or a whole circuit?",
          "How was it measured, and does it include state preparation, readout and atom loss?",
          "What was the Rabi frequency and the interaction used?",
          "How many atoms and pairs were involved, and was the quoted value the best or the average?",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Assuming Rydberg lifetime is the only limit on gate error.",
          "Comparing errors from different gate protocols without comparing times.",
          "Ignoring the Doppler shift for slow gates.",
          "Treating loss as an ordinary error. It is detectable, which changes how it is corrected.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: Controlled-phase gate, add a detuning error", href: "/neutral-atom-lab" },
      { label: "Hardware: QuEra Aquila", href: "/hardware/quera-aquila" },
      { label: "Research: Evered et al., 2023", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
    ],
    faq: [
      { q: "Why do slow gates suffer from Doppler shifts?", a: "A fixed frequency shift acts for longer, so it accumulates more phase, and it is larger compared with a small Rabi frequency." },
      { q: "What is intermediate-state scattering?", a: "Loss from the middle level of a two-step excitation, which is reduced by detuning from that level." },
      { q: "Is atom loss a normal error?", a: "It can be detected by imaging, which makes it an erasure, and that matters for error correction." },
      { q: "How does temperature enter?", a: "Through the Doppler shift, the atom's position spread and blackbody effects on Rydberg lifetime." },
      { q: "Where are real numbers?", a: "On the hardware pages and in the manufacturers' documents, with their dates." },
    ],
    related: ["blockade-error-and-the-decay-trade-off", "arrays-loading-and-rearrangement", "reproduce-the-neutral-atom-lab-in-python"],
  },
  {
    slug: "reproduce-the-neutral-atom-lab-in-python",
    title: "Reproduce the neutral-atom lab in Python",
    summary: "A short NumPy and SciPy script that builds the full nine-level two-atom model, runs the three-pulse gate with decay, and checks the lab's numbers.",
    minutes: 8,
    sections: [
      {
        h: "What the script does",
        p: [
          "The script builds two atoms with three levels each, 0, 1 and r, as a nine-dimensional Hilbert space using Kronecker products. The laser couples |1⟩ to |r⟩ on the control or the target atom, the doubly excited state |rr⟩ is shifted by V, and decay is an imaginary term on each Rydberg state. It applies the three pulses with SciPy's matrix exponential, reads the four diagonal entries that matter, and computes the average gate fidelity with the standard formula for a map with loss, (Σ|mᵢ|² + |Σmᵢ|²)/20. It then compares with the decay-only formula and uses SciPy's binomial survival function to repeat the tweezer arithmetic.",
          "The lab's code takes a different route. It uses reduced two-level and four-level subspaces for the inputs and its own matrix exponential. Agreement between the two is the check. I ran this script. The printed output below also appears in the lab's tables, and the two computations agree to nine digits for the six parameter sets I compared, including one with amplitude and detuning errors.",
        ],
        code: DEMO,
      },
      {
        h: "Reading the output",
        p: [
          "For Ω/2π = 2 MHz, V/2π = 50 MHz and τ = 100 µs the script prints an error of 4.952 × 10⁻³, matching the gate table. The diagonal entries are 1, 0.9988, 0.9963 and 0.9943 + 0.0625i. The first three are real: decay only shrinks them, with |10⟩ losing more than |01⟩ because its control atom spends longer in the Rydberg state. The last has an imaginary part, the phase error caused by imperfect blockade. The decay-only formula 7π/(4Ωτ) gives 4.375 × 10⁻³ at these values. The simulation with infinite V gives 4.36 × 10⁻³, and the remaining 0.6 × 10⁻³ in the total comes from the blockade. The last line is the tweezer count for a 95 percent chance of 100 atoms: 224.",
        ],
      },
      {
        h: "Extensions to try",
        list: [
          "Add a detuning argument by adding −D times the Rydberg projector to each atom's Hamiltonian, and reproduce the lab's 4.5 × 10⁻² error at 0.1 MHz.",
          "Scan Ω from 0.3 to 30 MHz and find the minimum error for several V, and compare with the tradeoff table.",
          "Replace the 2π pulse on the target with a pulse of different length, and find how the |11⟩ phase changes.",
          "Add a second Rydberg level that the decay feeds, and see whether the answer changes much.",
        ],
      },
      {
        h: "Common mistakes",
        list: [
          "Using frequencies in MHz inside the exponent. Convert to rad per microsecond by multiplying by 2π.",
          "Reading the matrix element at the wrong index. With three levels per atom the basis index is a·3 + b.",
          "Forgetting the ideal signs, which make the diagonal 1, −1, −1, −1, before computing fidelity.",
          "Treating the loss-from-model-space as error in the wrong place. The fidelity formula counts it as error automatically.",
        ],
      },
    ],
    tryIt: [
      { label: "Lab: compare with the Controlled-phase gate tab", href: "/neutral-atom-lab" },
      { label: "Guide: The π, 2π, π gate", href: "/neutral-atom-lab/the-pi-2pi-pi-controlled-phase-gate" },
      { label: "Guide: Blockade error and the decay trade-off", href: "/neutral-atom-lab/blockade-error-and-the-decay-trade-off" },
    ],
    faq: [
      { q: "Do I need special packages?", a: "NumPy and SciPy are enough." },
      { q: "Why a non-Hermitian Hamiltonian?", a: "An imaginary term on the Rydberg state makes the norm decay, which models loss out of the model space." },
      { q: "Why divide by 20?", a: "For a four-dimensional gate the average fidelity of a map with matrix M is (trace of M M-dagger plus the squared magnitude of the trace of M) over 20." },
      { q: "Is this the same as the lab?", a: "It is the same model with a different implementation, which is the point of the check." },
      { q: "Can it handle more atoms?", a: "Yes, with larger Kronecker products, at a cost that grows as three to the power of the number of atoms." },
    ],
    related: ["the-pi-2pi-pi-controlled-phase-gate", "blockade-error-and-the-decay-trade-off", "arrays-loading-and-rearrangement"],
  },
];

export function getGuide(slug: string): NeutralGuide | undefined {
  return guides.find((g) => g.slug === slug);
}
