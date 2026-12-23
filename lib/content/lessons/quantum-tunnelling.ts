import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const tunnelLesson: Lesson = {
  slug: "quantum-tunnelling",
  level: 8,
  levelTitle: "Quantum Physics Foundations",
  title: "Quantum Tunnelling",
  seoTitle: "Quantum Tunnelling Explained: How Particles Cross Barriers, With Worked Numbers, the Scanning Tunnelling Microscope and Josephson Qubits",
  description:
    "Quantum tunnelling explained with real numbers: why a wave leaks into a barrier, the exact transmission for an electron, why the effect is exponentially sensitive to width and mass, double wells as two-level systems, how the scanning tunnelling microscope uses it, and why it shapes the frequency spread of Josephson-junction qubits.",
  intro: [
    "A ball rolling toward a hill that is too high for its energy rolls back. A quantum particle in the same situation has a small but non-zero chance of turning up on the far side. This is quantum tunnelling. The Nobel Prize pages call alpha decay of heavy nuclei its best-known case; three physicists shared the 1973 prize for tunnelling in semiconductors and superconductors, the 1986 prize honoured the scanning tunnelling microscope, and the 2025 prize was given for macroscopic tunnelling in an electric circuit, the ancestor of today’s superconducting qubits.",
    "This lesson derives tunnelling from the wave picture, computes it for an electron, shows how violently it depends on width, mass and energy, and works through two barriers in a row, a sloping barrier, a double well that behaves like a qubit, and a microscope’s tunnel gap. It ends with the Josephson junction, where IBM researchers measured how a spread in junction resistance becomes a spread of qubit frequencies.",
    "Every number here was computed for this site in NumPy 2.5.3 and SciPy 1.18.1 with CODATA 2022 constants from the NIST wall chart, and every listing was run with its output quoted as printed. Facts about instruments, experiments and history come from the pages listed at the end, each opened on 23 December 2026.",
  ],
  youWillLearn: [
    "Why a wave does not stop at the edge of a forbidden region but decays inside it, with decay constant κ = √(2m(V − E))/ħ.",
    "The exact transmission of a rectangular barrier, the thick-barrier form with its prefactor, and when e^(−2κL) is good enough.",
    "How enormously the probability changes with width, mass and energy, with tables you can reproduce.",
    "Why two barriers can be fully transparent at special energies (resonant tunnelling) and how a sloping barrier is handled with the WKB integral.",
    "Why a symmetric double well splits its ground level, why the splitting falls as e^(−κb), and how that makes a two-level system that one RX gate imitates.",
    "How a scanning tunnelling microscope turns exponential sensitivity into atomic resolution.",
    "Where tunnelling sits in superconducting qubits, and what a measured 4.6% spread in junction resistance does to qubit frequencies.",
  ],
  prerequisites: [
    { slug: "the-schrodinger-equation", title: "The Schrödinger Equation" },
    { slug: "the-wavefunction-and-the-born-rule", title: "The Wavefunction and the Born Rule" },
    { slug: "particle-in-a-box", title: "Particle in a Box" },
  ],
  next: [
    { slug: "the-quantum-harmonic-oscillator", title: "The Quantum Harmonic Oscillator" },
    { slug: "spin-and-stern-gerlach", title: "Spin and the Stern–Gerlach Experiment" },
    { slug: "the-transmon-qubit", title: "The Transmon Qubit" },
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
  ],
  checkedOn: "December 23, 2026",
  refsNote:
    "The explanations, worked examples, tables, listings and numbers in this lesson were written and computed for this site (NumPy 2.5.3 and SciPy 1.18.1; the circuit widget is a QuantumAtlas simulation). Physical constants are the CODATA 2022 values printed on the NIST wall chart. Each reference below was opened on 23 December 2026, and its note says what was checked on that page. Experimental and hardware figures are the authors’ reported values at the date of the source. Values called illustrative or toy (work functions, barrier heights, step heights, decay constants for oxides) are my own choices for teaching, not measurements.",
  sections: [
    {
      id: "idea",
      heading: "The idea: a wave does not stop at a wall",
      blocks: [
        p("A particle with energy E meets a region where the potential energy is V, with V > E. Classically it cannot enter, because its kinetic energy E − V would be negative. Quantum mechanically its state is a wavefunction obeying the time-independent Schrödinger equation, −(ħ²/2m)ψ″ + Vψ = Eψ (built up in the Schrödinger equation lesson). Inside the barrier this rearranges to ψ″ = κ²ψ with κ² = 2m(V − E)/ħ², a positive number. A function whose second derivative is a positive multiple of itself is an exponential, so instead of oscillating, the wave grows or decays:"),
        math(["ψ(x) = C e^(−κx) + D e^(+κx),     κ = √(2m(V − E)) / ħ"], "Inside the barrier the amplitude changes exponentially. Larger mass or a bigger gap V − E makes κ larger and the decay faster."),
        p("If the barrier is thick, the wave is essentially zero by the far side. If it is thin, some amplitude is left where the barrier ends, and there the wave oscillates again with a smaller amplitude. By the Born rule (see the wavefunction lesson), the ratio of transmitted to incoming probability current is the probability that the particle tunnelled."),
        diagram("tunnel-barrier", "A wave of energy E meets a barrier of height V > E and width L. The wave is large on the left, decays exponentially inside the barrier, and continues with a smaller amplitude on the right."),
        callout("It does not ‘borrow energy’", "A common phrase says the particle borrows energy to climb the barrier. The equation says otherwise: E is the same number in all three regions. What is non-classical is only that the wavefunction is non-zero where classical kinetic energy would be negative."),
        p("The particle-in-a-box lesson meets the same decaying tails from the other side, as the leakage of a trapped particle into walls of finite height. Here the wall is thin enough for the tail to reach the far side, and the question becomes how much gets through."),
      ],
    },
    {
      id: "numbers",
      heading: "A worked example: an electron and a 1 nm barrier",
      blocks: [
        example(
          "Electron of 1 eV meets a barrier of 2 eV and width 1 nm",
          "Take E = 1 eV and V = 2 eV, so V − E = 1 eV = 1.602176634 × 10⁻¹⁹ J (exact in the 2019 SI), and L = 1 nm. The NIST chart lists m_e = 9.1093837139 × 10⁻³¹ kg and ħ = 1.054571817… × 10⁻³⁴ J s.",
          "κ = √(2 × 9.1094 × 10⁻³¹ × 1.6022 × 10⁻¹⁹) / 1.05457 × 10⁻³⁴ = 5.123 × 10⁹ m⁻¹ = 5.123 nm⁻¹.",
          "Simple estimate: 2κL = 10.246, so e^(−2κL) = 3.55 × 10⁻⁵.",
          "Exact result for a rectangular barrier: T = 1 / (1 + V² sinh²(κL) / (4E(V − E))) = 1.419 × 10⁻⁴.",
          "So about 1 electron in 7,045 gets through. The simple exponential is four times too small, because it drops a prefactor; it is reliable for how T changes with L, not for the absolute value."
        ),
        p("The more important lesson is how the answer changes with width. I computed the exact transmission for the same electron and barrier at three widths:"),
        table(
          ["Barrier width L", "Exact T", "Compared with L = 1 nm"],
          [
            ["0.5 nm", "0.0235", "about 166 times larger"],
            ["1 nm", "1.42 × 10⁻⁴", "reference"],
            ["2 nm", "5.04 × 10⁻⁹", "about 28,000 times smaller"],
          ],
          "Exact transmission for an electron with E = 1 eV and a barrier V = 2 eV, computed in NumPy. In the thick-barrier limit every extra 0.5 nm costs a factor e^(2κ × 0.5 nm) = e^5.12 = 168."
        ),
        p("Tunnelling is therefore a short-range effect. For this electron it is routine across half a nanometre, rare across two, and absurdly small across a micrometre, where 2κL would be 10,246."),
      ],
    },
    {
      id: "mass",
      heading: "Why mass matters so much",
      blocks: [
        p("Since κ is proportional to √m, a heavier particle decays faster inside the barrier. The NIST chart lists the proton mass as m_p = 1.67262192595 × 10⁻²⁷ kg, so √(m_p/m_e) = 42.85 and the proton’s κ is 42.85 times the electron’s: 219.5 nm⁻¹ for a 1 eV gap. The exponent 2κL for a 1 nm barrier becomes 439.06 instead of 10.246."),
        math(["e^(−439.06) = 10^(−439.06 / ln 10) = 10^(−190.68) ≈ 2.1 × 10⁻¹⁹¹"], "Converting a natural exponent into a power of ten: divide by ln 10 = 2.3026."),
        p("The proton’s wave is not zero beyond the barrier, but the chance never matters. For a person, mass and width are each many orders of magnitude larger again: the equation allows walking through a wall and the exponent forbids it in practice."),
      ],
    },
    {
      id: "matching",
      heading: "How the exact result is built: matching waves at the walls",
      blocks: [
        p("The exact transmission comes from a short, mechanical procedure. There are three regions: before the barrier, inside it, and after it."),
        ol(
          "Before the barrier (x < 0) the wave is an incoming wave plus a reflected wave, A e^(ikx) + B e^(−ikx), with wave number k = √(2mE)/ħ.",
          "Inside (0 < x < L) both exponentials, C e^(−κx) + D e^(κx), are allowed, because the barrier is finite and the growing one never becomes infinite.",
          "After the barrier (x > L) there is only an outgoing wave F e^(ikx), since nothing comes back from the right.",
          "At each wall ψ and its slope ψ′ must be continuous. That is four equations for the four ratios B/A, C/A, D/A and F/A. Solving them gives T = |F/A|²."
        ),
        p("The result is T = 1 / (1 + V² sinh²(κL) / (4E(V − E))). For a thick barrier, sinh(κL) ≈ e^(κL)/2 and the 1 in the denominator is negligible, so"),
        math(["T ≈ [16 E (V − E) / V²] · e^(−2κL)"], "The thick-barrier form: the exponential with its prefactor."),
        p("For the 1 eV example the prefactor is 16 × 1 × 1 / 2² = 4, exactly the factor by which the exact value exceeded e^(−2κL). As a function of E at fixed V, the prefactor 16E(V − E)/V² peaks at 4 when E = V/2 and goes to zero as E approaches 0 or V."),
        callout("A check you can do", "4 × 3.5487 × 10⁻⁵ = 1.4195 × 10⁻⁴, against the exact 1.4194 × 10⁻⁴. At κL = 5.1 the barrier is already thick enough for the approximation with its prefactor to agree to four figures."),
      ],
    },
    {
      id: "energy",
      heading: "How the probability depends on the particle’s energy",
      blocks: [
        p("Keep the barrier fixed (V = 2 eV, L = 1 nm) and change the electron’s energy. More energy means a smaller V − E, a smaller κ and slower decay."),
        table(
          ["Energy E (eV)", "κ (nm⁻¹)", "Exact T", "Thick-barrier form"],
          [
            ["0.2", "6.87", "1.542 × 10⁻⁶", "1.542 × 10⁻⁶"],
            ["0.5", "6.27", "1.064 × 10⁻⁵", "1.064 × 10⁻⁵"],
            ["1.0", "5.12", "1.419 × 10⁻⁴", "1.419 × 10⁻⁴"],
            ["1.5", "3.62", "2.139 × 10⁻³", "2.141 × 10⁻³"],
            ["1.8", "2.29", "1.482 × 10⁻²", "1.473 × 10⁻²"],
          ],
          "Computed in NumPy. Raising E from 0.2 to 1.8 eV raises T almost ten-thousandfold, though the barrier never gets thinner. The thick-barrier form drifts only near the top, where κL falls to 2.3."
        ),
        p("T never reaches 1 while E < V: even at 1.8 eV only about 1.5% gets through. Here is the listing that produced the exact column:"),
        math([
          "import numpy as np, scipy",
          "from scipy import constants as c",
          "",
          "def T(E_eV, V_eV, L_m, m=c.m_e):",
          "    E, V = E_eV * c.e, V_eV * c.e",
          "    kappa = np.sqrt(2 * m * (V - E)) / c.hbar",
          "    return 1 / (1 + V**2 * np.sinh(kappa * L_m)**2 / (4 * E * (V - E)))",
          "",
          "print(\"SciPy\", scipy.__version__, \"m_e =\", c.m_e)",
          "for E in (0.2, 0.5, 1.0, 1.5, 1.8):",
          "    print(f\"E = {E} eV  T = {T(E, 2.0, 1e-9):.4e}\")",
          "",
          "# Output:",
          "# SciPy 1.18.1 m_e = 9.1093837139e-31",
          "# E = 0.2 eV  T = 1.5423e-06",
          "# E = 0.5 eV  T = 1.0644e-05",
          "# E = 1.0 eV  T = 1.4194e-04",
          "# E = 1.5 eV  T = 2.1391e-03",
          "# E = 1.8 eV  T = 1.4816e-02",
        ], "Run on 23 December 2026 with NumPy 2.5.3 and SciPy 1.18.1. In this SciPy version, scipy.constants printed m_e, m_p, ħ and ε₀ identical to the CODATA 2022 values on the NIST chart. Valid only for E < V."),
      ],
    },
    {
      id: "orders",
      heading: "Why exponentials produce astronomical ranges",
      blocks: [
        p("Because T is exponential in 2κL, small changes in the exponent produce huge changes in T. A change of 1 in the exponent multiplies T by e ≈ 2.718. A change of 46.05 multiplies it by 10²⁰, since ln(10²⁰) = 46.05. For κ = 5 nm⁻¹, that needs a width change of only 46.05 / (2 × 5) = 4.6 nm."),
        table(
          ["Change in 2κL", "Factor in T", "Width change at κ = 5 nm⁻¹"],
          [
            ["1", "2.72", "0.1 nm"],
            ["2.303 (ln 10)", "10", "0.23 nm"],
            ["13.82 (ln 10⁶)", "10⁶", "1.38 nm"],
            ["46.05 (ln 10²⁰)", "10²⁰", "4.6 nm"],
          ],
          "How far a barrier must widen to change T by a given factor, for κ = 5 nm⁻¹ (close to the electron’s 5.12 nm⁻¹ for a 1 eV gap). Computed in NumPy."
        ),
        p("So barriers whose widths differ by a few nanometres can have transmissions twenty orders of magnitude apart. Any rate set by tunnelling, whether a decay rate, a current or a switching rate, inherits this: modest changes in the underlying parameters give enormous changes in the rate. The Nobel Prize page for 1973 names alpha decay of heavy nuclei as the best-known example of tunnelling, and the 2025 popular-information page says physicists have known since the 1920s that this kind of decay could not happen without it."),
      ],
    },
    {
      id: "above",
      heading: "Above the barrier: reflection with no classical counterpart",
      blocks: [
        p("Tunnelling is the quantum surprise for E < V. There is a mirror-image surprise for E > V. Classically a particle with energy above the barrier always passes. Quantum mechanically part of the wave reflects at each edge, because the wave number jumps from k = √(2mE)/ħ outside to the smaller q = √(2m(E − V))/ħ inside."),
        example(
          "An electron with 2.5 eV meets the 2 eV, 1 nm barrier",
          "Now E = 2.5 eV is above V = 2 eV, and the wave inside oscillates with q = √(2m_e × 0.5 eV)/ħ = 3.62 nm⁻¹ instead of decaying.",
          "Solving the same matching conditions with the transfer-matrix listing below gives T = 0.8538.",
          "So 1 − 0.8538 = 14.6% of the electrons reflect even though each has more than enough energy to cross. Classically the figure would be zero."
        ),
        p("The waves reflected from the two edges interfere, so above the barrier T oscillates with energy and reaches exactly 1 whenever qL is a whole multiple of π, that is, when the barrier holds a whole number of half-wavelengths. For this barrier qL = 3.62 rad at 2.5 eV, a little above π, which is why T is high but not 1."),
      ],
    },
    {
      id: "double",
      heading: "Two barriers: resonant tunnelling",
      blocks: [
        p("Put two barriers in a row with a gap between them. If the electron’s phase were scrambled between them, the probability to cross both would be the product of the two single-barrier values. For a coherent wave the gap acts as a cavity with its own standing-wave resonances, and the answer can be wildly different."),
        p("I computed the transmission with the transfer-matrix method: ψ and ψ′ are matched at every edge, and the 2 × 2 matrices that carry the amplitudes across each edge are multiplied together. Each barrier is V = 2 eV and 0.5 nm thick, and they are separated by a 1 nm gap."),
        table(
          ["Quantity", "Result"],
          [
            ["One 0.5 nm barrier at E = 1 eV", "T = 0.0235"],
            ["Product of two such barriers (scrambled-phase estimate)", "0.0235² = 5.5 × 10⁻⁴"],
            ["Double barrier at E = 1 eV (coherent)", "T = 8.90 × 10⁻⁴"],
            ["Resonance near E = 0.2288 eV", "T = 1.000000, full width at half maximum 0.255 meV"],
            ["Resonance near E = 0.8869 eV", "T = 1.000000, full width 4.77 meV"],
            ["Resonance near E = 1.8500 eV", "T = 1.000000, full width 61.8 meV"],
          ],
          "Transfer-matrix results computed in NumPy and SciPy. Peaks are found on a 4,000-point energy grid and then refined with a bounded one-dimensional search."
        ),
        p("At the resonance energies the electron crosses two barriers, each of which alone would stop most electrons, with probability 1 to six decimal places. That is resonant tunnelling. The lowest resonance is the narrowest, because at low energy each barrier is most opaque and the wave rattles longest in the cavity before leaking out. A numerical lesson hides here too: the grid points are 0.5 meV apart, wider than the 0.255 meV lowest peak, so the raw grid maxima read only 0.43 and 0.998 for the first two peaks. Only the refinement step finds their true height of 1."),
        math([
          "import numpy as np",
          "from scipy import constants as c",
          "",
          "def T_multi(E_eV, regions):",
          "    # regions: list of (V_eV, width_m); free space (V = 0) on both sides",
          "    k = lambda V: np.sqrt(2*c.m_e*(E_eV - V)*c.e + 0j) / c.hbar",
          "    pots = [0] + [r[0] for r in regions] + [0]",
          "    xs = np.cumsum([0] + [r[1] for r in regions])",
          "    def Mat(kk, x):",
          "        return np.array([[np.exp(1j*kk*x), np.exp(-1j*kk*x)],",
          "                         [1j*kk*np.exp(1j*kk*x), -1j*kk*np.exp(-1j*kk*x)]])",
          "    M = np.eye(2, dtype=complex)",
          "    for i in range(len(pots) - 1):",
          "        M = np.linalg.solve(Mat(k(pots[i+1]), xs[i]), Mat(k(pots[i]), xs[i])) @ M",
          "    t = M[0, 0] - M[0, 1]*M[1, 0]/M[1, 1]",
          "    return abs(t)**2",
          "",
          "nm = 1e-9",
          "print(\"single 1 nm, E=1.0:\", f\"{T_multi(1.0, [(2, nm)]):.4e}\")",
          "print(\"single 1 nm, E=2.5:\", f\"{T_multi(2.5, [(2, nm)]):.4f}\")",
          "dbl = [(2, 0.5*nm), (0, 1*nm), (2, 0.5*nm)]",
          "print(\"double, E=1.0:\", f\"{T_multi(1.0, dbl):.3e}\")",
          "",
          "# Output:",
          "# single 1 nm, E=1.0: 1.4194e-04",
          "# single 1 nm, E=2.5: 0.8538",
          "# double, E=1.0: 8.895e-04",
        ], "Run on 23 December 2026 with NumPy 2.5.3 and SciPy 1.18.1. The function reproduces the exact single-barrier value 1.4194 × 10⁻⁴, a useful self-check. The peak search (a grid scan plus scipy.optimize.minimize_scalar) is eight more lines in the same script and printed the three refined peaks in the table."),
      ],
    },
    {
      id: "wkb",
      heading: "Barriers that are not rectangles: the WKB integral",
      blocks: [
        p("Real barriers are curved or sloping. When the potential changes slowly compared with the decay length 1/κ, cut the barrier into thin slices, treat each as a small rectangle, and multiply the decay factors. A product of exponentials is the exponential of a sum, and in the limit the sum becomes an integral. This slice-by-slice estimate is called the WKB approximation:"),
        math(["T ≈ exp( −2 ∫ κ(x) dx ),     κ(x) = √(2m(V(x) − E)) / ħ"], "The integral runs over the region where V(x) > E. For a rectangle it reduces to e^(−2κL); like that form, it gets the exponent right and leaves out the prefactor."),
        example(
          "A barrier tilted by an electric field (illustrative model)",
          "Take an electron bound at a metal surface by a barrier φ = 4.5 eV (an illustrative value). A uniform field F outside tilts the barrier into a triangle: V(x) − E = φ − eFx, which reaches zero at the exit point x = φ/(eF).",
          "The integral is elementary: 2∫₀^(φ/eF) √(2m(φ − eFx)) dx / ħ = (4/3) √(2m) φ^(3/2) / (ħ e F).",
          "For F = 3, 5 and 10 V/nm the exponent is 21.736, 13.041 and 6.521, and T ≈ 3.63 × 10⁻¹⁰, 2.17 × 10⁻⁶ and 1.47 × 10⁻³. The exit points are 1.50, 0.90 and 0.45 nm.",
          "Raising the field from 3 to 10 V/nm multiplies the tunnelling probability by about four million (1.47 × 10⁻³ / 3.63 × 10⁻¹⁰ = 4.0 × 10⁶). A stronger field lowers the barrier and thins it at the same time, and the exponent falls as 1/F."
        ),
        math([
          "import numpy as np",
          "from scipy import constants as c",
          "from scipy.integrate import quad",
          "",
          "phi = 4.5 * c.e                      # illustrative barrier height (J)",
          "for F_V_per_nm in (3, 5, 10):",
          "    F = F_V_per_nm * 1e9             # field in V/m",
          "    x_exit = phi / (c.e * F)         # where V(x) - E reaches zero",
          "    kappa = lambda x: np.sqrt(2 * c.m_e * (phi - c.e * F * x)) / c.hbar",
          "    numeric = 2 * quad(kappa, 0, x_exit)[0]",
          "    closed = 4/3 * np.sqrt(2 * c.m_e) * phi**1.5 / (c.hbar * c.e * F)",
          "    print(f\"F={F_V_per_nm:2d} V/nm  exit={x_exit*1e9:.2f} nm  \"",
          "          f\"exponent={numeric:.3f} (closed {closed:.3f})  T~{np.exp(-numeric):.2e}\")",
          "",
          "# Output:",
          "# F= 3 V/nm  exit=1.50 nm  exponent=21.736 (closed 21.736)  T~3.63e-10",
          "# F= 5 V/nm  exit=0.90 nm  exponent=13.041 (closed 13.041)  T~2.17e-06",
          "# F=10 V/nm  exit=0.45 nm  exponent=6.521 (closed 6.521)  T~1.47e-03",
        ], "Run on 23 December 2026 with NumPy 2.5.3 and SciPy 1.18.1. Numerical integration with scipy.integrate.quad and the closed form agree to all printed digits."),
      ],
    },
    {
      id: "double-well",
      heading: "Two wells and one barrier: tunnel splitting and a two-level system",
      blocks: [
        p("So far a particle arrived, met a barrier and either passed or bounced. Now trap it. Put two identical wells side by side, separated by a barrier of height V₀ and width b. If the barrier were infinitely high, each well would have its own ground state, |L⟩ on the left and |R⟩ on the right, with exactly the same energy E_loc. A finite barrier lets the tails of these two states overlap, and that overlap couples them."),
        p("In the basis {|L⟩, |R⟩} the energy matrix is then a 2 × 2 matrix with E_loc on the diagonal and a small coupling −ΔE/2 off it. Its eigenvalues are E_loc − ΔE/2 and E_loc + ΔE/2, with eigenvectors (|L⟩ + |R⟩)/√2 (symmetric, lower) and (|L⟩ − |R⟩)/√2 (antisymmetric, upper). The ground level has split in two, and the size of the split is set by tunnelling."),
        math([
          "H = [ E_loc    −ΔE/2 ]        |L⟩ = (|+⟩ + |−⟩)/√2",
          "    [ −ΔE/2    E_loc ]",
          "",
          "P_R(t) = |⟨R| e^(−iHt/ħ) |L⟩|² = sin²(ΔE t / 2ħ)",
        ], "Start in the left well. The two eigencomponents pick up phases at rates differing by ΔE/ħ, so the particle sloshes to the right well and back. Full transfer takes t = πħ/ΔE = h/(2ΔE)."),
        p("To get real numbers I diagonalised a finite-difference Hamiltonian, the same recipe the Schrödinger equation lesson uses for stationary states, here applied to a new potential: an electron between hard walls, two 2 nm wells, a central barrier of V₀ = 0.3 eV, and barrier widths from 0.5 to 2 nm."),
        math([
          "import numpy as np",
          "from scipy import constants as c",
          "from scipy.linalg import eigh_tridiagonal",
          "",
          "nm, eV = 1e-9, c.e",
          "def splitting(b, w=2*nm, V0=0.3*eV, N=3000):",
          "    L = 2*w + b                               # hard walls at 0 and L",
          "    x = np.linspace(0, L, N + 2)[1:-1]; dx = x[1] - x[0]",
          "    V = np.where(np.abs(x - L/2) < b/2, V0, 0.0)",
          "    t = c.hbar**2 / (2 * c.m_e * dx**2)",
          "    E, psi = eigh_tridiagonal(2*t + V, -t*np.ones(N - 1), select=\"i\",",
          "                              select_range=(0, 1))",
          "    return (E[1] - E[0]) / eV, E[0] / eV",
          "",
          "prev = None",
          "for b in (0.5, 1.0, 1.5, 2.0):",
          "    dE, E0 = splitting(b * nm)",
          "    kap = np.sqrt(2 * c.m_e * (0.3 - E0) * eV) / c.hbar * nm",
          "    ratio = f\"{prev/dE:.3f}\" if prev else \"-\"",
          "    print(f\"b={b} nm  E0={E0:.4f} eV  dE={dE*1e3:.3f} meV  ratio={ratio}  \"",
          "          f\"e^(0.5 kappa)={np.exp(0.5*kap):.3f}  h/(2dE)={c.h/(2*dE*eV)*1e12:.3f} ps\")",
          "    prev = dE",
          "",
          "# Output:",
          "# b=0.5 nm  E0=0.0564 eV  dE=20.195 meV  ratio=-  e^(0.5 kappa)=3.541  h/(2dE)=0.102 ps",
          "# b=1.0 nm  E0=0.0639 eV  dE=5.893 meV  ratio=3.427  e^(0.5 kappa)=3.472  h/(2dE)=0.351 ps",
          "# b=1.5 nm  E0=0.0660 eV  dE=1.713 meV  ratio=3.440  e^(0.5 kappa)=3.453  h/(2dE)=1.207 ps",
          "# b=2.0 nm  E0=0.0666 eV  dE=0.497 meV  ratio=3.446  e^(0.5 kappa)=3.447  h/(2dE)=4.159 ps",
        ], "Run on 23 December 2026 with NumPy 2.5.3 and SciPy 1.18.1. Doubling the grid to N = 6,000 changes the b = 1 nm splitting from 5.893 to 5.891 meV."),
        table(
          ["Barrier width b", "Splitting ΔE", "Ratio to previous", "e^(κ × 0.5 nm)", "Transfer time h/(2ΔE)"],
          [
            ["0.5 nm", "20.195 meV", "–", "3.541", "0.102 ps"],
            ["1.0 nm", "5.893 meV", "3.427", "3.472", "0.351 ps"],
            ["1.5 nm", "1.713 meV", "3.440", "3.453", "1.207 ps"],
            ["2.0 nm", "0.497 meV", "3.446", "3.447", "4.159 ps"],
          ],
          "Finite-difference results for an electron in two 2 nm wells separated by a 0.3 eV barrier. κ is evaluated at V₀ − E₀, the gap the ground state actually sees. Computed in NumPy and SciPy."
        ),
        p("Each extra 0.5 nm divides the splitting by about 3.44, and the ratio converges to e^(κ × 0.5 nm) as the barrier thickens: the splitting falls as e^(−κb), not e^(−2κb), because ΔE measures an overlap of amplitudes, while a transmission probability is an amplitude squared. The transfer time grows by the same factor, from 0.1 ps to 4 ps."),
        p("I also checked the two-level formula against the full grid. Starting from (ψ₀ + ψ₁)/√2, which sits in the left well with only 0.36% of its probability on the right, and evolving every computed eigenstate for b = 1 nm, the probability on the right after one sixth of the period h/ΔE is 0.2518, against sin²(π/6) = 0.25 from the formula, and after half a period it is 0.9964 against 1. The small mismatches are exactly that 0.36% initial leakage."),
        p("Now relabel |L⟩ as |0⟩ and |R⟩ as |1⟩. Apart from the constant E_loc, which only adds a global phase, H is −(ΔE/2) times the Pauli X matrix, so time evolution is a rotation about the x axis: e^(−iHt/ħ) = RX(−θ) with θ = ΔE t/ħ. The sign of the angle does not change any measurement probability. Tunnelling in a symmetric double well is, mathematically, an RX gate that runs continuously."),
        circuit({
          title: "Double-well tunnelling as an RX rotation",
          n: 1,
          cols: [[g.RX(0, Math.PI / 3)]],
          shots: 1024,
          predict: "The qubit starts in |0⟩, standing for the electron in the left well. RX(π/3) stands for letting it tunnel for one sixth of the period h/ΔE, which is 0.117 ps for the 1 nm barrier in the table. The two-level formula gives P(right) = sin²(θ/2). What fraction of shots should read 1?",
          explain: "About 25% read 1, since sin²(π/6) = 0.25 exactly; a NumPy statevector calculation of RX(π/3)|0⟩ gives probabilities 0.75 and 0.25. The full finite-difference evolution of the double well gave 0.2518 at the same moment. The widget applies an ideal gate; it does not model the well or any noise. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "stm",
      heading: "Using the sensitivity: the scanning tunnelling microscope",
      blocks: [
        p("The 1986 Nobel Prize in Physics went half to Gerd Binnig and Heinrich Rohrer of IBM’s Zurich research laboratory for the scanning tunnelling microscope. The prize press release describes a sharp stylus held at a constant distance of about 10⁻⁷ cm from the surface (1 nm, which the release equates to about two atom diameters), with its vertical position controlled by the tunnel effect, because the strength of the current depends strongly on the distance. It gives the resolution as about 2 Å horizontally and about 0.1 Å vertically (1 Å = 0.1 nm)."),
        example(
          "How sensitive is the current to the gap?",
          "For an electron leaving a metal, the barrier height is the work function. Take φ = 4.5 eV as an illustrative value; real values depend on the materials. Then κ = √(2m_eφ)/ħ = 1.087 × 10¹⁰ m⁻¹ = 10.87 nm⁻¹.",
          "The current scales as e^(−2κd). Widening the gap by 1 Å multiplies it by e^(−2 × 10.87 × 0.1) = e^(−2.17) = 0.114, so the current falls by a factor of 8.8.",
          "Widening the gap by 0.1 Å multiplies it by e^(−0.217) = 0.805: a 20% drop.",
          "A 20% change in current is easy to measure, so a height change of a tenth of an ångström is detectable. That is the arithmetic behind the release’s 0.1 Å vertical resolution."
        ),
        table(
          ["Gap increase", "Current factor e^(−2κΔd)", "Current falls by"],
          [
            ["0.1 Å", "0.805", "about 20%"],
            ["0.5 Å", "0.337", "a factor of 3.0"],
            ["1 Å", "0.114", "a factor of 8.8"],
            ["2 Å", "0.0129", "a factor of 77"],
          ],
          "For an illustrative barrier of 4.5 eV (κ = 10.87 nm⁻¹). Computed in NumPy."
        ),
        p("In constant-current operation, a feedback loop raises or lowers the tip to hold the current fixed, and the record of the tip’s height is the image. Suppose the tip passes over a step 2 Å high (an illustrative height). At fixed tip height the current would drop by a factor of 77; the feedback instead raises the tip by 2 Å, and the recorded height traces the step."),
        p("The exponential also explains lateral resolution: if tip atoms next to the closest one are 2 Å farther away, each carries about 1.3% as much current, so the current effectively flows through one atom, consistent with the release’s 2 Å horizontal figure."),
        callout("What the numbers imply for vibration", "Since a 0.1 Å change in gap changes the current by 20%, any vibration of the tip relative to the sample must be well below 0.1 Å for the image to mean anything. That is a requirement read straight off the exponential."),
      ],
    },
    {
      id: "insulators",
      heading: "Thin insulating layers: where tunnelling was first put to work",
      blocks: [
        p("The 1973 Nobel Prize press release describes two experiments with thin barriers. In 1958 Leo Esaki showed tunnelling in a semiconductor and used it in practical devices he called tunnel diodes. In 1960, at General Electric, Ivar Giaever showed electrons tunnelling through a very thin oxide layer sandwiched between metals, normal or superconducting, which gave direct evidence for the energy gap in superconductors. In both cases the barrier is a layer only a few atoms thick, because only then is the current measurable."),
        p("To see why, take a toy barrier with V − E = 3 eV for an electron (my illustrative choice, not a measured value for any real oxide). Then κ = 8.87 nm⁻¹ and the transmission scales as e^(−2κL)."),
        table(
          ["Layer thickness", "e^(−2κL)", "Relative to 3 nm"],
          [
            ["1 nm", "1.96 × 10⁻⁸", "about 2.6 × 10¹⁵ times larger"],
            ["2 nm", "3.85 × 10⁻¹⁶", "about 5.1 × 10⁷ times larger"],
            ["3 nm", "7.54 × 10⁻²⁴", "reference"],
          ],
          "A toy calculation with κ = 8.87 nm⁻¹. Each nanometre of thinning raises the tunnelling probability by about 7.7 orders of magnitude."
        ),
        p("One ångström costs e^(2κ × 0.1 nm) = e^1.775 = 5.9: every 0.1 nm removed makes the current about six times bigger. Thickness control below an atomic layer is therefore the central fabrication problem for a tunnel barrier, as the Josephson section shows with measured numbers."),
      ],
    },
    {
      id: "sun",
      heading: "Fusion in the Sun: a barrier a thousand times the thermal energy",
      blocks: [
        p("Two protons repel each other electrically. Take a separation of 1 fm (10⁻¹⁵ m) as an illustrative distance at which they are close enough to react. The Coulomb energy there is e² / (4πε₀ r); with e exact and ε₀ = 8.8541878188 × 10⁻¹² F/m from the NIST chart, it is 1.440 MeV."),
        p("NASA’s Sun fact sheet gives the central temperature as 1.571 × 10⁷ K. The thermal energy scale there is k_B T = 1.380649 × 10⁻²³ × 1.571 × 10⁷ J = 1.354 keV. The barrier is therefore about 1,064 times the typical thermal energy."),
        table(
          ["Quantity", "Value", "Source"],
          [
            ["Coulomb energy of two protons at 1 fm", "1.440 MeV", "Computed from CODATA 2022 e and ε₀"],
            ["Central temperature of the Sun", "1.571 × 10⁷ K", "NASA Sun fact sheet"],
            ["k_B T at that temperature", "1.354 keV", "Computed; k_B exact"],
            ["Ratio", "about 1,064", "Computed"],
            ["Classical Boltzmann factor e^(−1,064)", "about 10⁻⁴⁶²", "Computed"],
          ],
          "The 1 fm separation is an illustrative choice. Computed in NumPy."
        ),
        p("The last row is a rough classical estimate: the Boltzmann factor for a pair to have the full 1.44 MeV is e^(−1,064) ≈ 10⁻⁴⁶², zero for every practical purpose. The HyperPhysics page on the Coulomb barrier for fusion states the resolution: some particles with energies below the barrier can tunnel through it, and in the proton cycle in stars the barrier is penetrated by tunnelling, which allows fusion at lower temperatures. I do not quote a fusion rate; the point is only that the classical exponent alone would rule fusion out."),
      ],
    },
    {
      id: "josephson",
      heading: "Tunnelling in superconducting qubits",
      blocks: [
        p("The 1973 press release also credits Brian Josephson with predicting, in 1962, that a supercurrent can flow through a tunnel barrier between superconductors even with no voltage applied. That device, the Josephson junction, is the heart of superconducting qubits."),
        p("The 2025 Nobel Prize in Physics went to John Clarke, Michel H. Devoret and John M. Martinis “for the discovery of macroscopic quantum mechanical tunnelling and energy quantisation in an electric circuit”. The Academy’s popular-information page describes the 1984–85 experiments at UC Berkeley: a circuit of two superconductors separated by a thin non-conducting layer, on a chip about a centimetre across. The circuit carried current at zero voltage and escaped from that state by tunnelling, which showed up as a voltage; repeated measurements gave how long the zero-voltage state lasted. Absorbed microwaves lifted the system to a higher level and shortened that lifetime, as quantum mechanics predicts. The page adds that Martinis later used a circuit with quantised states as information-bearing units, with the lowest level as 0 and the next as 1: a qubit."),
        p("Krantz and colleagues’ engineering guide to superconducting qubits explains why the junction matters. It is a non-linear, dissipationless circuit element that acts as a non-linear inductor, and it makes the oscillator anharmonic, so the 0→1 and 1→2 transitions have different frequencies and the lowest two levels form a uniquely addressable two-level system. A plain harmonic oscillator, with equally spaced levels, cannot do this (the harmonic oscillator lesson shows why). For the transmon, the guide gives the anharmonicity as usually designed to be 100–300 MHz, the Josephson energy as E_J = I_cΦ₀/2π with I_c the junction’s critical current, and the qubit frequency as (√(8E_JE_C) − E_C)/h, in the range 3–6 GHz."),
        h3("From barrier to frequency spread: measured numbers"),
        p("Hertzberg and colleagues at IBM Quantum studied what this means for fabrication. In their paper the critical current is set by a tunnel barrier of area about 100 × 100 nm and thickness a few nanometres, which they describe as challenging to fabricate with precision better than a few per cent. They relate the junction’s normal-state resistance R_n to I_c through the Ambegaokar–Baratoff relation I_c = πΔ/(2eR_n), where Δ is the superconducting gap. On their 36-qubit test chip they report a spread in junction resistance of σ_R = 365 Ω, 4.6% of the median R_n, and a spread in qubit frequency of σ_f = 132.3 MHz, 2.3% of the median frequency, and they fit frequency against resistance with a power law of about −1/2."),
        example(
          "Checking the 2.3% against the 4.6%",
          "From the guide, f ≈ √(8E_JE_C)/h when E_C is small, so f ∝ √E_J ∝ √I_c. From Ambegaokar–Baratoff, I_c ∝ 1/R_n. Together f ∝ R_n^(−1/2).",
          "A small relative change then halves: δf/f ≈ ½ δR_n/R_n = ½ × 4.6% = 2.3%, exactly the frequency spread the authors report.",
          "Their own numbers also give the medians: R_n ≈ 365 Ω / 0.046 = 7.9 kΩ and f ≈ 132.3 MHz / 0.023 = 5.75 GHz, inside the guide’s 3–6 GHz range.",
          "Hertzberg and colleagues tuned the junctions after fabrication by laser annealing and report a nearly ten-fold improvement, from 132.3 MHz to 14.0 MHz (132.3 / 14.0 = 9.45, which they quote as 9.5 times). They also find that without post-fabrication tuning, the probability of finding a workable lattice of qubits quickly approaches 0."
        ),
        p("How small a change in the barrier is behind a 4.6% spread in resistance? The paper does not say whether thickness, area or something else dominates, so here is only a toy estimate. If the tunnel resistance grew as e^(2κd) with an illustrative κ = 10 nm⁻¹, then δR/R = 2κ δd and 4.6% would correspond to δd = 0.046 / 20 nm = 0.0023 nm, a few thousandths of a nanometre averaged over the junction. With the same toy κ, an error of 0.1 nm would change the resistance by e^(2 × 10 × 0.1) = e² = 7.4 times. For comparison, if area alone were responsible, a 4.6% spread in area means a 2.3% spread in each side, or about 2.3 nm on a 100 nm side. Either way, the exponential of this lesson turns into a fabrication tolerance that has to be met by tuning each junction after the fact."),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is the particle ‘inside’ the barrier?"),
        p("The wavefunction is non-zero there, so there is probability density inside. Ramos, Spierings, Racicot and Steinberg turned the question into a measurement. Their arXiv abstract describes Bose-condensed rubidium-87 atoms tunnelling through a 1.3 µm optical barrier, with a pseudo-magnetic field applied only inside the barrier, so that the atoms’ spin precession acts as a clock for the time spent there. They report a traversal time of 0.62(7) ms. Dividing gives an average speed of 1.3 µm / 0.62 ms ≈ 2.1 mm/s."),
        h3("Can tunnelling send signals faster than light?"),
        p("Steinberg’s University of Toronto page on the experiment says that particles can sometimes appear to cross classically forbidden regions faster than light, but with loopholes that prevent relativistic paradoxes. The same page notes a surprise from the experiment: atoms that strike the barrier at lower velocities appear to take less time to get across. I give no figure beyond the measured 0.62 ms."),
        h3("Does a quantum computer use tunnelling?"),
        p("It is built into the hardware of superconducting qubits through the Josephson junction, as the 2025 prize material describes. In a circuit diagram the algorithm does not call tunnelling as a gate, although, as the double-well section shows, the mathematics of tunnelling between two wells is the same as a continuous RX rotation."),
      ],
    },
    {
      id: "summary",
      heading: "Summary and common misconceptions",
      blocks: [
        table(
          ["Idea", "Formula or number", "Remember"],
          [
            ["Decay constant", "κ = √(2m(V − E))/ħ", "Electron, 1 eV gap: 5.12 nm⁻¹"],
            ["Thick-barrier transmission", "T ≈ 16E(V − E)/V² · e^(−2κL)", "Exponential in width"],
            ["Electron, 1 nm, E = 1 eV, V = 2 eV", "T = 1.42 × 10⁻⁴", "1 in 7,045"],
            ["Mass dependence", "κ ∝ √m", "Proton, same barrier: about 2.1 × 10⁻¹⁹¹"],
            ["Double barrier", "T = 1 at resonances", "Coherence, not just products"],
            ["Double well", "ΔE ∝ e^(−κb); P_R = sin²(ΔE t/2ħ)", "Acts as an RX rotation"],
            ["STM", "Current factor 8.8 per ångström (φ = 4.5 eV)", "0.1 Å gives 20%"],
            ["Josephson junction", "f ∝ R_n^(−1/2)", "4.6% in R_n gives 2.3% in f (Hertzberg et al.)"],
          ],
          "The numbers of the lesson in one table."
        ),
        table(
          ["Misconception", "Better statement"],
          [
            ["“The particle digs a tunnel”", "There is no tunnel. The wavefunction extends into the barrier and has a non-zero amplitude beyond it."],
            ["“People could tunnel through walls”", "The exponent for a proton across 1 nm is already −439; for a body it is incomparably larger."],
            ["“The exponential is the exact probability”", "It gives the scaling. In the main example the exact value was four times larger."],
            ["“Tunnelling lets signals beat light”", "Steinberg’s page says any apparent faster-than-light crossing comes with loopholes that prevent relativistic paradoxes."],
          ],
          "Misconceptions about tunnelling."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        p("Each answer is worked in full. Constants are the CODATA 2022 values used throughout, and every number was recomputed in NumPy."),
        check(
          ["Using T ≈ [16E(V − E)/V²] e^(−2κL), find T for E = 0.5 eV, V = 2 eV, L = 1 nm, given κ = 6.275 nm⁻¹.", "Prefactor 16 × 0.5 × 1.5 / 2² = 3.0. Exponent 2 × 6.275 × 1 = 12.549, so e^(−12.549) = 3.548 × 10⁻⁶. T ≈ 3.0 × 3.548 × 10⁻⁶ = 1.064 × 10⁻⁵, matching the exact value in the energy table to four figures."],
          ["For κ = 5 nm⁻¹, by how much must the width grow for e^(−2κL) to fall by a factor of 10?", "We need 2κΔL = ln 10 = 2.3026, so ΔL = 2.3026 / (2 × 5) nm = 0.230 nm."],
          ["Show that the proton’s exponent for the 1 eV, 1 nm barrier is 439, and convert e^(−439.06) to a power of ten.", "κ ∝ √m, and √(m_p/m_e) = √(1.67262192595 × 10⁻²⁷ / 9.1093837139 × 10⁻³¹) = 42.85. So 2κL = 10.246 × 42.85 = 439.06. Then e^(−439.06) = 10^(−439.06/2.3026) = 10^(−190.68) ≈ 2.1 × 10⁻¹⁹¹."],
          ["An electron with E = 2.5 eV crosses the 2 eV, 1 nm barrier with T = 0.8538. What fraction reflects, and what would classical physics predict?", "R = 1 − T = 1 − 0.8538 = 0.146, so 14.6% reflects. Classically every particle with E > V passes, so the classical reflection is zero."],
          ["In the double-well table, the splitting for b = 2.0 nm is 0.497 meV and the ratio per 0.5 nm has settled at about 3.446. Predict the splitting for b = 2.5 nm, then compare with the direct calculation of 0.1443 meV.", "Prediction: 0.497 / 3.446 = 0.1442 meV. The finite-difference calculation for b = 2.5 nm gives 0.1443 meV, so the exponential law ΔE ∝ e^(−κb) predicts it to within 0.1%."],
          ["For the b = 1 nm double well, ΔE = 5.893 meV. At what time is the probability of finding the electron in the right well first equal to 0.25, and when is transfer complete?", "P_R = sin²(ΔE t/2ħ) = 0.25 when ΔE t/2ħ = π/6, that is, t = (1/6) × h/ΔE. With h = 6.62607015 × 10⁻³⁴ J s and ΔE = 5.893 × 10⁻³ × 1.602176634 × 10⁻¹⁹ J, h/ΔE = 0.702 ps, so t = 0.117 ps. Full transfer is at t = h/(2ΔE) = 0.351 ps."],
          ["In the STM example (κ = 10.87 nm⁻¹), a step of 2 Å would lower the current by a factor of about 77 at fixed tip height. Check the factor and say what the feedback loop does.", "e^(2 × 10.87 nm⁻¹ × 0.2 nm) = e^4.347 = 77.3. In constant-current operation the loop raises the tip by about 2 Å to restore the current, and the recorded tip height traces the step."],
          ["Compute the ratio of the 1 fm proton–proton Coulomb energy to k_BT at the Sun’s centre, using 1.440 MeV and NASA’s 1.571 × 10⁷ K.", "k_BT = 1.380649 × 10⁻²³ × 1.571 × 10⁷ J = 2.169 × 10⁻¹⁶ J = 1.354 keV. Ratio 1,440 keV / 1.354 keV = 1,064."],
          ["Hertzberg and colleagues report a 4.6% spread in junction resistance. Using f ∝ R_n^(−1/2) and a median frequency of 5.75 GHz, what frequency spread do you expect in MHz?", "δf/f ≈ ½ × 4.6% = 2.3%. Then δf ≈ 0.023 × 5,752 MHz = 132 MHz, matching their reported σ_f = 132.3 MHz."],
        ),
      ],
    },
  ],
  refs: [
    { title: "The Nobel Prize in Physics 1986: Press release", url: "https://www.nobelprize.org/prizes/physics/1986/press-release/", publisher: "NobelPrize.org", note: "Opened 23 December 2026. Checked: half of the prize to Gerd Binnig and Heinrich Rohrer, IBM Research Laboratory, Zurich; stylus distance held constant at about 10⁻⁷ cm, which the release equates to about two atom diameters; vertical adjustment controlled by the tunnel effect because the current depends strongly on distance; horizontal resolution about 2 Å and vertical about 0.1 Å." },
    { title: "The Nobel Prize in Physics 1973: Press release", url: "https://nobelprize.org/prizes/physics/1973/press-release", publisher: "NobelPrize.org", note: "Opened 23 December 2026. Checked: prize to Esaki and Giaever for experimental discoveries on tunnelling in semiconductors and superconductors and to Josephson for theoretical predictions of a supercurrent through a tunnel barrier; alpha decay of heavy nuclei as the best-known example of tunnelling; Esaki’s 1958 semiconductor experiments and tunnel diodes; Giaever’s 1960 work at General Electric on tunnelling through a very thin oxide between metals, giving evidence for the superconducting gap; Josephson’s 1962 prediction of a supercurrent at zero voltage." },
    { title: "The Nobel Prize in Physics 2025: Popular information", url: "https://www.nobelprize.org/prizes/physics/2025/popular-information/2", publisher: "NobelPrize.org", note: "Opened 23 December 2026. Checked: laureates Clarke, Devoret and Martinis and the prize motivation; the 1984–85 Berkeley circuit of two superconductors separated by a thin non-conducting layer on a chip about a centimetre across; escape from the zero-voltage state by tunnelling, seen as a voltage; microwave absorption shortening the zero-voltage lifetime; tunnelling known since the 1920s to be required for alpha decay; Martinis’s later use of the lowest two levels as 0 and 1." },
    { title: "CODATA Recommended Values of the Fundamental Physical Constants: 2022 (wall chart)", url: "https://www.physics.nist.gov/cuu/pdf/wall_2022.pdf", publisher: "NIST (SP 961, May 2024)", note: "Opened 23 December 2026. Checked the values used: electron mass 9.1093837139(28) × 10⁻³¹ kg, proton mass 1.67262192595(52) × 10⁻²⁷ kg, ħ = 1.054571817… × 10⁻³⁴ J s, ε₀ = 8.8541878188(14) × 10⁻¹² F/m, and the exact h, e, k and 1 eV in joules." },
    { title: "Sun Fact Sheet", url: "https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html?level=1", publisher: "NASA Goddard Space Flight Center (NSSDCA)", note: "Opened 23 December 2026. Checked the central temperature, 1.571 × 10⁷ K, used for k_BT in the fusion section (page last updated 9 May 2024)." },
    { title: "Coulomb Barrier for Fusion", url: "https://hyperphysics.gsu.edu/hbase/NucEne/coubar.html", publisher: "HyperPhysics (R. Nave), Georgia State University", note: "Opened 23 December 2026. Checked the statements that some particles with energies below the Coulomb barrier can tunnel through it and that in the proton cycle in stars the barrier is penetrated by tunnelling, allowing fusion at lower temperatures; the page quotes 1.5 × 10⁷ K for the solar interior. It gives no numerical barrier height, so the 1.44 MeV figure here is computed." },
    { title: "A quantum engineer’s guide to superconducting qubits (Krantz et al.)", url: "https://arxiv.org/pdf/1904.06560", publisher: "arXiv:1904.06560 (full text)", note: "Opened 23 December 2026; read the full text, Section II. Checked: the Josephson junction as a non-linear, dissipationless element acting as a non-linear inductor; anharmonicity making the lowest two levels uniquely addressable; transmon anharmonicity usually designed at 100–300 MHz; E_J = I_cΦ₀/2π; qubit frequency (√(8E_JE_C) − E_C)/ħ in angular units, 3–6 GHz." },
    { title: "Laser-annealing Josephson junctions for yielding scaled-up superconducting quantum processors (Hertzberg et al.)", url: "https://arxiv.org/pdf/2009.00781", publisher: "arXiv:2009.00781 (full text), IBM Quantum", note: "Opened 23 December 2026; read the full text. Checked: barrier area about 100 × 100 nm and thickness a few nm, hard to fabricate better than a few per cent; Ambegaokar–Baratoff relation I_c = πΔ/(2eR_n); 36-qubit test chip; σ_R = 365 Ω (4.6% of median R_n) and σ_f = 132.3 MHz (2.3% of median frequency); power law of about −1/2 between frequency and resistance; tuning to 14.0 MHz, a 9.5× improvement; without tuning the probability of a workable lattice approaches 0." },
    { title: "Measuring the time a tunnelling atom spends in the barrier (Ramos, Spierings, Racicot, Steinberg)", url: "https://arxiv.org/abs/1907.13523", publisher: "arXiv:1907.13523 (abstract page)", note: "Opened 23 December 2026; abstract only. Checked: Bose-condensed rubidium-87 atoms tunnelling through a 1.3 µm optical barrier, a pseudo-magnetic field inside the barrier with spin precession as a clock, and a traversal time of 0.62(7) ms; submitted 1 August 2019." },
    { title: "Putting a new spin on quantum tunneling", url: "https://www.physics.utoronto.ca/~aephraim/tunneling/Tunneling.html", publisher: "Aephraim Steinberg, University of Toronto", note: "Opened 23 December 2026. Checked: the statement that particles can sometimes appear to cross classically forbidden regions faster than light, with loopholes that prevent relativistic paradoxes, and that atoms striking the barrier at lower velocities appear to take less time to cross." },
  ],
};
