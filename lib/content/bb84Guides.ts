import type { Reference } from "@/lib/content/gatesGuide";

export const BB84_REVIEWED = "14 December 2026";

export type BSection = {
  h: string;
  p?: string[];
  list?: string[];
  formula?: string[];
  callout?: string;
  table?: "encoding" | "outcomes" | "qber" | "evade" | "rate" | "worked" | "budget";
  code?: { title: string; code: string; note?: string }[];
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

export const references: Reference[] = [
  { label: "C. H. Bennett and G. Brassard, “Quantum cryptography: Public key distribution and coin tossing”, International Conference on Computers, Systems and Signal Processing, Bangalore, 10 to 12 December 1984, pages 175 to 178 (arXiv reprint 2003.06557)", url: "https://arxiv.org/pdf/2003.06557", note: "The paper that introduced the protocol. Used for the four polarisation states, the sifting step, the one-third check sample and the bound on what an eavesdropper can learn for a given disturbance." },
  { label: "P. W. Shor and J. Preskill, “Simple proof of security of the BB84 quantum key distribution protocol” (arXiv quant-ph/0003004)", url: "https://arxiv.org/pdf/quant-ph/0003004", note: "The security proof that links BB84 to quantum error-correcting codes. Used for the rate 1 − 2H(δ), the 11 percent threshold and the single-photon assumption." },
  { label: "V. Scarani, H. Bechmann-Pasquinucci, N. J. Cerf, M. Dušek, N. Lütkenhaus and M. Peev, “The security of practical quantum key distribution” (arXiv 0802.4155)", url: "https://ar5iv.labs.arxiv.org/html/0802.4155", note: "A review. Used for the partial intercept-resend example, photon-number-splitting scaling, the definition of composable security and the finite-key example." },
  { label: "N. Gisin, G. Ribordy, W. Tittel and H. Zbinden, “Quantum cryptography” (arXiv quant-ph/0101098)", url: "https://arxiv.org/pdf/quant-ph/0101098", note: "An earlier review. Used for the 25 percent intercept-resend error rate, the description of Ekert’s 1991 protocol and the typical error rates of real systems." },
  { label: "H.-K. Lo, X. Ma and K. Chen, “Decoy state quantum key distribution” (arXiv quant-ph/0411004)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0411004", note: "The decoy-state security analysis. Used for the distance and key-rate scaling claims." },
  { label: "L. Lydersen, C. Wiechers, C. Wittmann, D. Elser, J. Skaar and V. Makarov, “Hacking commercial quantum cryptography systems by tailored bright illumination” (arXiv 1008.4593)", url: "https://ar5iv.arxiv.org/html/1008.4593", note: "The detector-blinding attack on two commercial systems." },
  { label: "H.-K. Lo, M. Curty and B. Qi, “Measurement-device-independent quantum key distribution” (arXiv 1109.1473)", url: "https://ar5iv.labs.arxiv.org/html/1109.1473", note: "The protocol that moves the detectors to an untrusted relay." },
  { label: "National Security Agency, “Quantum Key Distribution (QKD) and Quantum Cryptography (QC)”", url: "https://www.nsa.gov/Cybersecurity/Quantum-Key-Distribution-QKD-and-Quantum-Cryptography-QC/", note: "The agency’s list of limitations of QKD and its position for National Security Systems." },
  { label: "NIST, FIPS 203, “Module-Lattice-Based Key-Encapsulation Mechanism Standard” (13 August 2024)", url: "https://csrc.nist.gov/pubs/fips/203/final", note: "The post-quantum key-encapsulation standard named in the comparison with QKD." },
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
      {
        h: "What the 1984 paper says",
        p: [
          "The protocol was presented by Charles Bennett of IBM Research and Gilles Brassard of the Université de Montréal at a conference in Bangalore, India, held from 10 to 12 December 1984. The paper is four pages long, pages 175 to 178 of the proceedings. It does not use the name BB84, which came later from the authors’ initials and the year.",
          "The paper encodes bits in the polarisation of single photons. In the rectilinear basis, horizontal stands for 0 and vertical for 1. In the diagonal basis, 45 degrees stands for 0 and 135 degrees for 1. This is the same encoding as the table above, with + standing for rectilinear and × for diagonal.",
          "The steps in the paper match the list above. Alice sends one photon per random bit in a random basis. Bob measures each in a random basis. Over the public channel, Bob says which bases he used and Alice says which were right. They keep only those positions, and then compare a random subset of the kept bits to look for an eavesdropper.",
          "The paper makes a strong claim about what this gives: the protocols are described as “provably secure even against an opponent with” superior technology and unlimited computing power, barring a fundamental violation of the laws of physics. The full proof of that claim for general attacks came later. The 2000 proof by Shor and Preskill is the subject of the guide on the 11 percent line.",
        ],
      },
      {
        h: "The second half of the paper: coin tossing",
        p: ["The title also mentions coin tossing, a different task in which two people who do not trust each other agree on a random bit. The paper proposes a quantum protocol for it and then points out its own weakness: the scheme “can be subverted by use of a still subtler” quantum effect, the Einstein-Podolsky-Rosen paradox. The authors call this threat “merely theoretical” at the time, because the attack needs perfect storage and detection of photons. Only the key-distribution half became the basis of the field, and that is the half this lab simulates."],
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
        p: ["After the photons are sent, Alice and Bob announce their bases for every position. They keep the positions where the bases agreed, which is each position with probability 1/2. So n photons give a sifted key of about n/2 bits. In the first Python check further down this page, 200,000 simulated photons keep a share of 0.5003."],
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
      {
        h: "How many sifted bits are given up for the check",
        p: [
          "Comparing bits in public costs those bits, because Eve hears them too. Bennett and Brassard suggest comparing a random subset of the correctly received bits, “say one third”, and keeping the rest only if they agree. They give no fixed number, because the right size depends on how sure Alice and Bob want to be.",
          "The lab uses a smaller share: on the Big run tab, a quarter of the expected sifted bits are set aside for the comparison. With 10,000 photons that is 1,250 compared bits, which already measures the error rate to well under a percentage point. The guide on catching Eve shows how quickly the chance of missing a full interception falls with the number of compared bits.",
        ],
      },
      {
        h: "Loss shrinks the key further",
        p: ["The 1984 paper notes that the kept share is about half of the photons Bob actually detects, and that losses in the channel and in the detectors reduce this further. In real fibre most photons never reach Bob, so the half applies only to the small share that arrives. The lab leaves out loss, so its runs keep about half of every photon sent."],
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
        p: ["If Eve intercepts only a fraction f of the photons, the error rate is f/4. The table gives the values from the formula, and the fifth Python check further down reproduces them by simulation."],
        table: "qber",
      },
      {
        h: "Catching her",
        p: ["Alice and Bob compare m sifted bits in public. If Eve intercepted everything, each compared bit is wrong with probability 1/4, so she escapes only if all m agree: (3/4)^m."],
        table: "evade",
        callout: "Twenty compared bits already push the chance of an undetected full interception below 0.4 percent, and eighty bits to about one in ten billion.",
      },
      {
        h: "What the original paper says about Eve",
        p: [
          "Bennett and Brassard work through one case in detail. If Eve measures every photon in the rectilinear basis and resends what she found, she learns half of the polarisations, and she causes disagreements in a quarter of the photons that Bob later measures in the basis Alice used. That is the same 1/4 as the formula above, reached with a fixed basis instead of a random one.",
          "The paper also states a general bound: any measurement that gives Eve b bits of expected information about a photon, with b at most one half, must cause a disagreement with probability at least b/2. So the more Eve learns, the more errors she leaves. This trade-off is the reason BB84 works at all.",
        ],
      },
      {
        h: "The same numbers in a later review",
        p: [
          "The review by Gisin, Ribordy, Tittel and Zbinden states the intercept-resend result in the same terms: Alice and Bob have “about 25% of errors in their sifted key”, while Eve gets about half of the information. If Eve attacks only 10 percent of the communication, the error rate is about 2.5 percent, which is the f/4 rule with f = 0.1.",
          "The same review describes a six-state variant that uses three bases instead of two. There, an eavesdropper who measures every photon causes an error rate of 33 percent instead of 25. Adding a basis lowers the share of kept bits, but makes interception easier to see.",
        ],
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
        h: "Where the 11 percent comes from",
        p: [
          "Shor and Preskill prove security by relating BB84 to quantum error-correcting codes of a type called CSS codes, which removes the need for a quantum computer that an earlier proof by Lo and Chau required. For random errors, the codes they use “encode [1 − 2H(δ)]n qubits”, where H is the binary Shannon entropy and δ is the error rate.",
          "The paper then gives the threshold in words: the protocol is secure when the measured error rates are “less than 11%, the point at which the Shannon rate 1 − 2H(δ) hits 0.” The third Python check further down solves 1 − 2h(Q) = 0 numerically and finds Q = 0.110028, which rounds to the 11 percent in the paper.",
        ],
      },
      {
        h: "A weaker attack gives a higher line",
        p: [
          "The 11 percent line holds against every attack that quantum mechanics allows. A specific, weaker attack can leave a higher threshold. The review by Scarani and colleagues works through partial intercept-resend, where Eve attacks a fraction p of the photons. Then Q = p/4, and Eve’s information is I_E = 2Q. The rate is the information Alice and Bob share, 1 − h(Q), minus I_E.",
          "The review concludes that under these assumptions no secret key can be extracted once Q is about 17 percent or more. The fourth Python check solves 1 − h(Q) − 2Q = 0 and finds Q = 0.1705. The gap between 11 and 17 percent is the price of guarding against attacks that are cleverer than intercept-resend.",
        ],
        formula: ["partial intercept-resend: r = 1 − h(Q) − 2Q, which reaches zero near Q = 0.17"],
      },
      {
        h: "Reading the table",
        p: ["At 2 percent error, about 72 percent of the sifted key is usable. At 5 percent, about 43 percent. At 11 percent, practically nothing. Systems therefore need low noise to produce useful key rates."],
        callout: "The formula assumes very long keys and ideal devices. Real, finite keys do worse, and real devices add side channels. Shor and Preskill state in the paper that their proof needs perfect single-photon sources.",
      },
    ],
    tryIt: [{ label: "Key rate tab", href: "/bb84-quantum-key-lab" }, { label: "Research: Shor and Preskill 2000", href: "/research/shor-preskill-bb84-security-proof-2000" }],
    faq: [
      { q: "Is 11 percent a hard law?", a: "It is the limit of this protocol with this analysis and one-way post-processing. Other protocols and analyses give different limits." },
      { q: "Why do finite keys do worse?", a: "Because the error rate is estimated from a sample, and the estimate has to allow for bad luck. The review by Scarani and colleagues reports one experiment where the finite-key analysis gave a rate of about 2 percent, where the asymptotic formula would have given roughly 40 percent or more." },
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
        h: "What “secure” means for the final key",
        p: [
          "Modern proofs use a definition called composable security, described in the review by Scarani and colleagues. The idea is to compare the real key with an ideal one: a perfectly random key that Eve knows nothing about. The real key is called ε-secure if the two cannot be told apart except with probability ε.",
          "The review gives ε a clear meaning: it is the maximum probability that the key extraction has failed. It also explains why the word composable matters. If an ε-secure key is then used in another task that is itself ε′-secure, the whole procedure is at least (ε + ε′)-secure. The key can be used inside a larger system without redoing the analysis from scratch.",
        ],
        formula: ["½ · ‖ρ_KE − τ_K ⊗ ρ_E‖₁ ≤ ε, where τ_K is a uniformly random key and ρ_E is Eve’s state"],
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
          "Detectors have dark counts, clicks without a photon arriving, and finite efficiency, which add errors and lose photons. The review by Gisin and colleagues gives realistic error rates on the sifted key as “a few percent”.",
          "Alignment of the bases drifts and needs correction.",
        ],
      },
      {
        h: "Attacks on the equipment",
        p: ["The security proof assumes an ideal device model. Attacks have been described and demonstrated that target the real hardware instead of the protocol. The three parts below summarise one attack and two countermeasures, each from the paper listed in the references."],
      },
      {
        h: "Photon-number splitting and decoy states",
        p: [
          "Weak laser pulses sometimes contain two or more photons. Eve can split one off, keep it, and let the rest reach Bob undisturbed. The review by Scarani and colleagues explains the cost: with such sources the secret key rate scales with the square of the channel transmittivity t, much worse than the linear scaling of a true single-photon source. A modified protocol called SARG04 improves this to t to the power 3/2.",
          "Decoy states restore linear scaling. Alice mixes in pulses of different average intensity, and by comparing how each kind fares, she and Bob test the channel more completely. Lo, Ma and Chen gave a security analysis of this idea, which they credit to Hwang, noting that his analysis was heuristic. Their abstract states that “all recent experiments are, in principle, insecure due to real-life imperfections.” With decoy states, they find the key rate improves from O(η²) to O(η), where η is the transmittance, and the maximum secure distance increases from about 30 km with earlier methods to over 140 km.",
        ],
      },
      {
        h: "Blinding the detectors",
        p: [
          "In 2010, Lydersen and colleagues attacked two commercial systems: id3110 Clavis2 from ID Quantique and QPN 5505 from MagiQ Technologies. Both used avalanche photodiodes, which normally run in a sensitive mode that clicks on a single photon. Bright continuous light kept the detectors out of that mode, “converting them into classical, linear detectors”.",
          "Eve then sends bright pulses just above the threshold at which a blinded detector clicks. When Bob’s basis matches hers, his detector clicks as she intends. When it does not, the pulse is too weak to click. In this way she controls what Bob records. The abstract states that this makes it possible to “tracelessly acquire the full secret key”, and that the loophole is likely present in most systems using avalanche photodiodes.",
        ],
      },
      {
        h: "Taking the detectors out of the trusted zone",
        p: [
          "Measurement-device-independent QKD, proposed by Lo, Curty and Qi, answers detector attacks by design. Alice and Bob both send weak pulses to a relay in the middle, called Charlie, who may even be Eve. Charlie performs a Bell state measurement and announces the result. Since Alice and Bob never rely on their own detectors, the paper states that the scheme “removes all detector side channels”.",
          "The paper also claims it doubles the secure distance with ordinary lasers, tolerating more than 40 dB of loss, which it equates to 200 km of fibre at 0.2 dB per km. Alice and Bob use decoy states to estimate the parameters they need. The paper notes one remaining assumption in its simplest form: Alice and Bob must prepare their states almost perfectly.",
        ],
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
      { q: "Has BB84 been used outside labs?", a: "Yes. The two systems attacked by Lydersen and colleagues in 2010 were commercial products, from ID Quantique and MagiQ Technologies. This page does not list current deployments, because their numbers change and I have not read a source on them for this guide." },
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
        p: [
          "Ordinary software on ordinary computers, based on maths problems believed to be hard even for quantum computers. It can be rolled out over the existing internet.",
          "In the United States, NIST published FIPS 203 on 13 August 2024. It specifies a key-encapsulation mechanism called ML-KEM, whose security “is related to the computational difficulty of the Module Learning with Errors problem.” It has three parameter sets: ML-KEM-512, ML-KEM-768 and ML-KEM-1024. Key encapsulation does the same job as BB84, agreeing a shared secret key, but over an ordinary network.",
        ],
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
      {
        h: "One government agency’s view",
        p: [
          "The US National Security Agency publishes its position on QKD for National Security Systems. It lists five limitations. QKD is “only a partial solution”, because it does not authenticate the source of the transmission. It “requires special purpose equipment” and cannot be implemented in software or as a service on a network. It increases infrastructure costs and insider threat risks, since QKD networks frequently need trusted relays. Securing and validating it is a significant challenge. And it increases the risk of denial of service.",
          "The agency concludes that it “does not support the usage of QKD or QC to protect communications in National Security Systems”, and does not expect to certify QKD products unless these limitations are overcome. This is one agency’s view for one class of systems. It does not say the physics is wrong. It says the practical problems in the guide on real systems, and the need for authentication, outweigh the benefit for its users.",
        ],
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
  {
    slug: "check-bb84-in-python",
    title: "Check the BB84 numbers yourself in Python",
    summary: "Six short scripts that reproduce the error rates, the escape chances, the 11 percent line and a small Qiskit run, with the output they printed.",
    minutes: 10,
    sections: [
      {
        h: "What these scripts are for",
        p: [
          "Every number in the guides above comes either from a formula or from a paper. These scripts let you recompute the formula numbers on your own computer and see that they match. They use NumPy, SciPy, and for the last one Qiskit with the Aer simulator. I ran them with Python 3.13, Qiskit 2.6.3 and Qiskit Aer 0.18.4, and the outputs shown are what they printed.",
          "The random seeds are fixed, so the same versions give the same output. A different version of NumPy may draw different random numbers from the same seed, which would change the last digits of the simulated rates but not the conclusions.",
        ],
      },
      {
        h: "The scripts and their output",
        code: [
          { title: "Check 1: the intercept-resend error rate and the kept share (NumPy)", code: `import numpy as np
rng = np.random.default_rng(7)
n = 200_000
a_bit = rng.integers(0, 2, n); a_basis = rng.integers(0, 2, n)
e_basis = rng.integers(0, 2, n); b_basis = rng.integers(0, 2, n)
# Eve measures: right basis keeps the bit, wrong basis gives a coin
e_bit = np.where(e_basis == a_basis, a_bit, rng.integers(0, 2, n))
# Bob measures Eve's photon
b_bit = np.where(b_basis == e_basis, e_bit, rng.integers(0, 2, n))
keep = a_basis == b_basis
print("kept share      :", round(keep.mean(), 4))
print("error rate (QBER):", round((a_bit[keep] != b_bit[keep]).mean(), 4))`, note: "Output:\nkept share      : 0.5003\nerror rate (QBER): 0.2493\nEve measures every photon in a random basis. About half of the photons are kept, and about a quarter of the kept bits are wrong, as the guide on catching Eve predicts." },
          { title: "Check 2: the chance that Eve escapes a comparison of m bits", code: `for m in (5, 10, 20, 40, 80):
    print(f"m = {m:3d}  (3/4)^m = {0.75**m:.3e}")`, note: "Output:\nm =   5  (3/4)^m = 2.373e-01\nm =  10  (3/4)^m = 5.631e-02\nm =  20  (3/4)^m = 3.171e-03\nm =  40  (3/4)^m = 1.006e-05\nm =  80  (3/4)^m = 1.011e-10\nThe same values as the table in the guide on catching Eve." },
          { title: "Check 3: where 1 − 2h(Q) reaches zero (SciPy)", code: `import numpy as np
from scipy.optimize import brentq
h = lambda q: -q*np.log2(q) - (1-q)*np.log2(1-q)
f = lambda q: 1 - 2*h(q)
root = brentq(f, 0.01, 0.2)
print("1 - 2h(Q) = 0 at Q =", round(root, 6))
for q in (0.01, 0.02, 0.05, 0.08, 0.10):
    print(f"Q = {q:.2f}  secret fraction = {f(q):.4f}")`, note: "Output:\n1 - 2h(Q) = 0 at Q = 0.110028\nQ = 0.01  secret fraction = 0.8384\nQ = 0.02  secret fraction = 0.7171\nQ = 0.05  secret fraction = 0.4272\nQ = 0.08  secret fraction = 0.1956\nQ = 0.10  secret fraction = 0.0620\nThe root matches the 11 percent in the Shor and Preskill paper, and the fractions match the key rate table." },
          { title: "Check 4: the threshold for partial intercept-resend alone", code: `import numpy as np
from scipy.optimize import brentq
h = lambda q: -q*np.log2(q) - (1-q)*np.log2(1-q)
# Partial intercept-resend from the Scarani et al. review: Q = p/4, I_E = 2Q
# Csiszar-Korner rate r = I(A:B) - I_E = 1 - h(Q) - 2Q
r = lambda q: 1 - h(q) - 2*q
print("1 - h(Q) - 2Q = 0 at Q =", round(brentq(r, 0.05, 0.25), 4))`, note: "Output:\n1 - h(Q) - 2Q = 0 at Q = 0.1705\nThe about 17 percent stated in the review by Scarani and colleagues for this specific attack." },
          { title: "Check 5: Eve plus channel noise against the formula e + p − 2ep", code: `import numpy as np
rng = np.random.default_rng(11)
n = 400_000
for f, p in ((1.0, 0.0), (0.5, 0.03), (0.2, 0.05)):
    a_bit = rng.integers(0, 2, n); a_b = rng.integers(0, 2, n); b_b = rng.integers(0, 2, n)
    hit = rng.random(n) < f
    e_b = rng.integers(0, 2, n)
    e_bit = np.where(e_b == a_b, a_bit, rng.integers(0, 2, n))
    sent_bit = np.where(hit, e_bit, a_bit); sent_b = np.where(hit, e_b, a_b)
    b_bit = np.where(b_b == sent_b, sent_bit, rng.integers(0, 2, n))
    b_bit = np.where(rng.random(n) < p, 1 - b_bit, b_bit)
    keep = a_b == b_b
    e = f/4
    print(f"f={f:.1f} p={p:.2f}  simulated {np.mean(a_bit[keep]!=b_bit[keep]):.4f}  formula {e+p-2*e*p:.4f}")`, note: "Output:\nf=1.0 p=0.00  simulated 0.2514  formula 0.2500\nf=0.5 p=0.03  simulated 0.1467  formula 0.1475\nf=0.2 p=0.05  simulated 0.0952  formula 0.0950\nf is Eve’s share of photons and p is the noise. Each simulated rate is within about two tenths of a percentage point of the formula." },
          { title: "Check 6: BB84 as Qiskit circuits, one circuit per photon", code: `from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator
import numpy as np
rng = np.random.default_rng(3)
n = 32
def run(eve):
    a_bit = rng.integers(0, 2, n); a_b = rng.integers(0, 2, n)
    b_b = rng.integers(0, 2, n); e_b = rng.integers(0, 2, n)
    sim = AerSimulator(seed_simulator=42)
    bob = []
    for i in range(n):
        qc = QuantumCircuit(1, 2)
        if a_bit[i]: qc.x(0)
        if a_b[i]: qc.h(0)
        if eve:
            if e_b[i]: qc.h(0)
            qc.measure(0, 1)          # Eve's measurement collapses the state
            if e_b[i]: qc.h(0)        # she resends in her own basis
        if b_b[i]: qc.h(0)
        qc.measure(0, 0)
        out = sim.run(qc, shots=1).result().get_counts()
        bob.append(int(list(out)[0][-1]))
    keep = a_b == b_b
    errs = int(np.sum(a_bit[keep] != np.array(bob)[keep]))
    return int(keep.sum()), errs
for eve in (False, True):
    k, e = run(eve)
    print(f"Eve={'on ' if eve else 'off'}  kept {k} of {n}  errors in kept bits {e}")`, note: "Output:\nEve=off  kept 19 of 32  errors in kept bits 0\nEve=on   kept 12 of 32  errors in kept bits 2\nWithout Eve, every kept bit agrees. With Eve, 2 of 12 kept bits are wrong, about 17 percent. With only a dozen kept bits the rate is far from settled: the expected 25 percent would be 3 errors, one more than this run. Check 1 uses 200,000 photons to pin the rate down." },
        ],
      },
      {
        h: "What the checks do not cover",
        p: ["None of these scripts checks a security proof. Checks 3 and 4 only solve the equations that the papers state. The simulations model ideal single photons, perfect detectors and the intercept-resend attack, the same simplifications as the lab. They show that the arithmetic in the guides is right, not that any real system is secure."],
      },
    ],
    tryIt: [{ label: "Qiskit framework guide", href: "/frameworks/qiskit" }, { label: "Protocol tab: compare with a seeded run", href: "/bb84-quantum-key-lab" }],
    faq: [
      { q: "Do I need Qiskit for the first five checks?", a: "No. They use only NumPy, and checks 3 and 4 also use SciPy for root finding. Qiskit and Qiskit Aer are needed only for check 6." },
      { q: "Why does check 6 build one circuit per photon?", a: "Because each photon has its own random bit and bases. Eve’s measurement is a mid-circuit measurement on the same qubit, which collapses its state exactly as the lab’s model assumes." },
      { q: "Why is check 6 not 25 percent?", a: "Because it has only twelve kept bits. One more error would give 25 percent. Check 1 does the same thing with 200,000 photons and lands at 0.2493." },
    ],
    related: ["how-eve-is-caught", "error-rate-and-the-11-percent-line"],
  },
  {
    slug: "what-the-papers-report-on-bb84",
    title: "What the papers report: BB84 from 1984 to device attacks",
    summary: "A source-by-source summary of the papers and documents behind this page, with the numbers each one states.",
    minutes: 10,
    sections: [
      {
        h: "How this part is written",
        p: ["Each part below summarises one source listed under References at the end of the page, using only what I read in that source. Where the lab can show the same effect on a small scale, the part says how. Where a point is my own reading and not the source’s, it says so."],
      },
      {
        h: "Bennett and Brassard, 1984",
        p: ["The four-page conference paper defines the protocol with photon polarisations in two conjugate bases, rectilinear and diagonal. Bob reports his bases, Alice says which were right, and they keep those positions, about half of the photons Bob detects. They compare a random subset, “say one third”, of the kept bits. The paper bounds what Eve can learn: any measurement giving b bits of expected information, with b at most one half, causes a disagreement with probability at least b/2. A rectilinear-only Eve learns half of the polarisations and causes disagreements in a quarter of the kept photons. The lab’s Eavesdropper tab shows that quarter."],
      },
      {
        h: "Shor and Preskill, 2000",
        p: ["The paper gives a simpler proof of the security of BB84 by relating it to entanglement purification and CSS quantum error-correcting codes. This removes the quantum computer that the earlier Lo and Chau protocol needed. For random errors the rate is 1 − 2H(δ), and the protocol is secure for error rates “less than 11%, the point at which the Shannon rate 1 − 2H(δ) hits 0.” The proof assumes perfect single-photon sources. The lab’s Key rate tab draws this curve."],
      },
      {
        h: "Gisin, Ribordy, Tittel and Zbinden",
        p: ["This review states that intercept-resend leaves about 25 percent errors in the sifted key while Eve gets about half of the information, and about 2.5 percent if she attacks only 10 percent of the communication. It describes Ekert’s 1991 protocol, in which the two qubits come from a maximally entangled source and an extra measurement basis lets Alice and Bob test Bell’s inequality, which lowers the chance of matching bases from 1/2 to 2/9. It gives realistic error rates on the sifted key as “a few percent”, from technical imperfections and detector dark counts, and notes that a six-state protocol gives 33 percent under full interception."],
      },
      {
        h: "Scarani and colleagues",
        p: ["This review gives the partial intercept-resend example, Q = p/4 and I_E = 2Q, with no key above about 17 percent. It explains photon-number splitting, where the key rate scales with t squared instead of t, improved to t to the 3/2 by SARG04 and back to linear by decoy states. It defines ε-secure keys by trace distance and explains why the definition composes. It reports one experiment where a finite-key analysis gave about 2 percent where the asymptotic bound would have given roughly 40 percent or more."],
      },
      {
        h: "Lo, Ma and Chen",
        p: ["The decoy-state paper argues that experiments of its time were, in principle, insecure because of multi-photon pulses. It gives a security analysis of Hwang’s decoy-state idea. It reports that the maximum secure distance increases from about 30 km with prior methods to over 140 km, that the net key rate improves from O(η²) to O(η), and that an upper bound on secure BB84 distance with the experimental parameters it studied is 208 km. It cites the GLLP analysis by Gottesman, Lo, Lütkenhaus and Preskill for imperfect devices."],
      },
      {
        h: "Lydersen and colleagues",
        p: ["The paper shows that bright illumination can turn the single-photon detectors of two commercial systems into classical detectors that Eve can trigger at will. It names the systems as id3110 Clavis2 and QPN 5505, from ID Quantique and MagiQ Technologies, and states that Eve can tracelessly acquire the full secret key. It expects the loophole in most systems using avalanche photodiodes."],
      },
      {
        h: "Lo, Curty and Qi",
        p: ["Measurement-device-independent QKD sends both parties’ pulses to an untrusted relay that performs a Bell state measurement. The paper states that it removes all detector side channels and tolerates more than 40 dB of loss, about 200 km of fibre at 0.2 dB per km, with a key rate many orders of magnitude above fully device-independent QKD. It needs almost perfect state preparation in its simplest form."],
      },
      {
        h: "NSA and NIST",
        p: ["The NSA page lists five limitations of QKD and states that the agency does not support it for National Security Systems. The NIST page for FIPS 203 dates the standard to 13 August 2024 and describes ML-KEM, a key-encapsulation mechanism based on the Module Learning with Errors problem, in three parameter sets. My reading, not a claim in either document: the two pages together explain why ordinary websites move to post-quantum key exchange while QKD stays in specialised links."],
      },
    ],
    tryIt: [{ label: "Research: Shor and Preskill 2000", href: "/research/shor-preskill-bb84-security-proof-2000" }, { label: "Research: Ekert 1991", href: "/research/ekert-quantum-cryptography-bell-1991" }],
    faq: [
      { q: "Which source should I read first?", a: "The 1984 paper is short and readable without much background. For the modern picture, the review by Scarani and colleagues covers security definitions, attacks and practical systems in one place." },
      { q: "Are these the published journal versions?", a: "Most links go to the arXiv versions, which I read. The journal versions may differ in small details." },
      { q: "Why is Ekert’s protocol described from a review?", a: "Because I read the description in the review by Gisin and colleagues, not in Ekert’s own paper, so the page says where the description comes from." },
    ],
    related: ["check-bb84-in-python", "bb84-in-real-systems"],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
