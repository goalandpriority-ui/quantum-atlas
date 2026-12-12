import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const trustedNode: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Relaying keys by hand-off",
      p: [
        "A trusted node is a secure station in a quantum key distribution (QKD) network that lets keys travel further than one QKD link can reach. Each pair of neighbouring stations runs QKD over a short link and gets its own key. To send a key K from one end to the other, the first station encrypts K with the first link key and sends it to the next station, which decrypts it, re-encrypts it with the next link key, and passes it on. The end users receive K, but every station along the way also saw K in the clear.",
        "So security no longer rests on physics alone. It rests on QKD for each link plus physical and operational security for every station. If one station is compromised, every key that passed through it is exposed.",
      ],
      formula: [
        "link keys k₁, k₂, …, kₙ  (from QKD on each hop)",
        "hop i sends:  K ⊕ kᵢ",
        "station i reads:  (K ⊕ kᵢ) ⊕ kᵢ = K",
      ],
    },
    {
      h: "Why networks use them anyway",
      p: [
        "Fibre loss limits direct QKD to a few hundred kilometres, and quantum repeaters are not ready. Trusted nodes are the only way to run QKD over national distances today. China's network is the best-known example: Chen and colleagues (2021) describe a fibre network of more than 2,000 km, built from more than 700 fibre QKD links on a trusted-relay structure and joined by two satellite-to-ground links, serving users up to 4,600 km apart. Satellites can also act as trusted nodes: a satellite that does QKD with two ground stations can combine the two keys and let them share one, but the satellite knows that key too.",
      ],
    },
    {
      h: "Trusted node versus repeater",
      table: {
        head: ["Property", "Trusted node", "Quantum repeater"],
        rows: [
          ["Key visible at intermediate station?", "Yes", "No"],
          ["Needs quantum memory?", "No", "Yes"],
          ["Available today?", "Yes", "Lab demonstrations only"],
          ["Security assumption", "QKD links + every station is secure", "QKD end to end"],
          ["Key rate", "Limited by the weakest hop", "Limited by memory, swapping and purification"],
        ],
      },
    },
    {
      h: "Reducing the trust needed",
      list: [
        "Measurement-device-independent QKD: the middle node is untrusted, but only one hop of distance is gained.",
        "Twin-field QKD: an untrusted middle node and better scaling with distance.",
        "Multiple disjoint paths: split the key into shares sent over separate routes, so an attacker must compromise one node on every route.",
        "Hybrid with post-quantum cryptography: encrypt end to end with a PQC key as well, so a compromised node alone is not enough.",
      ],
    },
    {
      h: "Critiques",
      p: [
        "A 2024 joint position paper from the French, German, Dutch and Swedish security authorities points out that long fibre QKD links need trusted nodes, so end-to-end security cannot be achieved over long distances, and that satellites act as trusted nodes in most current systems. It adds that QKD has very large life-cycle costs and still lacks recognised evaluation methods, and it gives priority to migrating to post-quantum cryptography. The UK NCSC likewise does not support QKD for government or military use. Supporters argue that the stations are easier to guard than the whole fibre route, and that combining QKD with classical encryption gives defence in depth.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Relaying a 4-bit key",
      setup: "End-to-end key K = 1011. Link keys k₁ = 0110 and k₂ = 1100 for two hops through one trusted node.",
      steps: [
        "Alice sends K ⊕ k₁ = 1011 ⊕ 0110 = 1101",
        "Node decrypts: 1101 ⊕ 0110 = 1011 (it now knows K)",
        "Node sends K ⊕ k₂ = 1011 ⊕ 1100 = 0111",
        "Bob decrypts: 0111 ⊕ 1100 = 1011",
      ],
      result: "Bob has K, and so does the node. An eavesdropper on either fibre sees only one-time-pad ciphertext.",
    },
    {
      title: "Risk from many stations",
      setup: "A route has 12 trusted nodes. Each has an independent 1% chance of being compromised over the key's lifetime.",
      steps: [
        "Chance no node is compromised: 0.99¹² ≈ 0.886",
        "Chance the key is exposed: 1 − 0.886 ≈ 11.4%",
      ],
      result: "Risk grows with the number of stations. A long backbone needs very strong physical security at every site.",
    },
    {
      title: "Splitting across two routes",
      setup: "Same 1% per node. Split K into two shares sent over two disjoint routes of 6 nodes each; both shares are needed.",
      steps: [
        "Route exposed: 1 − 0.99⁶ ≈ 5.85%",
        "Both routes exposed: 0.0585² ≈ 0.34%",
      ],
      result: "Splitting reduces the risk from about 11% to about 0.3%, assuming the routes are independent.",
    },
    {
      title: "Key rate through a chain",
      setup: "Three hops with key rates 10, 4 and 8 kbit/s.",
      steps: [
        "Each end-to-end key bit consumes one bit of link key on every hop",
        "End-to-end rate ≤ minimum = 4 kbit/s",
      ],
      result: "The slowest hop sets the rate, which is why backbones are designed with roughly equal link lengths.",
    },
  ],
  practice: [
    { q: "Does a trusted node learn the end-to-end key?", a: "Yes. It decrypts and re-encrypts the key." },
    { q: "Why are trusted nodes used if they weaken security?", a: "Repeaters are not ready, and direct QKD is limited to a few hundred kilometres." },
    { q: "What limits the end-to-end key rate?", a: "The slowest hop." },
    { q: "Name one way to reduce the trust placed in a single node.", a: "Split the key over disjoint paths, use MDI or twin-field QKD, or add end-to-end PQC encryption." },
    { q: "With 5 nodes each 2% likely to be compromised, what is the exposure probability?", a: "1 − 0.98⁵ ≈ 9.6%." },
  ],
  tryIt: [
    { label: "QKD key rate vs distance calculator", href: "/calculators/qkd-key-rate-distance-calculator" },
    { label: "BB84 Quantum Key Lab", href: "/bb84-quantum-key-lab" },
    { label: "Dictionary: quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "Dictionary: quantum repeater", href: "/dictionary/quantum-repeater" },
  ],
  sources: [
    { label: "Y.-A. Chen et al., “An integrated space-to-ground quantum communication network over 4,600 kilometres”, Nature 589, 214–219 (2021), RePEc record", note: "Opened 12 Dec 2026. A fibre network of more than 2,000 km with more than 700 fibre QKD links, built on a trusted-relay structure and joined by two satellite-to-ground links, serving users up to 4,600 km apart.", href: "https://ideas.repec.org/a/nat/nature/v589y2021i7841d10.1038_s41586-020-03093-8.html" },
    { label: "ANSSI, BSI, NLNCSA and the Swedish Armed Forces, “Position paper on quantum key distribution” (2024)", note: "Opened 12 Dec 2026. Long fibre QKD needs trusted nodes, so end-to-end security cannot be achieved over long distances; satellites act as trusted nodes in most current systems; QKD carries very large life-cycle costs and still lacks recognised evaluation methods; the priority should be migrating to post-quantum cryptography, in hybrid solutions where needed.", href: "https://cyber.gouv.fr/en/publications/jointly-led-international-publications/position-paper-on-quantum-key-distribution/" },
    { label: "UK National Cyber Security Centre, “Quantum security technologies” (white paper)", note: "Opened 12 Dec 2026. The NCSC will not support QKD for government or military use and recommends post-quantum cryptography as the primary mitigation; it notes that QKD provides no authentication and needs specialised hardware.", href: "https://www.ncsc.gov.uk/whitepaper/quantum-security-technologies" },
    { label: "J. Yin et al., “Satellite-based entanglement distribution over 1200 kilometers”, arXiv:1707.01339 (Science 356, 1140–1144, 2017)", note: "Opened 12 Dec 2026. Entangled photon pairs sent by two satellite-to-ground downlinks to two locations 1,203 km apart.", href: "https://arxiv.org/abs/1707.01339" },
    { label: "S. Wehner, D. Elkouss and R. Hanson, “Quantum internet: A vision for the road ahead” (2018)", note: "Trusted-repeater stage.", href: "/research/wehner-quantum-internet-vision-2018" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
