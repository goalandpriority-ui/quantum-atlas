import type { DeepProfile } from "../deepTypes";

export const aliceBob: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Cat qubits: protecting against one kind of error by design",
      body: [
        "Quantum errors come in two main kinds: bit flips, where a 0 becomes a 1, and phase flips, which change the relative sign of a superposition. Standard error-correcting codes have to protect against both at once, which is part of why they need so many qubits. Alice & Bob builds superconducting 'cat qubits', named after Schrödinger's cat, that use an active stabilisation mechanism to suppress bit-flip errors by design, according to an R&D World article from December 2024.",
        "If bit flips are suppressed in hardware, the error-correcting code only has to handle phase flips, which the article says simplifies error correction from a two-dimensional problem to a one-dimensional one and reduces resource demands. The article does not compare the overhead with the surface code or give numbers, so the size of the saving is a claim to be tested, not a measured figure.",
      ],
    },
    {
      heading: "The five-milestone roadmap",
      body: [
        "Alice & Bob's roadmap, as described in the same article, has five milestones named after elements:",
      ],
      bullets: [
        "Boson series (completed 2024): a reproducible cat qubit that stores quantum information with fewer bit-flip errors.",
        "Helium series (in development): the first error-corrected logical qubit operating below the error-correction threshold.",
        "Lithium series (upcoming): systems with multiple logical qubits and the first error-corrected logical gate.",
        "Beryllium series (designed): a universal set of logical gates using magic-state factories and live error correction.",
        "Graphene series: 100 high-fidelity logical qubits, at 99.9999 percent fidelity (what the company calls 'six nines'), early industrial quantum advantage and HPC integration, with a fault-tolerant computer targeted by 2030.",
      ],
    },
    {
      heading: "What is and is not stated",
      body: [
        "Of the five milestones, only the first carries a completion year, 2024, in the article; the others have no dates except the overall 2030 target for fault tolerance. The article does not give the number of physical qubits needed for the graphene series, the physical error rates assumed, or the funding. A reader should therefore treat 100 logical qubits by 2030 as an ambition whose feasibility depends on numbers the company has not published in that article.",
        "Search results for 2025 show that the company announced a €100 million Series B in January 2025 led by Future French Champions, AVP and Bpifrance, and TechCrunch reported it as a $104 million raise with a claim that cat-qubit computers would be ready by 2030. I did not open those articles, so treat the amount and investors as reported by those outlets and check the original announcement.",
      ],
    },
    {
      heading: "What to watch",
      body: [],
      bullets: [
        "Does the Helium series show a logical qubit below threshold, and is the logical error rate published?",
        "Do the bit-flip suppression numbers hold as cat qubits are scaled to many coupled qubits?",
        "Does the company publish physical-qubit counts and error rates behind the 100-logical-qubit target?",
        "Do independent groups reproduce cat-qubit stabilisation results?",
      ],
    },
  ],
  refs: [
    { title: "Alice & Bob outlines roadmap to 100 logical qubits by 2030", url: "https://www.rdworldonline.com/alice-bob-outlines-roadmap-to-100-logical-qubits-by-2030/", publisher: "R&D World (December 5, 2024)", note: "Source for the cat-qubit principle and the five-milestone roadmap." },
    { title: "Alice&Bob raises $104M, says quantum computers based on cat qubits will be ready by 2030", url: "https://techcrunch.com/2025/01/28/alicebob-raises-104m-says-quantum-computers-based-on-cat-qubits-will-be-ready-by-2030", publisher: "TechCrunch", note: "Referenced by its headline; I did not open it." },
    { title: "Alice & Bob closes €100 million Series B", url: "https://thequantuminsider.com/2025/01/28/alice-bob-closes-e100-million-series-b-led-by-future-french-champions-ffc-avp-and-bpifrance/", publisher: "The Quantum Insider", note: "Referenced by its headline; I did not open it." },
  ],
};
