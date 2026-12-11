export const ENTANGLE_REVIEWED = "December 2026";

export type ESection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "states" | "werner" | "strategies" | "angles" | "marginals" | "three";
};

export type EntangleGuide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: ESection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "A. Einstein, B. Podolsky, N. Rosen, “Can quantum-mechanical description of physical reality be considered complete?” (1935)", note: "The paper that posed the puzzle." },
  { label: "J. S. Bell, “On the Einstein Podolsky Rosen paradox” (1964)", note: "Showed that local hidden variables and quantum mechanics make different predictions.", href: "/people/john-bell" },
  { label: "J. Clauser, M. Horne, A. Shimony, R. Holt, “Proposed experiment to test local hidden-variable theories” (1969)", note: "The CHSH form of Bell’s inequality used in this lab." },
  { label: "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres” (2015)", note: "One of the first experiments to close the main loopholes at once.", href: "/research/hensen-loophole-free-bell-test-2015" },
  { label: "W. K. Wootters, “Entanglement of formation of an arbitrary state of two qubits” (1998)", note: "The concurrence formula used here." },
  { label: "R. Horodecki, P. Horodecki, M. Horodecki, “Violating Bell inequality by mixed spin-1/2 states: necessary and sufficient condition” (1995)", note: "Gives the largest CHSH value for any two-qubit state." },
  { label: "R. F. Werner, “Quantum states with Einstein–Podolsky–Rosen correlations admitting a hidden-variable model” (1989)", note: "Introduced the noisy Bell states used in the depolarising model." },
  { label: "V. Coffman, J. Kundu, W. K. Wootters, “Distributed entanglement” (2000)", note: "The monogamy inequality and the 3-tangle." },
  { label: "W. Dür, G. Vidal, J. I. Cirac, “Three qubits can be entangled in two inequivalent ways” (2000)", note: "Why GHZ and W are different." },
  { label: "A. K. Ekert, “Quantum cryptography based on Bell’s theorem” (1991)", note: "Entanglement-based key distribution.", href: "/research/ekert-quantum-cryptography-bell-1991" },
];

export const guides: EntangleGuide[] = [
  {
    slug: "what-is-entanglement",
    title: "What is quantum entanglement? A test you can do by hand",
    summary: "Entanglement as a precise idea: a joint state that cannot be split into one state per qubit, with a short proof for the Bell state.",
    minutes: 9,
    sections: [
      {
        h: "Start with the opposite: a product state",
        p: [
          "If you have two qubits and each one has its own state, the joint state is a product. Write the first as a|0⟩ + b|1⟩ and the second as c|0⟩ + d|1⟩. Multiplying out, the pair is ac|00⟩ + ad|01⟩ + bc|10⟩ + bd|11⟩. Four amplitudes, but they come from only four numbers, and they are tied together: the amplitude for |00⟩ times the amplitude for |11⟩ always equals the amplitude for |01⟩ times the amplitude for |10⟩, because both products equal abcd.",
          "A product state means each qubit has a state of its own that you can describe without mentioning the other. Measuring one tells you nothing about the other.",
        ],
        formula: ["product state: amplitude(00) × amplitude(11) = amplitude(01) × amplitude(10)"],
      },
      {
        h: "A state that fails the test",
        p: [
          "Take the Bell state (|00⟩ + |11⟩)/√2. Its amplitudes are 1/√2, 0, 0, 1/√2. The product of the |00⟩ and |11⟩ amplitudes is 1/2, but the product of the |01⟩ and |10⟩ amplitudes is 0. They are not equal, so no choice of a, b, c, d can produce this state. It cannot be written as one state for the first qubit times one state for the second.",
          "That is the definition. A pure state of two qubits is entangled exactly when it is not a product. The number that measures how far from a product it is has a name, concurrence, and the lab computes it for you: it is 0 for a product state and 1 for a Bell state.",
        ],
        callout: "The product test above works only for pure states of two qubits. Mixed states, and states of three or more qubits, need more careful tests. The guide on measuring entanglement covers them.",
      },
      {
        h: "The whole is known, the parts are not",
        p: [
          "In a Bell state, the pair is in a single, completely known state. Yet if you look at either qubit alone, you find a perfectly random coin. In the lab, choose the Bell state and open the “How entangled?” tab: the purity of each qubit on its own is 0.5, the lowest possible, while the purity of the pair is 1.",
          "A product state is the reverse: each part is as well known as the whole. This contrast, a fully known pair made of two unknowable halves, is the clearest sign of entanglement.",
        ],
        table: "states",
      },
      {
        h: "What measurements show",
        p: [
          "Measure both halves of Φ+ in the 0/1 basis and the results always match: 00 or 11, each half the time. That alone could be explained by a pair of gloves, one in each box. What gloves cannot explain is what happens when the two people choose other measurement directions. The next guide explains why.",
        ],
      },
      {
        h: "Distance is not the point",
        p: [
          "Entanglement is often described as a link across great distances. The definition above says nothing about distance. Two qubits next to each other on a chip can be entangled, and two photons across a city can be entangled. What matters is that the joint state does not factorise. Distance only makes the experiments more dramatic, because it rules out ordinary communication between the two measurements.",
        ],
      },
      {
        h: "How a pair becomes entangled",
        p: [
          "Entanglement comes from interaction. Start with two qubits in |00⟩, apply a Hadamard gate to the first to make (|0⟩ + |1⟩)/√2 ⊗ |0⟩, then a CNOT gate that flips the second qubit only when the first is 1. The result is the Bell state. You can build it gate by gate in the Circuit Builder.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Build a Bell state gate by gate", href: "/circuit-builder/examples#bell-state" }, { label: "Dictionary: entanglement", href: "/dictionary/entanglement" }],
    faq: [
      { q: "Is every two-qubit state entangled?", a: "No. Product states are not entangled, and the lab includes one. Most random pure states are entangled to some degree." },
      { q: "Can a single qubit be entangled?", a: "Entanglement is a property of a joint state, so it is always between two or more systems. A single qubit can be entangled with others, which is what makes its own state look mixed." },
    ],
    related: ["entanglement-vs-classical-correlation", "measuring-entanglement"],
  },
  {
    slug: "entanglement-vs-classical-correlation",
    title: "Entanglement versus ordinary correlation",
    summary: "A pair of gloves and a Bell pair both always agree in one test. Here is the test where they stop agreeing.",
    minutes: 8,
    sections: [
      {
        h: "The gloves",
        p: [
          "Put a left glove and a right glove into two identical boxes at random, and send the boxes far apart. Whoever opens a box and finds a left glove knows at once that the other box holds the right one. Nothing mysterious: the outcome was fixed when the boxes were packed, and opening a box only reveals it.",
          "In the lab, the state “Classical mix” is exactly this: with probability ½ the pair is |00⟩ and with probability ½ it is |11⟩. If Alice and Bob both measure in the 0/1 basis they always agree, just as with a Bell pair.",
        ],
      },
      {
        h: "Where they differ",
        p: [
          "Now let both choose a different measurement direction, say the plus/minus basis (90° in the lab). For the classical mix, each qubit is simply 0 or 1, so a plus/minus measurement gives a fair coin on each side, and the two coins are unrelated. For the Bell pair, both results are still perfectly matched.",
          "The Bell pair carries correlations that hold in every basis at once, as long as both pick the same one. A pair of pre-packed gloves cannot do that, because a pre-packed value of 0 or 1 says nothing definite about a plus/minus measurement.",
        ],
        table: "angles",
      },
      {
        h: "The practical test",
        p: [
          "Open the lab and set both angles to 0°, with the state on Φ+. Then switch to “Classical mix”. The tables are identical. Now set both angles to 90°. The Bell pair still agrees every time; the mix agrees only half the time, which is no better than chance.",
          "This is why real experiments measure in more than one basis. Seeing agreement in a single basis proves nothing about entanglement.",
        ],
      },
      {
        h: "A common mistake",
        p: [
          "Popular articles often say “measure one particle and the other instantly takes the opposite value”, which describes the gloves just as well. The interesting claim is the one about several measurement choices, and it is the content of Bell’s theorem, covered in the next guide.",
        ],
      },
    ],
    tryIt: [{ label: "Try both states in the lab", href: "/entanglement-visualizer" }, { label: "Myth: entanglement is just correlation", href: "/myths/entanglement-is-just-classical-correlation" }],
    faq: [
      { q: "If a classical mix mimics one basis, how do we know the world is not secretly a mix?", a: "That is exactly the question Bell’s theorem answers. It shows that no mix of fixed, local values can reproduce all the predicted statistics, and experiments find the quantum statistics." },
      { q: "Is the classical mix a quantum state?", a: "Yes, it is a valid mixed state. It has no entanglement, and the lab reports a concurrence of 0 for it." },
    ],
    related: ["bell-inequality-and-chsh", "what-is-entanglement"],
  },
  {
    slug: "bell-inequality-and-chsh",
    title: "Bell’s theorem and the CHSH test, step by step",
    summary: "Why any theory with fixed local values obeys S ≤ 2, how quantum mechanics reaches 2√2, and what experiments have found.",
    minutes: 11,
    sections: [
      {
        h: "The setup",
        p: [
          "Alice and Bob share a pair of particles and are far apart. Each has two measurement settings and each measurement returns +1 or −1. Alice’s settings are a and a′, Bob’s are b and b′. Over many rounds they compare results and compute correlations: E(a,b) is the average of Alice’s result times Bob’s result when they used a and b.",
          "The CHSH quantity combines four of these averages. It is named after Clauser, Horne, Shimony and Holt, who wrote it down in 1969.",
        ],
        formula: ["S = E(a,b) + E(a,b′) + E(a′,b) − E(a′,b′)"],
      },
      {
        h: "The classical bound",
        p: [
          "Suppose each pair carries hidden instructions: fixed values A, A′ for Alice’s two settings and B, B′ for Bob’s, each ±1, decided at the source. Then for that pair, the four products combine to A(B + B′) + A′(B − B′). Since B and B′ are each ±1, either B + B′ is 0 or B − B′ is 0, and the other is ±2. So the whole expression is exactly +2 or −2 for every pair.",
          "Averaging over any mix of pairs, and even over random choices of the hidden values, cannot push the average past 2 in size. The bound |S| ≤ 2 holds for any local hidden-variable model. The table shows all sixteen fixed strategies and their S values: none beats 2.",
        ],
        table: "strategies",
      },
      {
        h: "What quantum mechanics predicts",
        p: [
          "For the Bell state Φ+, the correlation when Alice and Bob measure at angles a and b is E = cos(a − b). Choose a = 0°, a′ = 90°, b = 45°, b′ = −45°. Three of the correlations are cos 45° ≈ 0.707 and the fourth is cos 135° ≈ −0.707, which enters with a minus sign. The sum is 4 × 0.707 = 2√2 ≈ 2.828.",
          "That is above 2. No assignment of fixed local values can match it. Boris Tsirelson showed in 1980 that 2√2 is the most that quantum mechanics itself allows, so the lab’s scale marks both limits.",
        ],
      },
      {
        h: "What the experiments found",
        list: [
          "Early tests in the 1970s and 1980s, including work by Alain Aspect and colleagues, measured values above 2 using photon pairs.",
          "Those experiments left loopholes: for example the detectors might catch only a biased subset of pairs, or the settings might have been chosen before a signal could travel between the stations. Later experiments closed these gaps.",
          "In 2015, groups in Delft, Vienna and at NIST each reported experiments that closed the main loopholes together. The Delft experiment used electron spins in diamond about 1.3 kilometres apart.",
          "The 2022 Nobel Prize in Physics went to Alain Aspect, John Clauser and Anton Zeilinger for experiments with entangled photons and the establishment of the violation of Bell inequalities.",
        ],
      },
      {
        h: "What it means and does not mean",
        p: [
          "A violation shows that the results cannot come from fixed local values. It does not show that signals travel faster than light, and it does not let anyone send a message. The next but one guide explains why. Physicists differ on which assumption to give up: locality, the idea that settings can be chosen freely, or the assumption that measurements have single definite outcomes. Each interpretation of quantum mechanics answers differently, and the experiment alone does not choose between them.",
        ],
        callout: "Check the details of each experiment before quoting them. The reference list on this page links to the primary papers.",
      },
      {
        h: "Using the lab",
        list: [
          "Open the Bell test tab and press “Textbook settings”. S is 2.83 for Φ+.",
          "Press “All the same”. S falls to 2 or below.",
          "Switch the state to the classical mix and use “Best settings for this state”. The best S is exactly 2.",
        ],
      },
    ],
    tryIt: [{ label: "Run a Bell test in the lab", href: "/entanglement-visualizer" }, { label: "CHSH calculator", href: "/calculators/chsh-bell-test-calculator" }, { label: "Dictionary: Bell inequality", href: "/dictionary/bell-inequality" }],
    faq: [
      { q: "Does a Bell violation prove faster-than-light influence?", a: "No. It rules out local hidden-variable models. It cannot be used to send a message." },
      { q: "Why do real experiments report S with an error bar?", a: "Each correlation is estimated from a finite number of rounds, so S has statistical uncertainty. The Bell test tab shows this by sampling." },
    ],
    related: ["chsh-game", "no-faster-than-light-messages"],
  },
  {
    slug: "chsh-game",
    title: "The CHSH game: winning more than classical players can",
    summary: "The same physics as the Bell test, told as a game with a 75 percent classical ceiling and an 85.4 percent quantum score.",
    minutes: 7,
    sections: [
      {
        h: "The rules",
        p: [
          "A referee picks two random bits, x and y, and sends x to Alice and y to Bob. They may agree on a strategy beforehand but cannot communicate once the round starts. Alice replies with a bit a and Bob with a bit b. They win if a XOR b equals x AND y.",
          "Put plainly: if either received a 0, they must give the same answer. If both received a 1, they must give different answers.",
        ],
      },
      {
        h: "Why classical players cannot do better than 75 percent",
        p: [
          "A classical strategy can be taken as deterministic, because shared randomness only mixes deterministic strategies and cannot beat the best of them. A deterministic strategy is a pair of rules: what Alice answers for x = 0 and x = 1, and what Bob answers for y = 0 and y = 1. That gives 2 × 2 × 2 × 2 = 16 strategies. The table in the previous guide lists them.",
          "No strategy wins all four input combinations: satisfying the three “same answer” cases forces the fourth to also be “same”, but it must be “different”. The best strategies win three of the four input pairs, so at most 3/4 of the rounds with random inputs.",
        ],
      },
      {
        h: "The quantum strategy",
        p: [
          "Alice and Bob share a Bell pair. Alice measures at 0° if she gets x = 0 and at 90° if x = 1. Bob measures at 45° if y = 0 and at −45° if y = 1. They convert +1 to bit 0 and −1 to bit 1. Each of the four input combinations is then won with probability cos²(π/8) ≈ 85.4 percent.",
          "Link back to the Bell test: the win probability of the game equals 1/2 + S/8, so S = 2√2 gives 1/2 + 0.3536 = 0.8536. A classical S of at most 2 gives 3/4.",
        ],
        formula: ["win probability = 1/2 + S/8", "classical: S ≤ 2 → 75%", "quantum: S = 2√2 → cos²(π/8) ≈ 85.36%"],
      },
      {
        h: "Playing it in the lab",
        list: [
          "Open the CHSH game tab with Φ+ and no noise. Choose the quantum strategy and play 10,000 rounds. The win rate lands near 85 percent.",
          "Choose “Classical: always answer 0”. The win rate is near 75 percent.",
          "Raise the depolarising noise until the quantum win rate drops below 75 percent. This happens when v falls below 1/√2, the same threshold as the Bell violation.",
        ],
      },
      {
        h: "Why this version matters",
        p: [
          "Framing it as a game removes the physics from the statement: the claim is purely about winning rates, so any reader can see that shared entanglement gives a strictly better outcome than shared classical randomness. The same idea appears in cryptography, where the winning rate in a game like this can certify that devices are behaving quantumly, even if you do not trust them.",
        ],
      },
    ],
    tryIt: [{ label: "Play the game in the lab", href: "/entanglement-visualizer" }],
    faq: [
      { q: "Could the players cheat by sending a signal?", a: "If they could communicate they could win every round, which is why the game forbids it. The quantum advantage holds with no communication at all." },
      { q: "Is 85.4 percent the best possible?", a: "Yes for quantum mechanics: it is Tsirelson’s bound. Hypothetical theories with stronger correlations could win more, but no one has found evidence for them." },
    ],
    related: ["bell-inequality-and-chsh", "making-and-using-entanglement"],
  },
  {
    slug: "no-faster-than-light-messages",
    title: "Why entanglement cannot send messages faster than light",
    summary: "What Bob sees on his own never changes with Alice’s choice. The pattern appears only when they compare notes by ordinary means.",
    minutes: 6,
    sections: [
      {
        h: "The tempting idea",
        p: [
          "If Alice’s choice of measurement seems to affect Bob’s result instantly, could she encode a message in her choice? She cannot, and the lab shows why in one table.",
        ],
      },
      {
        h: "Bob’s results look the same whatever Alice does",
        p: [
          "The table lists the chance that Alice sees +1 for a Bell pair, for several choices of Bob’s angle. It is 50 percent every time. Bob’s own chance is also 50 percent for every angle Alice chooses. Neither person’s results, taken alone, depend on what the other did.",
        ],
        table: "marginals",
      },
      {
        h: "The correlation lives in the comparison",
        p: [
          "The correlation between their lists is real, but you can only see it by putting the two lists side by side. That requires sending one list to the other person by a normal channel, which travels no faster than light. Until then, each person holds a random string.",
          "Physicists call this the no-signalling property. It is built into quantum mechanics: the reduced state of Bob’s qubit does not depend on what Alice measures.",
        ],
        callout: "The Measure tab shows both people’s own +1 rates beside the joint table. The own rates stay at 50 percent as you move the sliders. Only the joint table changes.",
      },
      {
        h: "Why Bell violations still matter",
        p: [
          "A Bell violation rules out local hidden-variable explanations, but because of no-signalling it cannot be used to communicate. The two facts are compatible: correlations stronger than any local model, with no ability to transmit information.",
        ],
      },
      {
        h: "What entanglement does allow",
        list: [
          "Teleportation: transferring an unknown qubit state, but only with two classical bits sent by ordinary means.",
          "Superdense coding: sending two classical bits by physically sending one qubit, when a pair is shared in advance.",
          "Key distribution that is secure because an eavesdropper’s measurements disturb the correlations.",
        ],
      },
    ],
    tryIt: [{ label: "Watch the single-party rates in the lab", href: "/entanglement-visualizer" }, { label: "Myth: entanglement sends messages instantly", href: "/myths/entanglement-faster-than-light-messages" }, { label: "Teleportation lesson", href: "/learn/quantum-teleportation-lesson" }],
    faq: [
      { q: "What if Alice could force her result to be +1?", a: "She cannot. Her result is random. Controlling only her setting is not enough to steer Bob’s statistics." },
      { q: "Does relativity forbid entanglement?", a: "No. Entanglement fits within relativity because no usable signal is sent." },
    ],
    related: ["bell-inequality-and-chsh", "making-and-using-entanglement"],
  },
  {
    slug: "ghz-w-states-and-monogamy",
    title: "Three qubits: GHZ, W and the monogamy of entanglement",
    summary: "Two kinds of three-way entanglement that behave very differently when you lose a qubit or measure one.",
    minutes: 9,
    sections: [
      {
        h: "Two states, two behaviours",
        p: [
          "With three qubits there are two genuinely different kinds of entanglement that cannot be converted into one another by local operations assisted by classical communication, as shown by Dür, Vidal and Cirac in 2000. Their representatives are the GHZ state, (|000⟩ + |111⟩)/√2, named for Greenberger, Horne and Zeilinger, and the W state, (|001⟩ + |010⟩ + |100⟩)/√3.",
          "The Three qubits tab compares them directly. The numbers in the table are computed by the same code.",
        ],
        table: "three",
      },
      {
        h: "Lose a qubit",
        p: [
          "Throw one qubit of the GHZ state away, which in practice means it is lost to the environment. The remaining two are left in the classical mix ½|00⟩⟨00| + ½|11⟩⟨11| with no entanglement at all. The entire GHZ entanglement was in the three-way link, and it is gone.",
          "Throw away one qubit of the W state and the remaining two still have a concurrence of 2/3. W entanglement is spread across pairs and survives the loss. That is why W-type states are considered more robust against particle loss.",
        ],
      },
      {
        h: "Measure a qubit",
        p: [
          "Measure one GHZ qubit in the 0/1 basis and the other two collapse to |00⟩ or |11⟩: a product state. Measure it in the plus/minus basis and the other two end up in a Bell state with full entanglement. So the entanglement is destroyed or kept depending on how you look, an effect sometimes called entanglement being “localised”.",
          "For the W state, a 0/1 measurement gives a Bell-type pair with probability 2/3 and a product state with probability 1/3. A plus/minus measurement leaves partial entanglement either way.",
        ],
      },
      {
        h: "Monogamy",
        p: [
          "A qubit cannot be maximally entangled with two different partners at once. If A and B form a Bell pair, then C cannot be entangled with either, and the table’s last row shows exactly that: the pair concurrence for A–C is 0.",
          "Coffman, Kundu and Wootters made this exact in 2000. The entanglement between one qubit and the rest of the system, written as the squared concurrence C², is at least the sum of the squared concurrences with each other qubit separately. The leftover is the 3-tangle: 1 for GHZ and 0 for W, with the table above computed from these formulas.",
        ],
        formula: ["C²(A | BC) ≥ C²(AB) + C²(AC)", "3-tangle = C²(A | BC) − C²(AB) − C²(AC)"],
      },
      {
        h: "Why monogamy matters",
        list: [
          "It limits what an eavesdropper can know in quantum key distribution: the more strongly Alice and Bob are entangled, the less any third party can be.",
          "It shapes the design of error-correcting codes, where information is spread across many qubits.",
          "It has been used as an analogy in discussions of black-hole physics, though that is a research topic and not settled.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Three qubits tab", href: "/entanglement-visualizer" }, { label: "Build a GHZ state", href: "/circuit-builder/examples#ghz-state" }],
    faq: [
      { q: "Which is better, GHZ or W?", a: "Neither. GHZ is better for tests of strong non-classical behaviour and some sensing tasks. W is more resilient to losing a particle. The best choice depends on the task." },
      { q: "How many types of entanglement exist for four qubits?", a: "More than two, and the classification grows quickly with the number of qubits." },
    ],
    related: ["measuring-entanglement", "making-and-using-entanglement"],
  },
  {
    slug: "measuring-entanglement",
    title: "How entangled is it? Concurrence, ebits, purity and noise",
    summary: "The numbers the lab reports, how they are computed, and why a noisy state can be entangled without ever violating CHSH.",
    minutes: 10,
    sections: [
      {
        h: "Concurrence",
        p: [
          "Wootters showed in 1998 that for any state of two qubits, pure or mixed, a single number called concurrence tells you how entangled it is. It ranges from 0 for a separable state to 1 for a maximally entangled one, and the state is entangled exactly when it is above 0. For the partly entangled state cos α|00⟩ + sin α|11⟩, the concurrence is sin 2α. The lab checks this against a numerical calculation.",
        ],
      },
      {
        h: "Ebits",
        p: [
          "The “entanglement of formation” converts concurrence into ebits, the number of Bell pairs needed to make the state by local operations. It is 1 ebit for a Bell state and 0 for a product. The conversion uses the binary entropy function and is exact for two qubits.",
        ],
      },
      {
        h: "Purity",
        p: [
          "Purity is the sum of the squared probabilities in the eigenbasis: 1 for a pure state, 1/2 for a single qubit that is completely random, 1/4 for two qubits that are completely random. For a pure two-qubit state, the purity of one qubit by itself tells you the entanglement, since the whole is pure and any impurity of a part must come from entanglement with the rest.",
        ],
      },
      {
        h: "Noise: two ways to lose it",
        p: [
          "Real entangled pairs are never perfect. Two simple models in the lab capture different failures. Depolarising noise mixes the Bell state with random noise, controlled by a visibility v between 0 and 1. Dephasing of one qubit destroys the phase relationship but leaves the 0/1 correlations intact, controlled by a coherence γ.",
          "The table lists values for a depolarised Bell state. The entanglement exists while v exceeds 1/3, the concurrence being (3v − 1)/2. The largest CHSH value is 2√2·v, which exceeds 2 only when v is above 1/√2, about 0.707. Between 1/3 and 0.707 the state is entangled, but no CHSH test can reveal it.",
        ],
        table: "werner",
      },
      {
        h: "What this tells us",
        list: [
          "A CHSH test is a sufficient test for entanglement, not a necessary one. Failing it proves nothing.",
          "Experiments typically certify entanglement more easily by measuring the fidelity with a Bell state: for two qubits, a fidelity above 1/2 with a maximally entangled state proves entanglement. For the depolarised Bell state the fidelity is (1 + 3v)/4, which passes 1/2 exactly at v = 1/3.",
          "Dephasing behaves differently: the CHSH ceiling for a dephased Bell state is 2√(1 + γ²), above 2 for any γ above 0, so in that model a Bell test can reveal even small amounts of entanglement.",
        ],
      },
      {
        h: "Time",
        p: [
          "If coherence decays as e^(−t/T), the depolarising thresholds correspond to t = 0.35 T for losing the CHSH violation and t = 1.10 T for losing entanglement altogether. This is a toy model, and real devices decay in more complicated ways, but it explains why experiments race against the clock.",
        ],
        callout: "Concurrence here is computed by numerically finding eigenvalues of a four-by-four matrix. Values below 0.00001 are shown as exactly 0.",
      },
    ],
    tryIt: [{ label: "Slide the noise in the lab", href: "/entanglement-visualizer" }, { label: "Two-qubit entanglement calculator", href: "/calculators/two-qubit-entanglement-calculator" }, { label: "Dictionary: decoherence", href: "/dictionary/decoherence" }],
    faq: [
      { q: "Can entanglement disappear suddenly?", a: "Yes. For some noise models entanglement reaches exactly zero at a finite time, even while the coherence is still decaying smoothly. The depolarising model shows this at v = 1/3." },
      { q: "Is more entanglement always better?", a: "Not necessarily. Many algorithms use only a modest amount, and too much entanglement between the wrong qubits can make classical simulation of a circuit harder, which is a separate question from usefulness." },
    ],
    related: ["what-is-entanglement", "ghz-w-states-and-monogamy"],
  },
  {
    slug: "making-and-using-entanglement",
    title: "Making and using entanglement: from Bell pairs to quantum networks",
    summary: "How entangled pairs are produced, what they are used for, and why they are so fragile.",
    minutes: 8,
    sections: [
      {
        h: "How pairs are made",
        list: [
          "Gates: in a quantum computer, a Hadamard followed by a CNOT, or a native two-qubit gate on the hardware, creates a Bell pair from two qubits.",
          "Photons: a nonlinear crystal can convert one photon into a pair whose properties are entangled, a process called spontaneous parametric down-conversion. Many Bell-test experiments use it.",
          "Ions and atoms: shared motion or controlled interactions entangle trapped ions and neutral atoms.",
          "Solid-state spins: electron spins in diamond can be entangled through photons they emit, which was done in the 2015 Delft experiment.",
        ],
      },
      {
        h: "What entanglement is used for",
        list: [
          "Quantum teleportation: transferring an unknown qubit state with a shared pair and two classical bits.",
          "Superdense coding: two classical bits per transmitted qubit, with a pair prepared in advance.",
          "Quantum key distribution: Artur Ekert proposed in 1991 a scheme in which a Bell violation certifies that no eavesdropper has learned the key.",
          "Entanglement swapping: if A is entangled with B and C with D, a joint measurement on B and C entangles A and D, which extends entanglement through a chain. This is the idea behind quantum repeaters.",
          "Error correction: logical qubits are highly entangled states of many physical qubits.",
          "Algorithms: entanglement between qubits is present in the intermediate states of most known quantum algorithms.",
        ],
      },
      {
        h: "Why it is hard to keep",
        p: [
          "Every interaction with the environment can entangle a qubit with something else, which, by monogamy, takes entanglement away from the intended partner. This is decoherence. The noise models in the lab are the simplest versions, and the Measures tab shows how fast they can erase the useful part.",
          "For photons, loss in fibre is the main problem: the longer the fibre the fewer pairs arrive. That is why networks need repeaters or satellites, and why much current research is on memories that can hold entanglement while a chain is built.",
        ],
      },
      {
        h: "What to try in the builder",
        list: [
          "Teleportation: the three-qubit example in the Circuit Builder uses a Bell pair as the resource.",
          "Superdense coding: the Circuit Builder example sends two bits with one qubit.",
          "GHZ: add noise in the Circuit Builder’s shots tab and watch the wrong outcomes appear.",
        ],
      },
      {
        h: "Where the research stands",
        p: [
          "Entanglement has been demonstrated across many platforms and distances, and small networks of entangled nodes exist in laboratories. Large-scale, practical quantum networks are still a research goal. Check recent literature and news for current records, since claims in this area change quickly.",
        ],
      },
    ],
    tryIt: [{ label: "Open the Entanglement Lab", href: "/entanglement-visualizer" }, { label: "Teleportation in the Circuit Builder", href: "/circuit-builder/examples#quantum-teleportation" }, { label: "Superdense coding", href: "/circuit-builder/examples#superdense-coding" }, { label: "Dictionary: entanglement swapping", href: "/dictionary/entanglement-swapping" }, { label: "Networking lesson", href: "/learn/quantum-networking-fundamentals" }],
    faq: [
      { q: "Does using up entanglement destroy it?", a: "In teleportation and superdense coding the pair is consumed. It is a resource, spent when used." },
      { q: "Can entanglement be stored?", a: "Yes, in quantum memories, but only for a limited time that depends on the platform and its coherence." },
    ],
    related: ["no-faster-than-light-messages", "ghz-w-states-and-monogamy"],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
