import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumInternet: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A network that shares entanglement",
      p: [
        "A quantum internet is a network that can deliver entanglement between distant nodes on demand, so those nodes can exchange quantum states by teleportation or carry out tasks that need shared entanglement. It does not replace the classical internet: every quantum protocol still needs classical messages, and nearly all data will keep travelling as ordinary bits. The quantum layer adds capabilities that no classical network can offer, such as keys whose secrecy is guaranteed by physics, blind computation on a remote quantum computer, and linking clocks or telescopes with entangled states.",
        "It is not faster-than-light communication. Teleportation and swapping always need a classical message, so nothing useful travels faster than light.",
      ],
    },
    {
      h: "Stages of development",
      p: [
        "Wehner, Elkouss and Hanson (2018) proposed a ladder of stages, each unlocking new applications. The table below follows their outline in our own words.",
      ],
      table: {
        head: ["Stage", "What the network can do", "Example uses"],
        rows: [
          ["Trusted repeater", "End-to-end keys, but intermediate nodes must be trusted", "QKD backbones in use today"],
          ["Prepare and measure", "Send single qubits end to end; receiver measures", "QKD without trusted nodes"],
          ["Entanglement distribution", "Deliver entangled pairs end to end", "Device-independent QKD"],
          ["Quantum memory", "Store qubits while waiting for other operations", "Blind quantum computing, clock synchronisation"],
          ["Few-qubit fault tolerant", "Local error-corrected operations at nodes", "Distributed quantum computing at small scale"],
          ["Quantum computing", "Full quantum computers as nodes", "Distributed and networked quantum computing"],
        ],
        caption: "Adapted from the stage outline in Wehner, Elkouss and Hanson (2018).",
      },
    },
    {
      h: "Building blocks",
      list: [
        "Quantum channels: optical fibre at telecom wavelengths, free-space links, and satellites.",
        "Quantum memories that hold states long enough for heralding and swapping.",
        "Quantum repeaters that extend entanglement past the direct-transmission limit.",
        "Frequency converters that move photons from a qubit's natural wavelength to the low-loss telecom band near 1,550 nm.",
        "A network stack: link layer, network layer and transport protocols adapted to entanglement, which is consumed once used and decays in storage.",
      ],
    },
    {
      h: "Applications that need real entanglement",
      p: [
        "Blind quantum computing lets a client run a computation on a remote quantum server without the server learning the input, output or algorithm. Entangled clocks could improve timekeeping across a network. Very-long-baseline telescopes could, in principle, combine light at separate sites using shared entanglement rather than physically bringing the light together. Distributed quantum computing would link small processors into a bigger one, using teleported gates between modules. All of these are research proposals; the ones beyond QKD have been shown only in small demonstrations (cited from memory).",
      ],
    },
    {
      h: "Where it stands",
      p: [
        "Metropolitan QKD networks and trusted-node backbones operate in several countries. China's Micius satellite (launched 2016) distributed entangled photons to ground stations more than 1,000 km apart in 2017 (cited from memory). Delft demonstrated a three-node network of NV-centre nodes in 2021, and later teleportation between non-neighbouring nodes (cited from memory). Groups in the US, Europe and Asia run testbeds over metropolitan fibre. A network delivering high-fidelity entanglement on demand over intercontinental distances does not yet exist.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Satellite versus fibre over 1,200 km",
      setup: "Fibre loses 0.2 dB/km. Suppose a satellite downlink to two ground stations has a combined loss of 70 dB (an illustrative figure, not a measured one).",
      steps: [
        "Fibre: 1,200 × 0.2 = 240 dB, η = 10⁻²⁴",
        "Satellite: 70 dB, η = 10⁻⁷",
        "Ratio: 10¹⁷ in favour of the satellite",
      ],
      result: "Free-space loss grows roughly with the square of distance, not exponentially, and most of the path is vacuum. That is why satellites are used for the longest links.",
    },
    {
      title: "How long does entanglement wait in memory?",
      setup: "Two nodes 50 km apart. Each attempt needs one round trip of classical signalling at 2 × 10⁸ m/s. Success probability per attempt is 1%.",
      steps: [
        "Round trip: 100 km / (2 × 10⁸ m/s) = 0.5 ms",
        "Expected attempts: 100",
        "Expected waiting time: about 50 ms",
      ],
      result: "Memory coherence must comfortably exceed 50 ms for this link, or the node must multiplex many attempts in parallel.",
    },
    {
      title: "Teleportation is limited by light",
      setup: "Teleport a qubit from Delhi to Chennai, about 1,750 km by straight line. Assume the classical message travels at the speed of light in vacuum.",
      steps: [
        "1.75 × 10⁶ m / 3 × 10⁸ m/s ≈ 5.8 ms",
      ],
      result: "Chennai cannot use the qubit until the two classical bits arrive, at least 5.8 ms later. No information outruns light.",
    },
  ],
  practice: [
    { q: "Does a quantum internet replace the classical internet?", a: "No. It works alongside it and needs classical messages for every protocol." },
    { q: "Why are frequency converters useful?", a: "They move photons from a qubit's natural wavelength to the low-loss telecom band." },
    { q: "What is blind quantum computing?", a: "Running a computation on a remote quantum server without the server learning the input, output or algorithm." },
    { q: "Can teleportation send information faster than light?", a: "No. The receiver needs a classical message before the state is usable." },
    { q: "What is the first stage in the Wehner–Elkouss–Hanson ladder?", a: "Trusted repeater networks." },
  ],
  tryIt: [
    { label: "Quantum Teleportation Lab", href: "/quantum-teleportation-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Photon loss budget calculator", href: "/calculators/photon-loss-budget-calculator" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" },
  ],
  sources: [
    { label: "S. Wehner, D. Elkouss and R. Hanson, “Quantum internet: A vision for the road ahead” (2018)", note: "Stage outline.", href: "/research/wehner-quantum-internet-vision-2018" },
    { label: "H. J. Kimble, “The quantum internet” (2008)", note: "Cited from memory." },
    { label: "J. Yin et al., “Satellite-based entanglement distribution over 1200 kilometers” (2017)", note: "Micius. Cited from memory." },
    { label: "M. Pompili et al., “Realization of a multinode quantum network of remote solid-state qubits” (2021)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
