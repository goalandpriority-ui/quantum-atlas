import type { ResearchLong } from "../researchTypes";

export const manucharyanFluxonium2009Long: ResearchLong = {
  background: [
    "A superconducting qubit is an electrical circuit cooled to about 10–20 mK, where its current and voltage behave quantum mechanically. The non-linear element that makes its energy levels unevenly spaced is the Josephson junction: two pieces of superconductor separated by a thin oxide through which Cooper pairs (bound electron pairs) tunnel. The two energies that describe a junction circuit are the Josephson energy E_J, which measures how easily pairs tunnel, and the charging energy E_C, which measures how much it costs to put one extra electron charge on a metal island.",
    "The first superconducting qubits, Cooper-pair boxes, used a small island with E_J and E_C of similar size. Their levels then depend on the island’s offset charge, a fraction of an electron charge induced by stray charges in the substrate and oxide. Those charges hop around at random and drift slowly, so the qubit frequency wanders. The Manucharyan paper opens with exactly this problem: offset charges limit circuits whose physics is set by single Cooper pairs, both in metrology and in quantum information.",
    "In 2007 Koch and colleagues proposed the transmon, which attacks the problem by making E_J/E_C large with a big shunt capacitor. Their paper shows that the charge dependence then falls exponentially with √(8E_J/E_C), while the anharmonicity, the difference between the first and second transition frequencies, falls only as a power law. The price is that the anharmonicity ends up small, a few per cent of the qubit frequency, so pulses must be shaped carefully to avoid exciting the second excited state.",
    "The fluxonium paper takes the other route: keep the small junction with its strong non-linearity, and remove the island instead. An island connected to ground through an inductor is not isolated, because charge can flow on and off it. A theory paper by Koch, Manucharyan, Devoret and Glazman, published in Physical Review Letters the same year, set out why this works: a capacitive shunt makes the transferred charge discrete, an inductive shunt makes it continuous, and in the limit of large inductance the two circuits have very different spectra but the same high-frequency response, so charging effects can be seen without charge noise.",
    "The obstacle was practical. The inductor has to be large enough that it does not wash out the junction’s non-linearity, and ordinary wire inductors of that size carry so much stray capacitance that they resonate below the qubit frequencies. The question the paper answers is whether a chain of junctions can play the part of that inductor without bringing back the charge sensitivity it was meant to remove.",
  ],
  whatTheyDid: [
    "The device is a closed loop of 44 aluminium junctions on a high-resistivity silicon chip: one small junction of 0.2 × 0.3 µm² and a series array of 43 larger junctions of 0.25 × 2 µm², spaced less than 200 nm apart over a total length of 20 µm. The loop encloses about 3 × 20 µm². Everything was made in a single electron-beam lithography step with double-angle evaporation, so the small junction and the array come from the same oxidation. A small coil supplies an external flux Φ_ext through the loop.",
    "The array junctions are large, so each has a large Josephson energy and a small charging energy. The paper states four design conditions. The array’s total inductance must be much larger than the small junction’s. Phase slips, sudden 2π jumps of the superconducting phase across one array junction, must be rare, which needs a small factor e^(−8R_Q/Z_JA), where Z_JA is the impedance of one array junction and R_Q = ħ/(2e)² ≈ 1 kΩ. The total slip rate in the array, N times that factor, must stay far below the slip rate of the small junction. And N must be below √(C_JA/C_g), the square root of the ratio between a junction’s capacitance and its stray capacitance to ground, so that the array’s own self-resonances stay above the frequencies of interest. The authors call the last condition the most restrictive with the junction technology of the time.",
    "When those conditions hold, the array acts as a pure inductor and the circuit reduces to three elements: the small junction, its capacitance and a large linear inductance. The Hamiltonian is H = 4E_C N² + ½E_L φ² − E_J cos(φ − 2πΦ_ext/Φ₀), where N counts Cooper pairs passed through the small junction, φ is the phase across it, E_L is the inductive energy of the array and Φ₀ = h/2e is the flux quantum. Because φ is not limited to one turn of a circle, a shift of N by any offset can be removed by a change of variables, and the spectrum cannot depend on it.",
    "For readout, the small junction is coupled through a capacitor to a quarter-wave microstrip resonator at about 8.17 GHz with a loaded quality factor of 400. The team measured the phase of a reflected microwave tone, averaged about 10⁴ times per trace, and kept the resonator below 0.01 photon on average. In two-tone spectroscopy a 6 µs saturating pulse at a trial frequency was followed by a 2 µs readout pulse, at fluxes within about 20% of a flux quantum of zero.",
    "They fitted the measured transitions with two models: the plain inductively shunted junction, and an extended model with the resonator and two array modes at 8.18 and 10.78 GHz. The extracted energies differ only slightly between the two, which is a useful internal check.",
  ],
  results: [
    "The reflected signal was periodic in flux with period Φ₀ and showed anticrossings where the qubit transition passed the resonator. The 0–1 transition showed a vacuum Rabi splitting of 50 MHz, larger than the resonator linewidth, which places the device in the strong-coupling regime of circuit quantum electrodynamics.",
    "At Φ_ext = 0.05Φ₀ the team identified the 0–1, 0–2 and 0–3 transitions and a two-photon 0–4 line. With the simple model the fit gave E_C = 2.39 GHz, E_J = 8.93 GHz and E_L = 0.52 GHz (all as E/h); the extended model gave 2.47, 8.97 and 0.52 GHz. The 0–2 transition is forbidden by parity at zero flux, as the model predicts. An extra line was traced to a self-resonance of the array set by its parasitic capacitances, and the authors estimate its effect on the 0–3 and 0–4 transitions at under 2%.",
    "The central claim is the absence of charge effects. The authors saw no charge jumps or drifts during 72 hours of measurements taken piece by piece, For comparison, a Cooper-pair box with the same E_J and E_C but no inductor would have a 0–1 frequency that swings by 3.64 GHz as the offset charge changes (computed for this page). They also report that the array’s inductance was about 10⁴ times the geometric inductance of a 20 µm wire, with a reactance of about 20 kΩ at 10 GHz and a series resistance below 1 Ω.",
    "Coherence was limited. From the linewidths extrapolated to zero drive power, they gave lower bounds of 350 ns for the 0–1 transition, 250 ns for 0–2 and 80 ns for 0–3. The dependence of peak height and width on drive power followed the Bloch equations for a two-level system. The paper reports these as bounds and does not separate energy relaxation T₁ from dephasing T₂.",
    "From the fitted model the authors computed the ground-state spreads ΔN = 0.53 and Δφ = 0.95, and drew the flux-space wavefunctions, which sit in separate wells of the cosine potential. They call these fluxon states, since moving between neighbouring wells changes the flux in the loop by one flux quantum.",
  ],
  limitations: [
    "The paper is a demonstration of a circuit, not of a better qubit. The coherence bounds of 80–350 ns were short even for 2009, two years after the transmon proposal, and no time-domain measurements of T₁ or T₂ are reported. Claims about fluxonium coherence rest on later devices built a decade on.",
    "The spectroscopy covered fluxes near zero, about ±0.1Φ₀. The half-flux point, where later fluxoniums are usually operated because the qubit frequency is at a minimum and insensitive to flux noise to first order, is not explored here. Its very low frequency there, a few hundred megahertz in the model with these energies, comes from extrapolating the fitted Hamiltonian, not from data in this paper.",
    "Insensitivity to offset charge on the small-junction side does not mean insensitivity to every charge. Each array island still has its own offset charge, and its influence is suppressed only as strongly as phase slips are. The authors argue this is negligible for their parameters; Manucharyan and colleagues later used a fluxonium to detect coherent phase slips across an array, with linewidths of order 100 kHz.",
    "The array size was capped by condition (iv): parasitic capacitance to ground makes the chain resonate, and more junctions push that resonance down. With 43 junctions the self-resonance appeared as an extra spectral line close to the measured transitions. The paper states that this condition limits the maximum inductance with present technology.",
    "Charge stability over 72 hours was observed in data collected in pieces, and the paper does not give a statistical bound on how small a charge-induced shift it could have detected. Flux noise, dielectric loss and quasiparticle effects are not analysed.",
  ],
  legacy: [
    "The junction-array inductor became a component in its own right. In 2012 Masluk, Pop, Kamal, Minev and Devoret defined a superinductance as an inductance with zero DC resistance whose impedance at 1–10 GHz exceeds h/(2e)² ≈ 6.5 kΩ, and reported arrays with internal losses below 20 ppm, self-resonances above 10 GHz and phase-slip rates below 1 mHz.",
    "Coherence later improved by more than three orders of magnitude over the 2009 bounds. Nguyen and colleagues reported in 2019 fluxonium qubits with T₂ above 100 µs reproducibly and above 300 µs in one device, using arrays of more than 100 junctions. Somoroff and colleagues reported in 2021 a Ramsey coherence time T₂* = 1.48 ± 0.13 ms and average single-qubit gate fidelity above 0.9999. Wang and colleagues reported fluxoniums made with a wafer-scale process on 2-inch wafers, with T₁ above 1 ms at the flux frustration point. The step from 350 ns to 1.48 ms is a factor of about 4,200 (computed for this page).",
    "Two-qubit gates followed. Bao and colleagues reported 99.97% single-qubit and up to 99.72% two-qubit gate fidelity on fluxoniums (Physical Review Letters, 2022). Ding and colleagues reported a CZ gate between fluxoniums coupled by a tunable transmon, with peak fidelities of 99.85–99.9% and a mean of 99.922 ± 0.009% after reinforcement-learning tuning (Physical Review X, 2023). These are the groups’ reported values for their devices.",
    "In review articles fluxonium now appears next to the transmon as a standard design. Krantz and colleagues’ 2019 guide derives its Hamiltonian from the array by the same small-angle expansion and notes that engineering its matrix elements can give millisecond T₁. In the papers opened for this page, fluxonium results are reported on one- and two-qubit devices and on wafer-scale test batches, not on large processors; the large superconducting processors described elsewhere on this site are built from transmons.",
  ],
  keyNumbers: [
    { label: "Array junctions", value: "43 in series, plus 1 small junction (paper)" },
    { label: "Fitted energies, simple model", value: "E_C = 2.39, E_J = 8.93, E_L = 0.52 GHz (paper)" },
    { label: "Array reactance at 10 GHz", value: "About 20 kΩ, resistance below 1 Ω (paper); 19.75 kΩ from E_L, computed for this page" },
    { label: "Inductance implied by E_L = 0.52 GHz", value: "314 nH (computed for this page)" },
    { label: "Readout resonator", value: "About 8.17 GHz, loaded Q 400 (paper)" },
    { label: "Vacuum Rabi splitting, 0–1", value: "50 MHz (paper)" },
    { label: "Charge stability", value: "No jumps or drifts in 72 hours (paper)" },
    { label: "Coherence lower bounds", value: "350 ns (0–1), 250 ns (0–2), 80 ns (0–3) (paper)" },
    { label: "Same junction without the inductor", value: "f₀₁ swings by 3.64 GHz with offset charge (computed for this page)" },
    { label: "Best later Ramsey time", value: "T₂* = 1.48 ± 0.13 ms (Somoroff et al., 2021)" },
  ],
  howToRead: [
    "Start with the first figure and the paragraph around equation 1. The circuit diagram with the small junction, the array and the stray capacitances to ground, and the simplified three-element model, carry the whole idea. Then read the four numbered design conditions, which explain why a chain of junctions can stand in for an inductor; they are short but dense.",
    "Notation: N is the number of Cooper pairs (not the number of array junctions, which the paper writes separately), φ is the phase across the small junction and Φ_ext the applied flux. The paper writes R_Q = ħ/(2e)² ≈ 1 kΩ, while later superinductance papers use h/(2e)² ≈ 6.5 kΩ; the two differ by 2π, so check which one a ratio uses before comparing.",
    "The spectroscopy map and fitted lines (figure 4) are the evidence; the supplement gives both models’ parameters, the array modes and the cryogenic set-up. The Koch, Manucharyan, Devoret and Glazman letter in Physical Review Letters is the theory companion and is worth reading for why inductive shunting changes the meaning of charge.",
  ],
  faq: [
    {
      q: "What does the name fluxonium mean?",
      a: "The circuit’s low-lying states sit in different wells of the cosine potential, and moving between neighbouring wells changes the flux in the loop by one flux quantum. The authors call these fluxon states, and the artificial atom built from them fluxonium.",
    },
    {
      q: "How is fluxonium different from a transmon?",
      a: "Both remove charge sensitivity. The transmon adds a large capacitor so that E_J/E_C is big and charge dependence becomes exponentially small but not zero. Fluxonium adds a large inductor so the island is not isolated at all; the Hamiltonian has no offset-charge term to begin with, and the junction can stay small and strongly non-linear.",
    },
    {
      q: "Why use 43 junctions instead of a coil?",
      a: "The paper reports that the 20 µm chain has an inductance about 10⁴ times the geometric inductance of a wire of the same length. Reaching the roughly 300 nH needed from geometry alone would take a much larger structure, and its stray capacitance would make it resonate low, which is the problem the array avoids.",
    },
    {
      q: "Did the 2009 device have long coherence?",
      a: "No. The paper reports lower bounds of 350 ns, 250 ns and 80 ns from spectroscopic linewidths. Coherence times above 100 µs came in 2019 (Nguyen and colleagues) and a 1.48 ms Ramsey time in 2021 (Somoroff and colleagues), in later devices with different designs and fabrication.",
    },
    {
      q: "Do the array junctions bring the charge problem back?",
      a: "Only through phase slips across them. The paper requires the slip factor e^(−8R_Q/Z_JA) to be small; with Z_JA ≈ 0.5R_Q it is about 1.1 × 10⁻⁷ per junction (computed for this page). Later work by the same group measured coherent phase slips in an array through the dephasing of a fluxonium.",
    },
    {
      q: "Where is fluxonium usually operated?",
      a: "Later experiments use half a flux quantum, where the qubit frequency is lowest and insensitive to flux noise to first order. The 2009 paper measured near zero flux; with its fitted energies the model puts the half-flux transition near 0.33 GHz (computed for this page).",
    },
    {
      q: "Who builds fluxonium qubits now?",
      a: "The papers opened for this page include work with Manucharyan as last author (Nguyen 2019, Somoroff 2021), Bao and colleagues and Wang and colleagues (2022 and 2024), and Ding and colleagues with Oliver as last author (2023). The list is not complete.",
    },
  ],
  relatedAlgorithms: ["randomized-benchmarking", "quantum-error-correction-codes"],
  relatedHardware: ["google-sycamore", "ibm-heron"],
  relatedTerms: ["fluxonium", "josephson-junction", "charge-noise", "anharmonicity", "flux-noise"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "the-transmon-qubit", title: "The Transmon Qubit" },
    { slug: "superconducting-qubits", title: "Superconducting Qubits" },
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
  ],
  relatedPapers: [
    "koch-transmon-charge-insensitive-qubit-2007",
    "blais-cavity-qed-superconducting-circuits-2004",
    "krantz-quantum-engineers-guide-2019",
    "kjaergaard-superconducting-qubits-state-of-play-2020",
    "place-tantalum-transmon-coherence-2021",
  ],
};
