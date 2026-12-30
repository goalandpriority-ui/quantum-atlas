import type { ResearchLong } from "../researchTypes";

export const blaisCavityQedSuperconductingCircuits2004Long: ResearchLong = {
  background: [
    "Cavity quantum electrodynamics (cavity QED) studies a single atom talking to a single mode of light trapped between mirrors. The basic model, the Jaynes–Cummings Hamiltonian, has three numbers: the coupling g at which the atom and one photon trade an excitation, the rate κ at which photons leak out of the cavity, and the rate γ at which the atom loses its excitation some other way. When g is larger than both κ and γ the system is in the strong-coupling limit, and the atom and photon form joint states that can be seen and controlled. By 2004 this had been reached with atoms in optical cavities and with Rydberg atoms in microwave cavities, and the paper’s Table I lists representative numbers for both.",
    "The atomic experiments had two practical limits: atoms fly through the cavity, so the interaction lasts only for the transit (at least 50 μs and about 100 μs in the table), and an atom’s small dipole couples weakly. In the microwave case the coupling g/π was about 47 kHz, so even with a cavity lifetime of a millisecond only about five vacuum Rabi oscillations fit in before something is lost.",
    "Superconducting qubits had a different set of problems. The Cooper pair box, a tiny superconducting island joined to a reservoir by a Josephson junction, had shown coherent oscillations in 1999, and operating it at a charge-degeneracy “sweet spot” (Vion and coauthors, 2002, cited by the paper) had raised its coherence. But reading such a qubit usually disturbed it, the electrical environment could make it decay, and there was no clean way to couple qubits on opposite sides of a chip. The paper lists earlier proposals to couple superconducting qubits to lumped LC circuits, large Josephson junctions, three-dimensional cavities and nanomechanical resonators.",
    "The open question was whether one could build cavity QED entirely out of circuit elements, keep the qubit fixed in place forever, and reach a coupling far stronger than in the atomic systems. If so, the physics of atoms and photons would become a toolkit for wiring, protecting and reading superconducting qubits. Blais, Huang, Wallraff, Girvin and Schoelkopf, at Yale and Indiana University, posted their answer on 7 February 2004.",
  ],
  whatTheyDid: [
    "The cavity is a full-wave section of superconducting coplanar waveguide: a centre strip between two ground planes on a chip, cut by small gaps that act as the mirrors. At 10 GHz the standing wave has voltage antinodes at the ends and the centre. Because the field is squeezed between conductors about 10 μm apart, the authors estimate that the zero-point energy sits in about 10⁻⁵ cubic wavelengths, with a vacuum voltage of about 2 μV and a field of about 0.2 V/m.",
    "The artificial atom is a Cooper pair box placed at a voltage antinode, with its island coupled to the centre strip through a gate capacitance. The box has a charging energy E_C and a Josephson energy E_J; near gate charge N_g = 1/2 only two charge states matter, and the qubit splitting is Ω = √(E_J² + [4E_C(1 − 2N_g)]²). At the degeneracy point N_g = 1/2 the full circuit Hamiltonian reduces exactly to the Jaynes–Cummings form, with coupling g = (βe/ħ)V_rms, where β = C_g/C_Σ is the fraction of the box’s capacitance that goes to the gate. Away from that point g shrinks by a factor sin θ and an extra term appears.",
    "The paper then studies two regimes. At zero detuning (Ω = ω_r) the single-excitation states split by 2g, the vacuum Rabi splitting, which shows up as two peaks in the resonator’s transmission. At large detuning (|Δ| = |Ω − ω_r| ≫ g) no energy is exchanged; instead a unitary transformation gives an effective Hamiltonian in which the resonator frequency is ω_r ± g²/Δ depending on the qubit state, the qubit frequency carries a Lamb shift and an ac Stark shift of 2g²/Δ per photon, and the qubit can only decay through the cavity at the reduced rate (g/Δ)²κ.",
    "From this the authors build a full architecture. For readout, a microwave tone at the bare resonator frequency picks up a phase that depends on the qubit state; because the interaction term commutes with the qubit’s σ_z, the measurement is quantum non-demolition (QND), meaning repeated measurements return the same answer. For control, a drive applied through the resonator near the qubit frequency rotates the qubit while putting only about 0.1 virtual photons in the cavity. For two-qubit gates, two qubits detuned by the same Δ exchange virtual photons and feel an effective flip-flop coupling g²/Δ, which generates a √iSWAP. A final section shows how to obtain encoded universality in the subspace {|↑↓⟩, |↓↑⟩}, which is immune to global dephasing.",
  ],
  results: [
    "For the circuit the authors propose, Table I gives ω_r/2π = 10 GHz, g/π ≈ 100 MHz (g/ω_r ≈ 5 × 10⁻³), a cavity lifetime 1/κ = 160 ns for a deliberately overcoupled resonator with Q ≈ 10⁴, and a conservative qubit lifetime 1/γ = 2 μs. The predicted number of vacuum Rabi oscillations, 2g/(κ + γ), is about 100, against about 10 and about 5 in the optical and Rydberg columns. The critical photon number is at most 1 × 10⁻⁶ and the critical atom number at most 6 × 10⁻⁵: a fraction of one photon or one atom is enough to change the system’s response.",
    "For dispersive operation the authors pick Δ = 0.1ω_r, a 1 GHz detuning. Table II then lists a cavity pull g²/κΔ = 2.5 linewidths, a cavity-limited qubit lifetime (Δ/g)²κ⁻¹ ≈ 64 μs, one-qubit gates faster than 1/Δ ≈ 0.16 ns, and a √iSWAP time πΔ/4g² ≈ 50 ns. The detuning is what makes strong coupling and long life compatible: the qubit is wired strongly to a resonator that is itself open to 50 Ω lines, yet it inherits only a fraction (g/Δ)² = 1/400 of the resonator’s loss rate.",
    "For readout, the authors estimate SNR = (n_crit/n_amp)(κ/2γ), where n_crit = Δ²/4g² = 100 is the photon number at which the dispersive picture fails and n_amp ≈ 100 is the noise of a cryogenic HEMT amplifier at 10 GHz. That gives about 200 if the qubit decays only through the cavity and about 6 with the 2 μs bound. Table II lists readout errors of about 1.5 percent and 14 percent for the two cases.",
    "The authors also count operations. With the cavity-limited lifetime, about 1,200 two-qubit √iSWAP gates fit in one qubit lifetime; with the 2 μs bound, about 40. The summary claims suppressed radiative decay, simple readout of one or many qubits and tunable entanglement across centimetre distances, and mentions single-photon sources and detectors as a side use.",
  ],
  limitations: [
    "This is a theory proposal with assumed parameters. β = 0.1, the 2 μV vacuum voltage and the intrinsic qubit decay rate were estimates; the authors say the box’s non-radiative decay rate was unknown and could involve phonons, two-level defects or quasiparticles. The first experiment, by Wallraff and coauthors later in 2004, reached g/2π ≈ 5.8 MHz rather than the proposal’s roughly 50 MHz, with a qubit decay rate of 0.7 MHz, about nine times the proposal’s assumption. Strong coupling held, but with about 8 rather than about 100 vacuum Rabi oscillations (computed for this page from the reported rates).",
    "The qubit is a Cooper pair box treated as a two-level system. That is reasonable for a box, whose higher levels lie far away, but it does not carry over unchanged to the transmon that replaced it in 2007: for a weakly anharmonic qubit the two-level formula g²/Δ overestimates the dispersive shift, as this site’s readout-resonator entry shows. The box also stays sensitive to charge noise away from its sweet spot, which the paper notes but cannot remove.",
    "The readout analysis is an estimate. It assumes a HEMT amplifier with about 100 noise photons, a drive at the bare resonator frequency and simple error rules. Later quantum-trajectory work by Gambetta and coauthors (2008) showed when continuous measurement becomes jump-like. The paper does not analyse thermal photons in the resonator, the Purcell filters that later separated readout speed from qubit decay, or multiplexed readout of many resonators on one line.",
    "Some table entries are hard to reproduce from the text. As we read the full text, the stated rule P_err ≈ 5γ/κ gives about 1.25 percent for the cavity-limited case, listed as about 1.5 percent, and about 40 percent for the 2 μs case, listed as 14 percent; the paper does not show the step. These are order-of-magnitude estimates, and they should be quoted as such.",
  ],
  legacy: [
    "The proposal was tested fast. Wallraff and coauthors (arXiv July 2004, Nature) reported a vacuum Rabi splitting of about 11.6 MHz for a Cooper pair box in a 6.04 GHz coplanar resonator, and Schuster and coauthors (arXiv August 2004, Physical Review Letters 2005) measured the dispersive shift and an ac Stark shift of 0.6 MHz per photon. In the same summer Chiorescu and coauthors in Delft reported a flux qubit entangled with a SQUID oscillator, a lumped-circuit route to the same physics.",
    "Theory and experiment then built out the rest of the architecture. Blais and coauthors (2007) worked out gates at the sweet spot; Majer and coauthors (2007) coupled two qubits on opposite sides of a chip through virtual photons in the resonator, the bus the 2004 paper proposed; and DiCarlo and coauthors (2009) ran Grover and Deutsch–Jozsa algorithms on two transmons in this architecture, with entangled states of up to 94 percent concurrence. The transmon of Koch and coauthors (2007), designed for this circuit, replaced the Cooper pair box.",
    "Dispersive readout became the standard way to measure superconducting qubits. Walter and coauthors (2017) reached 99.2 percent readout fidelity in 88 ns using a larger dispersive shift, a tuned resonator linewidth, a Purcell filter and a parametric amplifier, and Swiadek and coauthors (arXiv 2023) reported a 0.25 percent two-state error in 100 ns by moving the qubit closer to its resonator during readout. The 2021 review by Blais, Grimsmo, Girvin and Wallraff describes dispersive readout as central to almost all circuit QED experiments.",
  ],
  keyNumbers: [
    { label: "Submitted and published", value: "arXiv 7 February 2004; Physical Review A 69, 062320 (2004)" },
    { label: "Proposed resonator", value: "10 GHz coplanar waveguide, Q ≈ 10⁴, 1/κ = 160 ns (the paper’s Table I)" },
    { label: "Vacuum voltage and field", value: "About 2 μV and 0.2 V/m for a 10 μm gap (the paper’s estimate)" },
    { label: "Coupling", value: "g/π ≈ 100 MHz, g/ω_r ≈ 5 × 10⁻³, with β = 0.1 (the paper’s estimate)" },
    { label: "Vacuum Rabi oscillations", value: "About 100 (circuit) against about 10 (optical) and about 5 (Rydberg), Table I" },
    { label: "Dispersive choice", value: "Δ = 0.1ω_r: pull 2.5 linewidths, cavity-limited lifetime about 64 μs (Table II)" },
    { label: "Readout estimate", value: "SNR about 200 (cavity-limited qubit) or 6 (2 μs qubit), n_crit = 100, n_amp ≈ 100" },
    { label: "Two-qubit gate", value: "√iSWAP in about 50 ns; about 1,200 such gates per cavity-limited lifetime" },
    { label: "First experiment", value: "Wallraff et al. 2004: g/2π ≈ 5.8 MHz, κ/2π = 0.8 MHz, γ/2π = 0.7 MHz at 6.044 GHz" },
    { label: "Transmitted phase at the bare frequency", value: "tan θ = 2g²/κΔ = 5, θ ≈ 78.7° for each qubit state (computed for this page)" },
  ],
  howToRead: [
    "Read Sections III and IV first, with Table I beside you: they explain why a coplanar resonator and a Cooper pair box give a large g, and how the circuit Hamiltonian turns into the Jaynes–Cummings model at the degeneracy point. Then read Section V on lifetime enhancement and Section VI on dispersive readout, which hold the ideas that lasted longest. Sections VII to IX, on control, gates and encoded universality, can be skimmed at first.",
    "The notation follows quantum optics. a and a† lower and raise the photon number, σ_z, σ_+ and σ_− act on the qubit, Ω is the qubit splitting, ω_r the resonator frequency and Δ = Ω − ω_r the detuning. Rates are angular: κ = ω_r/Q, and g/π is the vacuum Rabi frequency in hertz. Keep in mind that the paper writes ↑ and ↓ for qubit states and that the cavity shift is ±g²/Δ with the sign set by the qubit state.",
    "The figures that matter most are Fig. 2 (the chip layout, with the box at a voltage antinode), Fig. 5 (the transmission spectrum shifted one way or the other by the qubit) and Figs. 6 and 7 (simulated measurement records). Table II is the paper’s score card. For a modern view of the same physics with transmons, the 2021 review by Blais and coauthors is the natural companion.",
  ],
  faq: [
    {
      q: "What is circuit QED in one sentence?",
      a: "It is cavity quantum electrodynamics built from circuits: a superconducting qubit acts as the atom and a superconducting microwave resonator on the same chip acts as the cavity, so one photon and the qubit can exchange energy faster than either is lost.",
    },
    {
      q: "Did this paper report an experiment?",
      a: "No. It is a theory proposal with estimated parameters. The first experiment, by Wallraff and the same Yale group, appeared on arXiv in July 2004 and was published in Nature.",
    },
    {
      q: "What is the dispersive shift, and what value did the paper propose?",
      a: "When the qubit is far detuned from the resonator, the resonator frequency moves by +g²/Δ or −g²/Δ depending on the qubit state. With g/2π ≈ 50 MHz and Δ/2π = 1 GHz this is 2.5 MHz, or 2.5 resonator linewidths for κ/2π = 1 MHz.",
    },
    {
      q: "Why is the readout called quantum non-demolition?",
      a: "Because in the dispersive regime the interaction term is proportional to σ_z, which commutes with the qubit’s own Hamiltonian, the measurement does not by itself flip the qubit, so measuring twice gives the same result, as long as the qubit does not relax in between.",
    },
    {
      q: "How does a cavity protect the qubit from decay?",
      a: "A detuned qubit can only emit into the environment through the resonator, and it does so at the reduced rate (g/Δ)²κ. With the paper’s numbers, (g/Δ)² = 1/400, so the cavity-induced lifetime is 400 cavity lifetimes, about 64 μs. Decay through a cavity of this kind is usually called Purcell decay.",
    },
    {
      q: "Is this the paper that introduced the transmon?",
      a: "No. The 2004 proposal uses a Cooper pair box charge qubit. The transmon came in 2007 from Koch and coauthors, several of whom wrote this paper, as a qubit designed to work in this same circuit with much less sensitivity to charge noise.",
    },
    {
      q: "Is the paper’s readout scheme still used?",
      a: "The principle is: superconducting processors read qubits by sending a microwave tone to a resonator whose frequency depends on the qubit state. The details changed, with transmons, Purcell filters, parametric amplifiers and multiplexed lines, and readout now takes tens to hundreds of nanoseconds rather than the microseconds the paper estimated.",
    },
  ],
  relatedAlgorithms: ["quantum-error-correction-codes", "quantum-zeno-effect-algorithms"],
  relatedHardware: ["google-willow", "ibm-heron", "iqm-garnet"],
  relatedTerms: ["dispersive-readout", "readout-resonator", "purcell-filter", "transmon", "quantum-non-demolition-measurement"],
  relatedIndustries: ["semiconductors-electronics"],
  lessonLinks: [
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "readout-and-measurement-errors", title: "Readout and Measurement Errors" },
    { slug: "the-quantum-harmonic-oscillator", title: "The Quantum Harmonic Oscillator" },
    { slug: "the-transmon-qubit", title: "The Transmon Qubit" },
  ],
  relatedPapers: [
    "wallraff-strong-coupling-circuit-qed-2004",
    "koch-transmon-charge-insensitive-qubit-2007",
    "nakamura-cooper-pair-box-1999",
    "dicarlo-two-qubit-algorithms-superconducting-2009",
    "blais-circuit-qed-review-2021",
  ],
};
