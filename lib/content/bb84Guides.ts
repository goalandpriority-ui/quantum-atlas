export const BB84_REVIEWED = "December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "encoding" | "outcomes" | "qber" | "evade" | "rate" | "worked" | "budget";
};

export type BB84Guide = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  sections: BSection[];
  tryIt: { label: string; href: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const references: { label: string; note: string; href?: string }[] = [
  { label: "C. H. Bennett and G. Brassard, “Quantum cryptography: public key distribution and coin tossing” (1984)", note: "The paper that introduced the protocol, presented at a conference in Bangalore." },
  { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (2000)", note: "The security proof behind the 1 − 2h(Q) key fraction and the roughly 11 percent limit.", href: "/research/shor-preskill-bb84-security-proof-2000" },
  { label: "A. K. Ekert, “Quantum cryptography based on Bell’s theorem” (1991)", note: "A different protocol that uses entangled pairs.", href: "/research/ekert-quantum-cryptography-bell-1991" },
  { label: "Algorithm page: BB84 protocol", note: "A shorter overview on this site.", href: "/algorithms/bb84-protocol" },
  { label: "Lesson: quantum cryptography", note: "A gentle introduction on this site.", href: "/learn/quantum-cryptography-lesson" },
];

export const guides: BB84Guide[] = [
  {
    slug: "what-is-bb84",
    title: "What is BB84? Quantum key distribution in plain steps",
    summary: "How two people can agree a secret key by sending single photons, and what makes it different from ordinary encryption.",
    minutes: 8,
    sections: [
      {
        h: "The problem it solves",
        p: [
          "Two people, Alice and Bob, want a shared random key so they can encrypt messages. Sending the key over an ordinary channel lets anyone copy it without leaving a trace. BB84, proposed by Charles Bennett and Gilles Brassard in 1984, uses a property of quantum states: measuring them can disturb them. A listener who copies the key therefore leaves evidence that Alice and Bob can detect.",
          "BB84 does not send a message. It produces a random key, which is then used with an ordinary cipher such as a one-time pad or a standard symmetric cipher.",
        ],
      },
      {
        h: "The steps",
        list: [
          "Alice picks a random bit and a random basis (+ or ×) for each photon and sends it to Bob.",
          "Bob picks a random basis for each photon and measures.",
          "Over an ordinary public channel, they announce their bases (not their bits) and keep only the positions where the bases matched. This is called sifting.",
          "They publicly compare a random sample of the sifted bits to estimate the error rate. If it is too high, they abort.",
          "They correct the remaining errors and shrink the key (privacy amplification) so that any partial knowledge Eve has is removed.",
        ],
        callout: "The public channel must be authenticated. Otherwise an attacker could pose as Bob to Alice and as Alice to Bob. BB84 needs a small pre-shared secret for that, which is why it is described as key growing and not key creation from nothing.",
      },
      {
        h: "The four states",
        p: ["Alice uses two bases. In each, the two states stand for 0 and 1. The two bases are chosen so that a measurement in the wrong basis gives a completely random result."],
        table: "encoding",
      },
    ],
    tryIt: [{ label: "Protocol tab: run the whole thing", href: "/bb84-quantum-key-lab" }, { label: "Algorithm page: BB84", href: "/algorithms/bb84-protocol" }],
    faq: [
      { q: "Does BB84 send my message through photons?", a: "No. It produces a shared random key. The message is encrypted with that key and sent over any ordinary channel." },
      { q: "Who invented BB84?", a: "Charles Bennett and Gilles Brassard, in 1984. The name is their initials and the year." },
      { q: "Why do Alice and Bob need an authenticated channel?", a: "To make sure they are talking to each other and not to an impostor in the middle. The quantum part cannot do that by itself." },
    ],
    related: ["bases-and-sifting", "how-eve-is-caught"],
  },
  {
    slug: "bases-and-sifting",
    title: "Bases and sifting: why half the photons are thrown away",
    summary: "What happens when Bob measures in the wrong basis, and why the sifted key is about half as long as the number of photons sent.",
    minutes: 7,
    sections: [
      {
        h: "Right basis, wrong basis",
        p: ["If Bob measures in the same basis Alice used, he gets her bit with certainty. If he measures in the other basis, the result is a fair coin flip that tells him nothing about her bit. He does not know which case he is in until the bases are announced."],
        table: "outcomes",
      },
      {
        h: "Sifting",
        p: ["After the photons are sent, Alice and Bob announce their bases for every position. They keep the positions where the bases agreed, which is each position with probability 1/2. So n photons give a sifted key of about n/2 bits. The lab’s simulations confirm this: the kept share stays within about a percent of one half."],
      },
      {
        h: "A concrete run",
        p: ["Here is a twelve-photon run from the lab’s simulator. Count the rows where the two bases match. Those bits agree in every case, because there is no noise or eavesdropper in this run."],
        table: "worked",
      },
      {
        h: "Why announcing the bases is safe",
        p: ["The bases are announced after Bob has measured. An eavesdropper who learns them then cannot go back and measure the photons that have already arrived. And knowing the basis alone does not reveal the bit, since the bit is not announced."],
      },
    ],
    tryIt: [{ label: "Protocol tab: count the kept rows", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Why do they not agree on a basis beforehand?", a: "Because then Eve would know it too. The randomness of the bases is what hides the bit from her." },
      { q: "Is the discarded half wasted?", a: "Yes, it is a fixed cost of the protocol. Variants that choose one basis much more often than the other waste less, at the price of a more careful security analysis." },
      { q: "Do the discarded bits matter for security?", a: "They are not used for the key. They are discarded after the bases are announced." },
    ],
    related: ["what-is-bb84", "how-eve-is-caught"],
  },
  {
    slug: "how-eve-is-caught",
    title: "How an eavesdropper is caught: the intercept-resend attack",
    summary: "Why measuring photons in transit introduces a 25 percent error rate, and how a short public comparison exposes it.",
    minutes: 9,
    sections: [
      {
        h: "Why Eve cannot just copy the photon",
        p: ["A single unknown quantum state cannot be copied perfectly. This is the no-cloning theorem. So Eve cannot keep a copy and pass the original on. She must measure the photon, and to stay hidden she must send a new photon on to Bob."],
      },
      {
        h: "The attack",
        p: [
          "In the simplest attack, Eve measures each photon in a randomly chosen basis and resends a photon in the state she found. Half the time she picks Alice’s basis and the photon arrives intact. The other half she picks the other basis, and her photon is in the wrong basis from then on.",
          "In that second case, Bob’s result is wrong only if his basis matches Alice’s (so the bit is kept), and then it is wrong half the time. Putting this together: for a kept bit, Eve causes an error with probability 1/2 × 1/2 = 1/4.",
        ],
        formula: ["P(error in a kept bit) = 1/2 (wrong basis) × 1/2 (random result) = 1/4"],
      },
      {
        h: "Intercepting only some photons",
        p: ["If Eve intercepts only a fraction f of the photons, the error rate is f/4. The table gives the values the lab’s simulation reproduces."],
        table: "qber",
      },
      {
        h: "Catching her",
        p: ["Alice and Bob compare m sifted bits in public. If Eve intercepted everything, each compared bit is wrong with probability 1/4, so she escapes only if all m agree: (3/4)^m."],
        table: "evade",
        callout: "Twenty compared bits already push the chance of an undetected full interception below 0.4 percent, and eighty bits to about one in ten billion.",
      },
    ],
    tryIt: [{ label: "Eavesdropper tab", href: "/bb84-quantum-key-lab" }, { label: "Protocol tab: switch on Eve", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Can Eve measure without disturbing the photon?", a: "Only if she already knows its basis, which she does not. A wrong-basis measurement changes the state in a way Bob can notice." },
      { q: "Are there smarter attacks than intercept-resend?", a: "Yes. The security proofs cover general attacks that quantum mechanics allows, which is why the key is shortened by privacy amplification." },
      { q: "What if Eve intercepts only a few photons?", a: "She learns only a few bits, and the privacy-amplification step is designed to remove that knowledge. The error rate also rises only a little, so she may not be detected." },
    ],
    related: ["error-rate-and-the-11-percent-line", "bases-and-sifting"],
  },
  {
    slug: "error-rate-and-the-11-percent-line",
    title: "The error rate and the 11 percent line",
    summary: "Noise and eavesdropping look the same to Alice and Bob. Why they must treat all errors as Eve’s, and where the threshold comes from.",
    minutes: 8,
    sections: [
      {
        h: "They cannot tell noise from Eve",
        p: ["Real photons are lost and real detectors make mistakes. A flipped bit caused by noise looks the same as a flipped bit caused by Eve. The safe assumption is that every error is Eve’s doing. The lab lets you add noise and Eve together, and the measured error rate follows the formula e + p − 2ep, where e = f/4 is Eve’s part and p is the noise."],
      },
      {
        h: "How much key survives",
        p: ["The security proof by Shor and Preskill (2000) shows that, in the limit of long keys, a fraction 1 − 2h(Q) of the sifted key can be turned into secret key, where Q is the error rate and h is the binary entropy. The fraction is positive for Q below about 11 percent and falls to zero there."],
        formula: ["secret fraction = 1 − 2·h(Q)", "h(Q) = −Q·log₂Q − (1−Q)·log₂(1−Q)"],
        table: "rate",
      },
      {
        h: "Reading the table",
        p: ["At 2 percent error, about 72 percent of the sifted key is usable. At 5 percent, about 43 percent. At 11 percent, practically nothing. Systems therefore need low noise to produce useful key rates."],
        callout: "The formula assumes very long keys and ideal devices. Real, finite keys do worse, and real devices add side channels. Check the original proof for the exact assumptions.",
      },
    ],
    tryIt: [{ label: "Key rate tab", href: "/bb84-quantum-key-lab" }, { label: "Research: Shor and Preskill 2000", href: "/research/shor-preskill-bb84-security-proof-2000" }],
    faq: [
      { q: "Is 11 percent a hard law?", a: "It is the limit of this protocol with this analysis and one-way post-processing. Other protocols and analyses give different limits." },
      { q: "Why do they sample before correcting errors?", a: "To estimate Q before deciding whether to continue. The sampled bits are revealed in public and cannot be used for the key." },
      { q: "What does a high error rate cost in practice?", a: "A shorter key, or none. In the lab, drag the noise slider up and watch the secret bits drop to zero." },
    ],
    related: ["error-correction-and-privacy-amplification", "how-eve-is-caught"],
  },
  {
    slug: "error-correction-and-privacy-amplification",
    title: "Error correction and privacy amplification",
    summary: "After sifting, Alice and Bob still have mismatches and Eve may know some bits. Two classical steps fix both.",
    minutes: 8,
    sections: [
      {
        h: "Step one: information reconciliation",
        p: ["Alice and Bob’s sifted keys differ in a few places. They run an error-correcting procedure over the public channel, which reveals some information, such as parities of blocks of bits. The cost is that every bit of information revealed is also available to Eve. The amount of information that must be revealed is about h(Q) per sifted bit, which is the first h(Q) in the key-rate formula."],
      },
      {
        h: "Step two: privacy amplification",
        p: ["Eve may know some bits of the corrected key, either from partial interception or from the information revealed in step one. Alice and Bob shorten the key by applying a random hash function chosen from a suitable family, publicly agreed. If the output is short enough, Eve’s knowledge of it is negligible. The second h(Q) in the formula is the price of this shortening."],
        table: "budget",
      },
      {
        h: "What the table shows",
        p: ["The numbers come from the lab’s simulator with 2 percent noise. Of every thousand photons sent, about half survive sifting, a quarter of those are used for the error estimate, and the rest, scaled by about 1 − 2h(Q), becomes secret key. The final yield is a small fraction of the photons sent."],
      },
      {
        h: "The lab’s simplification",
        callout: "The lab applies the asymptotic formula to compute the final key length. It does not run an actual error-correcting code or hash function. The key length is what the theory gives for long keys, not an engineered result.",
      },
    ],
    tryIt: [{ label: "Big run tab", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Why not just throw away the wrong bits?", a: "Alice and Bob do not know which bits are wrong. Finding them without revealing the key is the job of reconciliation." },
      { q: "What is a hash function in this context?", a: "A random function that compresses a long string into a short one so that small changes in the input scramble the output. It turns partial knowledge into no knowledge." },
      { q: "Is this step quantum?", a: "No. Both steps are ordinary classical computation over the public channel." },
    ],
    related: ["error-rate-and-the-11-percent-line", "bb84-worked-example"],
  },
  {
    slug: "bb84-worked-example",
    title: "BB84 worked by hand: a short run from start to key",
    summary: "Follow a small run step by step, then see how the numbers scale up to thousands of photons.",
    minutes: 9,
    sections: [
      {
        h: "Photons and measurements",
        p: ["Alice sends twelve photons. For each she has a bit and a basis, and Bob has a basis. The table is generated by the lab’s simulator, so you can reproduce it by setting 12 photons and no Eve."],
        table: "worked",
      },
      {
        h: "Sifting",
        p: ["Keep only the rows where the two bases agree. About half the rows survive. Where the bases differ, Bob’s bit is a coin flip, and both sides throw it away."],
      },
      {
        h: "Checking",
        p: ["Alice and Bob pick a few of the surviving positions at random and read their bits out loud. With no Eve and no noise, all of them match. With Eve intercepting every photon, about a quarter will not."],
      },
      {
        h: "Scaling up",
        p: ["With 12 photons the sample is far too small to say anything. Real runs use thousands or millions of photons. The table shows two seeded runs at 2 percent noise."],
        table: "budget",
      },
      {
        h: "The remaining steps",
        p: ["The leftover bits go through error correction and privacy amplification, as in the previous guide. What comes out is a key both sides share and Eve, within the model, knows almost nothing about."],
      },
    ],
    tryIt: [{ label: "Protocol tab: set photons to 12", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Why does the estimate fluctuate so much for small runs?", a: "Because each compared bit is a random sample. With 20 bits, one error moves the estimate by 5 percentage points." },
      { q: "Does the seed button repeat my run?", a: "Each press uses a new seed, so you see a different random run. The same seed always gives the same run." },
      { q: "Can I set up a run that aborts?", a: "Yes. Add Eve at 100 percent and use many photons. With only a few photons the comparison sample is too small to be reliable, so the result varies from run to run." },
    ],
    related: ["bases-and-sifting", "error-correction-and-privacy-amplification"],
  },
  {
    slug: "bb84-in-real-systems",
    title: "BB84 in real systems: where theory and practice part",
    summary: "Single photons, loss, detectors and the attacks that exploit imperfect equipment.",
    minutes: 8,
    sections: [
      {
        h: "What changes outside the lab",
        list: [
          "True single-photon sources are hard. Many systems use weak laser pulses, which sometimes contain more than one photon.",
          "Photons are lost in fibre and in free space, and the loss grows with distance.",
          "Detectors have dark counts and finite efficiency, which add errors and lose photons.",
          "Alignment of the bases drifts and needs correction.",
        ],
      },
      {
        h: "Attacks on the equipment",
        p: ["The security proof assumes an ideal device model. Attacks have been described and demonstrated that target the real hardware instead of the protocol, such as splitting off one photon from multi-photon pulses, or blinding detectors with bright light. Countermeasures exist, including decoy-state methods and measurement-device-independent protocols. The details and the exact status of each attack should be checked in the original papers, since this guide gives only the outline."],
      },
      {
        h: "What the lab leaves out",
        list: [
          "It sends ideal single photons, with no loss.",
          "Noise is a simple random bit flip.",
          "Eve uses only the intercept-resend attack, in one basis choice.",
          "Authentication of the public channel is assumed.",
        ],
        callout: "The lab is for understanding the logic of the protocol, not for assessing the security of any real system.",
      },
    ],
    tryIt: [{ label: "Myth: quantum cryptography is unhackable", href: "/myths/quantum-cryptography-is-unhackable" }, { label: "Eavesdropper tab", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Has BB84 been used outside labs?", a: "Commercial and experimental quantum-key-distribution links have been built over fibre and by satellite. Check current sources for specific deployments and their distances, which change." },
      { q: "Is QKD unhackable?", a: "The protocol has a proof under ideal assumptions. Real implementations can have side channels, so “unhackable” overstates it." },
      { q: "Why not just use more photons per pulse?", a: "Because extra photons give Eve a copy to take without disturbing Bob’s. Decoy states are a way to detect that." },
    ],
    related: ["qkd-versus-post-quantum-cryptography", "how-eve-is-caught"],
  },
  {
    slug: "qkd-versus-post-quantum-cryptography",
    title: "QKD versus post-quantum cryptography: two answers to Shor",
    summary: "Two different defences against a future quantum computer, what each needs, and why they are not the same thing.",
    minutes: 8,
    sections: [
      {
        h: "The threat",
        p: ["Shor’s algorithm would break the public-key systems that protect most of today’s internet traffic: RSA, Diffie-Hellman and elliptic curves. Two families of defences exist."],
      },
      {
        h: "Post-quantum cryptography",
        p: ["Ordinary software on ordinary computers, based on maths problems believed to be hard even for quantum computers. It can be rolled out over the existing internet, and it is the route standards bodies have chosen for general use."],
      },
      {
        h: "Quantum key distribution",
        p: ["BB84 and its relatives use physics: photons through fibre or free space. They need special hardware, are limited by loss and distance, and need an authenticated classical channel. They give key distribution only, not signatures or general encryption."],
      },
      {
        h: "Side by side",
        list: [
          "Hardware: PQC uses none beyond ordinary computers. QKD needs photon sources and detectors on a dedicated link.",
          "Security basis: PQC rests on unproven hardness assumptions. QKD rests on quantum physics plus an ideal-device model.",
          "Reach: PQC works anywhere on the internet. QKD works point to point, or through trusted relay nodes.",
          "Authentication: PQC signatures provide it. QKD needs a pre-shared key or other authentication for the classical channel.",
        ],
        callout: "They answer the same threat in different ways and can be combined. The words “quantum” and “post-quantum” do not mean the same thing.",
      },
    ],
    tryIt: [{ label: "Myth: post-quantum and quantum cryptography are the same", href: "/myths/post-quantum-and-quantum-cryptography-same" }, { label: "Migration risk calculator", href: "/calculators/mosca-migration-risk-calculator" }, { label: "Shor’s Algorithm Lab", href: "/shors-algorithm-lab" }],
    faq: [
      { q: "Which one should an ordinary website use?", a: "Post-quantum cryptography, because it runs on ordinary servers and browsers. QKD needs dedicated hardware." },
      { q: "Does QKD make PQC unnecessary?", a: "No. QKD does not provide signatures or protect ordinary internet traffic by itself." },
      { q: "Why study BB84 at all?", a: "It shows how quantum measurement can be used for security, and it is the foundation for most QKD research." },
    ],
    related: ["bb84-in-real-systems", "what-is-bb84"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
