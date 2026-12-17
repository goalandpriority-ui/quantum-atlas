import type { Person } from "../people";

export const person: Person = {
  slug: "hoi-kwong-lo",
  name: "Hoi-Kwong Lo",
  nationality: "Not stated in the sources we opened",
  field: "Physics and electrical engineering: quantum cryptography, quantum key distribution and quantum communication",
  affiliations: [
    "University of Toronto, Department of Electrical and Computer Engineering and Department of Physics (from 2002)",
    "National University of Singapore, Department of Physics, and Centre for Quantum Technologies",
    "University of Hong Kong (earlier role as Research Division Director and Chair Professor; dates not stated)",
    "MagiQ Technologies, New York (1999–2002)",
    "Hewlett-Packard Labs, Bristol (1996–1999)",
    "Institute for Advanced Study, Princeton (1994–1996)",
  ],
  era: "modern",
  shortBio:
    "Physicist who proved early security results for quantum key distribution and co-invented the decoy-state and measurement-device-independent protocols behind most practical QKD.",
  whyTheyMatter:
    "Quantum key distribution promises secrecy guaranteed by physics, but the promise only holds if the security proof matches the hardware. Hoi-Kwong Lo has spent three decades closing that gap. With H. F. Chau he gave one of the first proofs that QKD can be secure against any attack allowed by quantum mechanics. With Gottesman, Lütkenhaus and Preskill he extended security to imperfect lasers and detectors. With Ma and Chen he turned the decoy-state idea into a practical recipe that lets ordinary laser pulses carry secure keys, and with Curty and Qi he removed the detector from the list of things a user must trust. His group also showed, by attacking a commercial system, why that last step was needed.",
  life: [
    { year: "1986–1989", event: "Studies mathematics at Trinity College, Cambridge, on a Prince Philip Scholarship, graduating with a BA and Triple First Class Honours." },
    { year: "1987", event: "Named a Junior Scholar of Trinity College and awarded the Osborne Prize as the highest-ranking applied mathematics student." },
    { year: "1989", event: "Receives Trinity College’s Mathison Prize and begins graduate study in physics at the California Institute of Technology." },
    { year: "1994", event: "Completes a Caltech PhD on “Exotic Phenomena in Non-Abelian Gauge Theories” under John Preskill, then becomes a Member of the Institute for Advanced Study, Princeton (1994–1996)." },
    { year: "1996", event: "Joins Hewlett-Packard Labs in Bristol as a postdoctoral fellow; in March posts, with H. F. Chau, the paper arguing that quantum bit commitment is insecure." },
    { year: "1997", event: "Becomes a Senior Member of Technical Staff at HP Labs Bristol (1997–1999). The bit commitment paper appears in Physical Review Letters, volume 78." },
    { year: "1998", event: "Posts the Lo–Chau proof of the unconditional security of quantum key distribution over arbitrarily long distances; it is published in Science in 1999." },
    { year: "1999", event: "Moves to MagiQ Technologies in New York as Chief Scientist and Senior Vice President for R&D (1999–2002)." },
    { year: "2001", event: "Co-founds the journal Quantum Information & Computation with Sam Braunstein and serves as managing editor until 2008." },
    { year: "2002", event: "Joins the University of Toronto as Associate Professor and Canada Research Chair. In December posts the GLLP security analysis with Gottesman, Lütkenhaus and Preskill." },
    { year: "2004", event: "Co-founds Toronto’s Centre for Quantum Information and Quantum Control; on 31 October posts “Decoy State Quantum Key Distribution” with Xiongfeng Ma and Kai Chen." },
    { year: "2005", event: "The decoy-state paper is published in Physical Review Letters; in March his group with Li Qian reports the first decoy-state QKD experiment (PRL, 2006)." },
    { year: "2009", event: "Promoted to full Professor and Canada Research Chair in Quantum Information at the University of Toronto." },
    { year: "2011", event: "On 7 September posts “Measurement-device-independent quantum key distribution” with Marcos Curty and Bing Qi, published in Physical Review Letters in 2012." },
    { year: "2015", event: "With Koji Azuma and Kiyoshi Tamaki of NTT publishes a design for all-photonic quantum repeaters in Nature Communications (reported 15 April)." },
    { year: "2019", event: "Elected a Fellow of Optica and co-founds Quantum Bridge Technologies in Toronto with postdoc Mattia Montagna." },
    { year: "2026", event: "Named recipient of Optica’s Leonard Mandel Quantum Optics Award (announced 19 February), while at the National University of Singapore and the Centre for Quantum Technologies." },
  ],
  story: [
    {
      heading: "Cambridge mathematics and a Caltech doctorate in gauge theory",
      paras: [
        "Hoi-Kwong Lo’s formal training was in mathematics and particle theory, not in optics. His curriculum vitae records that he went to Trinity College, Cambridge, in 1986 on a Prince Philip Scholarship awarded by the Friends of Cambridge University in Hong Kong, one of six full-cost three-year awards made that year. He read mathematics from 1986 to 1989 and finished with Triple First Class Honours. Trinity named him a Junior Scholar in 1987 and a Senior Scholar in 1988, and he twice won the college prize for the top applied mathematics student: the Osborne Prize in 1987 and the Mathison Prize in 1989. His CV also lists an MA in mathematics from Cambridge, awarded in 1993.",
        "In 1989 he moved to the California Institute of Technology in Pasadena for graduate work in physics. He took an MS there in 1991 and a PhD in 1994. His thesis, supervised by John Preskill, was titled “Exotic Phenomena in Non-Abelian Gauge Theories”. Non-Abelian gauge theories are the mathematical framework behind the strong and weak nuclear forces. The CV does not describe the thesis further, and we do not guess at its detailed content.",
        "The connection to quantum information runs partly through the supervisor. Preskill, also a particle theorist, later became widely known for work in quantum computing, and the two later wrote one of the most cited security papers in quantum cryptography together. Lo’s background in a field where symmetry, topology and careful counting of quantum states matter turned out to be a good preparation for proving things about quantum protocols, which also come down to counting what an eavesdropper can and cannot learn.",
        "After Caltech he spent 1994 to 1996 as a Member of the Institute for Advanced Study in Princeton. His CV notes that in 1996 he was offered several fellowships at once, including an Australian Postdoctoral Research Fellowship and an 1851 Exhibition Fellowship to Oxford, and that he accepted a Hewlett-Packard Postdoctoral Research Fellowship instead. That choice took him to HP Labs in Bristol, England, an industrial research laboratory. It is there that his published work changed direction from gauge theory to cryptography.",
      ],
    },
    {
      heading: "Bristol, H. F. Chau and the move into quantum cryptography",
      paras: [
        "Lo’s CV lists two posts at HP Labs Bristol: postdoctoral fellow in 1996–1997 and Senior Member of Technical Staff from 1997 to 1999. His most important early collaborator in this period was H. F. Chau, with whom he wrote both of his first landmark papers: one showing that a whole class of quantum protocols cannot be secure, and one showing that quantum key distribution can be.",
        "The two results point in opposite directions, which is part of why they matter together. In the mid-1990s there was a hope that quantum mechanics might make many cryptographic tasks unconditionally secure, not just key distribution. Lo and Chau’s 1996 paper on bit commitment was one of the results that ended that hope for a large family of tasks. Two years later their Science paper gave a proof that the most important task, sharing a secret key, really can be made secure against an adversary with unlimited quantum power. Taken together they drew a line through the subject: some things quantum mechanics can protect, and some it cannot.",
        "The Bristol years also produced editorial and patent work. Lo co-edited the book Introduction to Quantum Computation and Information, published in 1998, and a second collection, Scalable Quantum Computers, in 2000. His CV lists United States patent 5,732,139, issued in 1998, as the first of several patents. The CV also lists a series of papers with Sandu Popescu on entanglement concentration and the classical communication needed to manipulate entanglement, dated 1999 to 2001, and a 1999 paper with Richard Cleve and Daniel Gottesman that introduced quantum secret sharing, in which a quantum secret is split so that only authorised groups of people can rebuild it.",
        "This mixture of pure theory, edited textbooks and patents is a pattern that continues through his career. He has never been only a theorist in the narrow sense. His best known work starts from a real piece of hardware, asks exactly what an attacker could exploit in it, and then either repairs the protocol or proves that no repair is needed. That habit began at an industrial lab and was reinforced by his next job, at a start-up that was trying to sell quantum cryptography.",
      ],
    },
    {
      heading: "Why quantum bit commitment fails",
      paras: [
        "Bit commitment is a basic building block of cryptography. Alice chooses a bit, 0 or 1, and gives Bob something that locks her in without revealing the value: a sealed envelope, in the everyday picture. Later she opens the envelope and Bob checks that the bit is what she originally chose. A good scheme must be binding (Alice cannot change her mind after committing) and concealing (Bob learns nothing before the opening). Many protocols, including fair coin tossing over a network and parts of secure multi-party computation, can be built from it.",
        "In classical cryptography bit commitment can only be made secure by assuming that some computation is hard, for example that factoring large numbers takes too long. Quantum protocols had been proposed that seemed to remove that assumption, giving commitment backed only by physics. Lo and Chau’s paper, posted to arXiv on 4 March 1996 and published in Physical Review Letters volume 78, argued that all such proposals are insecure. Their abstract describes the attack: Alice can almost always cheat by an Einstein–Podolsky–Rosen type attack, holding back her measurement until the moment she opens the commitment.",
        "The idea can be explained without equations. Instead of preparing the honest quantum states for 0 or 1, Alice prepares an entangled state and sends one part to Bob while keeping the other. If the scheme is perfectly concealing, the part Bob holds must look exactly the same whether Alice committed to 0 or to 1. A result in quantum theory says that when two global states look identical on Bob’s side, Alice can turn one into the other by acting only on her own part. So at opening time Alice simply performs the right operation on her kept system, measures, and reveals whichever bit she now prefers. Concealing for Bob is exactly what makes cheating possible for Alice.",
        "Lo’s CV groups his papers with Chau on this topic, and on the related impossibility of ideal quantum coin tossing, across 1997 and 1998. The result does not mean quantum cryptography is weak. It means that quantum key distribution is special: in key distribution Alice and Bob trust each other and only fear an outsider, while in bit commitment the two parties distrust each other. Understanding that difference was an important step in deciding what quantum cryptography could deliver.",
      ],
    },
    {
      heading: "The security question for quantum key distribution in the 1990s",
      paras: [
        "Quantum key distribution, in the BB84 form proposed by Charles Bennett and Gilles Brassard in 1984, lets Alice send Bob single photons, each prepared in one of two bases, so that any eavesdropper who measures them risks disturbing them. Alice and Bob later compare a random sample of their results. If the error rate is low enough they distil a shared secret key; if it is too high they abort. The no-cloning theorem means an eavesdropper cannot copy the photons and measure the copies at leisure.",
        "That intuition is not a proof. An eavesdropper might attack many photons together with a quantum computer, keep quantum memories until all public discussion is over, and combine everything she learns. Real channels also have noise, so Alice and Bob always see some errors and cannot tell which errors come from the fibre and which from Eve. The question in the mid-1990s was whether one could prove that, below some error rate, the final key is secret against every attack that quantum mechanics allows. The abstract of Lo and Chau’s 1998 paper states the situation directly: QKD was widely believed to be unconditionally secure, but no widely accepted proof covered realistic noise in sources, devices and channels.",
        "Two numbers matter in any such proof: the quantum bit error rate (QBER), the fraction of sifted bits on which Alice and Bob disagree, and the fraction of the sifted key that survives after error correction and privacy amplification. Error correction reveals some information to Eve, and privacy amplification compresses the key to wipe out whatever Eve might know. The worked example below uses the standard asymptotic result for ideal single-photon BB84 with one-way post-processing, which later proofs established, to show how quickly the usable key shrinks as errors grow.",
      ],
      worked: {
        title: "How much key survives a given error rate (ideal single-photon BB84)",
        steps: [
          "For ideal single photons the secure fraction of the sifted key is r = 1 − 2h(e), where e is the QBER and h(x) = −x log₂x − (1 − x) log₂(1 − x) is the binary entropy.",
          "One h(e) pays for error correction: Bob must learn which bits are wrong, and the messages that fix them leak about h(e) bits per bit to Eve.",
          "The second h(e) pays for privacy amplification: it bounds what Eve can know about the key, given the disturbance she caused.",
          "At e = 2%: h(0.02) = 0.141, so r = 1 − 0.283 = 0.717. About 72% of the sifted bits become final key.",
          "At e = 5%: h(0.05) = 0.286, so r = 1 − 0.573 = 0.427. Less than half survives.",
          "At e = 11%: h(0.11) = 0.4999, so r ≈ 0.0002. The key rate has reached zero.",
          "So a QBER of about 11% is the break-even point for this kind of protocol. Every real system must keep its QBER well below that, and every imperfection that helps Eve pushes the effective threshold lower.",
        ],
      },
    },
    {
      heading: "The Lo–Chau proof of 1998–1999",
      paras: [
        "Lo and Chau posted “Unconditional Security of Quantum Key Distribution Over Arbitrarily Long Distances” to arXiv on 3 March 1998, and it was published in Science, volume 283, in 1999. In 2011 Lo’s CV listed it as his most cited paper, with 595 Google Scholar citations at the time. The paper gave a proof that QKD can be made unconditionally secure over a noisy channel of any length, under one large assumption: that Alice and Bob have fault-tolerant quantum computers.",
        "The protocol in the proof is entanglement based. Alice prepares many pairs of particles in a maximally entangled state and sends one half of each pair to Bob through the noisy channel, which Eve may control. If the pairs arrived untouched, Alice and Bob could each measure their halves and obtain perfectly correlated random bits that nobody else could know, because a maximally entangled pair cannot be entangled with anything else. Noise and Eve both damage the pairs. So Alice and Bob test a random sample to estimate how damaged they are and then run entanglement purification, a quantum procedure that turns many partly entangled pairs into fewer nearly perfect ones. Only after that do they measure.",
        "The clever part, as the abstract says, is a chain of reductions. The noisy quantum protocol is shown to be equivalent to a noiseless quantum one, and that in turn to a noiseless classical problem, which can be analysed with ordinary probability theory. Because the sample Alice and Bob test is random, Eve cannot know which pairs will be checked, so the error rate in the sample is, with high probability, close to the error rate in the remaining pairs. That classical sampling statement is enough to show that purification will succeed and that the final key is secret.",
        "The assumption of fault-tolerant quantum computers is a real limitation: nobody could run the Lo–Chau protocol in 1999, and nobody can run it at scale today. Its value was conceptual. It showed that unconditional security of key distribution is possible in principle and supplied the entanglement-purification picture that later, simpler proofs reused to cover the BB84 protocol, which needs only single-photon preparation and measurement. The same picture underlies much of Lo’s later work with Gottesman, including a paper on security proofs with two-way classical communication that his CV lists among his most cited.",
      ],
    },
    {
      heading: "From MagiQ to Toronto",
      paras: [
        "In 1999 Lo left HP Labs for MagiQ Technologies in New York, a company formed to build commercial quantum cryptography systems. His CV gives his title there as Chief Scientist and Senior Vice President for R&D from 1999 to 2002, and lists him afterwards as a consulting scientist and member of its international advisory board from 2003 to 2005. In the Optica biography this appears in a short list of earlier roles alongside the Institute for Advanced Study and HP Labs.",
        "In 2001, while at MagiQ, he co-founded the journal Quantum Information & Computation with Sam Braunstein and served as its managing editor until 2008. The University of Toronto’s engineering department describes him as the journal’s founding managing editor.",
        "In 2002 he joined the University of Toronto as an Associate Professor holding a Canada Research Chair, with appointments in the Department of Electrical and Computer Engineering and the Department of Physics. His CV records a Premier’s Research Excellence Award and an Ontario Outstanding Researcher award in 2003, the same year he was co-winner of the Outstanding Young Researcher Award of the Overseas Chinese Physics Association. In 2004 he co-founded the university’s Centre for Quantum Information and Quantum Control and served on its management committee until 2011. He was a Scholar of the Canadian Institute for Advanced Research from 2005, a Visiting Professor at the Perimeter Institute in 2006–2007, and a long-term visitor at the Kavli Institute for Theoretical Physics in Santa Barbara in 2009. He also designed a graduate course, ECE1531F, Quantum Information Theory.",
        "At Toronto his theory work ran alongside experiments. The engineering department’s 2023 article notes that the first decoy-state experiments were done with Li Qian, an optical communications researcher in the same department, and the arXiv records for the decoy-state experiment and the 2008 hacking paper list Bing Qi and Yi Zhao among the co-authors. That combination of proof and test bench, inside one university group, is what made the next ten years of his work possible. He was promoted to full Professor in 2009, when his Canada Research Chair was renewed as a chair in quantum information.",
      ],
    },
    {
      heading: "GLLP: security proofs for imperfect devices",
      paras: [
        "Proofs like Lo–Chau assume ideal parts. Real QKD systems in the early 2000s did not use single photons. They used attenuated laser pulses, weak coherent states, whose photon number follows a Poisson distribution, and detectors whose efficiency could differ slightly between the two bases. In December 2002 Daniel Gottesman, Hoi-Kwong Lo, Norbert Lütkenhaus and John Preskill posted “Security of quantum key distribution with imperfect devices”, now known by the authors’ initials as GLLP.",
        "Their abstract says they prove BB84 secure when the adversary has partial control of the source and detector, provided the flaws are small and basis dependent, and that they give a general lower bound on the asymptotic key rate. They then estimate the rate for weak coherent sources with random phases, detectors with basis-dependent efficiency, and misaligned sources and detectors. By 2011 Lo’s CV listed it with 243 citations.",
        "The central idea for laser sources is tagging. Imagine that some of the detected signals carry a tag that tells Eve everything about the bit, for instance because the pulse contained two photons and Eve kept one. Alice and Bob do not know which signals are tagged, only an upper bound on their fraction. GLLP showed that privacy amplification can still be applied to the whole key as long as it is strong enough to wipe out what Eve learned from the untagged part, with the tagged part treated as fully known to her. If a fraction Ω of detections is untagged and the overall error rate is E, the worst case puts all the errors on the untagged signals, so their error rate is at most E/Ω.",
        "This made security proofs for real lasers possible but showed a harsh trade-off. If Alice and Bob must assume that many of their detections could be multi-photon, Ω is small and the key disappears. With early analysis that meant using very weak pulses and accepting short distances. The decoy-state method, discussed below, was the answer: it gives a tight estimate of Ω instead of a pessimistic one.",
      ],
      worked: {
        title: "The GLLP trade-off: how the untagged fraction controls the key",
        steps: [
          "Per detected signal, a simplified GLLP rate is R = Ω[1 − h(E/Ω)] − h(E), where Ω is the untagged fraction and E the observed QBER (taking error correction to be perfectly efficient).",
          "Fix E = 3%, so the error-correction cost is h(0.03) = 0.194.",
          "If Ω = 0.8: E/Ω = 0.0375, h = 0.231, so R = 0.8 × 0.769 − 0.194 = 0.421 bits per detection.",
          "If Ω = 0.5: E/Ω = 0.06, h = 0.327, so R = 0.5 × 0.673 − 0.194 = 0.142.",
          "If Ω = 0.3: E/Ω = 0.10, h = 0.469, so R = 0.3 × 0.531 − 0.194 = −0.035, which means no key at all.",
          "Same equipment, same error rate, but the key falls from 0.42 to nothing as the assumed share of possibly compromised detections rises. Estimating Ω well is therefore worth as much as better hardware.",
        ],
      },
    },
    {
      heading: "The photon-number-splitting problem",
      paras: [
        "A laser pulse attenuated to an average of μ photons does not contain exactly μ photons. The number in each pulse is random, following the Poisson distribution P(n) = e^(−μ) μⁿ / n!. Most pulses are empty, some hold one photon and a few hold two or more. A pulse with two identical photons is a gift to an eavesdropper: she can split one off, store it, let the other continue to Bob, and measure her copy later once the basis is announced. She learns the bit and causes no errors.",
        "Loss makes it worse. Long fibre absorbs most photons, so Bob expects to see very few clicks. Eve, sitting near Alice with a lossless channel of her own, can block the single-photon pulses entirely and pass only the multi-photon ones to Bob. If multi-photon pulses are common enough to account for all the clicks Bob expects, Bob sees a normal click rate and a normal error rate, and Eve knows the whole key. This is the photon-number-splitting attack.",
        "The table shows how many multi-photon pulses a weak laser produces at different settings. The worked example then checks whether Eve could hide a full attack at 100 km.",
      ],
      table: {
        caption: "Photon-number statistics of a phase-randomised weak laser pulse (Poisson distribution, computed)",
        head: ["Mean photon number μ", "Empty P(0)", "One photon P(1)", "Two or more P(n≥2)", "Share of non-empty pulses with 2+ photons"],
        rows: [
          ["0.1", "0.905", "0.090", "0.0047", "4.9%"],
          ["0.5", "0.607", "0.303", "0.090", "22.9%"],
          ["1.0", "0.368", "0.368", "0.264", "41.8%"],
        ],
      },
      worked: {
        title: "Can Eve hide a photon-number-splitting attack at 100 km?",
        steps: [
          "Typical telecom fibre loses about 0.2 dB per km, so 100 km gives 20 dB of loss: a transmittance of 10^(−20/10) = 0.01. Treat Bob’s detector as part of that 1% for simplicity.",
          "With μ = 0.5, the honest probability that Bob gets a click from a pulse is about 1 − e^(−0.01 × 0.5) = 0.0050, or 0.5%.",
          "The probability that a pulse leaves Alice with two or more photons is 0.090, or 9%.",
          "Eve can therefore block every single-photon pulse and forward only a fraction 0.0050 / 0.090 ≈ 5.5% of the multi-photon pulses through her own perfect channel. Bob’s click rate stays at 0.5%.",
          "Every click Bob now sees comes from a pulse Eve has split, so she knows every bit, and she introduced no errors.",
          "Conclusion: without some extra test, a standard BB84 system with μ = 0.5 at 100 km is completely insecure, even though nothing looks wrong. Lowering μ helps, but it also lowers the honest key rate in proportion.",
        ],
      },
    },
    {
      heading: "Decoy states: Hwang’s idea and the Lo–Ma–Chen protocol",
      paras: [
        "The first proposal to fight this attack with decoy pulses came from Won-Young Hwang, whose paper was posted to arXiv in November 2002 and published in Physical Review Letters in 2003. Hwang suggested that Alice randomly replace some signal pulses with brighter multi-photon decoys and that Alice and Bob compare how the decoys and the signals are lost. If the decoys get through suspiciously well, Eve is favouring multi-photon pulses and the protocol aborts.",
        "Lo, Ma and Chen’s paper, posted on 31 October 2004 and published in Physical Review Letters volume 94 in 2005, turned this into a practical method with a security proof. Their abstract notes that QKD had already been demonstrated over 150 km of commercial telecom fibre but argues that nearly all such experiments were insecure in principle because of real-world imperfections, and that decoy states could make most of them secure with essentially the same hardware. The CQT announcement of 2026 describes Lo as having helped develop decoy-state QKD; the University of Toronto article credits his group with proving the method’s information-theoretic security and, with Li Qian, demonstrating it first.",
        "The key insight is that the eavesdropper cannot tell which pulses are decoys. Once phases are randomised, a pulse of intensity μ and a pulse of intensity ν that both happen to hold, say, two photons are physically identical. So Eve’s attack must treat every n-photon pulse the same way, whatever intensity it came from. Write Yₙ for the probability that an n-photon pulse produces a click at Bob. Then the observed click rate at each intensity is a known Poisson-weighted sum of the same unknown Yₙ. By using several intensities, typically a signal, a weak decoy and a vacuum, Alice and Bob get several equations in the same unknowns and can bound the single-photon yield Y₁ and the single-photon error rate tightly. That bound feeds straight into the GLLP formula as the untagged fraction.",
        "In practice this changed the scaling. Without decoys, security at long distance required very weak pulses, and the key rate fell roughly with the square of the channel transmittance. With decoys, a mean photon number near the optimum can be used and the rate falls roughly in proportion to the transmittance, which is the same scaling one would have with a perfect single-photon source. In 2011 the paper had 286 citations in Lo’s CV; the University of Toronto article of 2023 says decoy-state QKD is used by companies including Toshiba and Verizon.",
      ],
      worked: {
        title: "How a decoy catches the attack from the previous section",
        steps: [
          "Alice now mixes signal pulses with μ = 0.5 and decoy pulses with ν = 0.1, choosing at random which is which. Channel transmittance is still 0.01.",
          "Honest expectation for the decoy: click probability 1 − e^(−0.01 × 0.1) ≈ 0.00100 per decoy pulse.",
          "Eve’s attack forwards about 5.53% of multi-photon pulses and no single-photon ones. She cannot see which intensity a pulse came from, so the same rule applies to decoys.",
          "For ν = 0.1, the share of pulses with two or more photons is 0.0047. Under the attack the decoy click probability is 0.0047 × 0.0553 ≈ 0.00026.",
          "Ratio observed to expected for the decoy: 0.00026 / 0.00100 ≈ 0.26. The signal pulses look normal, but the decoys arrive at about a quarter of the honest rate.",
          "Alice and Bob compare the two rates after transmission and see the mismatch at once. To hide, Eve would have to forward single-photon pulses too, which gives Alice and Bob genuine single-photon key.",
        ],
      },
    },
    {
      heading: "The first decoy-state experiments",
      paras: [
        "Theory and experiment followed closely in Toronto. On 24 March 2005, a few months after the decoy-state proposal and before its journal publication, Yi Zhao, Bing Qi, Xiongfeng Ma, Hoi-Kwong Lo and Li Qian posted “Experimental Quantum Key Distribution with Decoy States”. Their abstract describes the first experimental implementation of decoy-state QKD. They modified a commercial QKD system and reported a secure key rate of 165 bits per second over 15 km of telecom fibre, about one quarter of the theoretical limit. With the same parameters, a protocol without decoy states could not extract any secure key at all. The paper appeared in Physical Review Letters (volume 96) in 2006.",
        "Fifteen kilometres is short by later standards, and 165 bits per second is slow compared with modern systems, but those were not the point. The experiment showed that the decoy method could be added to existing hardware by changing how pulse intensities are set, and that it turned a system with no provable secure key into one with a meaningful rate. The Optica biography lists this as the first experimental demonstration of the decoy-state protocol.",
        "The table below collects dated results from the arXiv and journal pages we opened. It is not a ranking of groups; it shows how the methods Lo co-developed carried through into longer and more robust demonstrations, some of them by other teams.",
      ],
      table: {
        caption: "Selected dated results connected to Lo’s security work (from the arXiv pages listed in the sources)",
        head: ["Year posted", "Paper", "Key number reported", "Lo an author?"],
        rows: [
          ["2002", "Hwang, decoy-state proposal (PRL 2003)", "Concept, no experiment", "No"],
          ["2004", "Lo, Ma, Chen, decoy-state protocol (PRL 2005)", "Notes earlier QKD over 150 km of telecom fibre", "Yes"],
          ["2005", "Zhao et al., first decoy-state experiment (PRL 2006)", "165 bit/s over 15 km", "Yes"],
          ["2007", "Zhao et al., time-shift attack (PRA 2008)", "About 4% success probability for Eve", "Yes"],
          ["2011", "Lo, Curty, Qi, MDI-QKD (PRL 2012)", "Security argued over about 200 km", "Yes"],
          ["2016", "Yin et al., MDI-QKD (PRL)", "404 km ultralow-loss fibre, 311 km standard fibre", "No"],
        ],
      },
    },
    {
      heading: "Quantum hacking: attacking a commercial system",
      paras: [
        "A security proof is a theorem about a model. If the real device behaves differently from the model, the theorem no longer applies. Lo’s group made this concrete. On 24 April 2007 Yi Zhao, Chi-Hang Fred Fung, Bing Qi, Christine Chen and Hoi-Kwong Lo posted a paper demonstrating a time-shift attack against a commercial QKD system; it was published in Physical Review A volume 78 in 2008. The Optica biography describes the group as the first to successfully hack a commercial QKD system.",
        "The attack targets the detectors. Bob’s system uses two single-photon detectors, one for bit 0 and one for bit 1, which are switched on in a short window around the expected arrival time of each pulse. In practice the two detectors’ efficiency curves are not perfectly aligned in time. If a pulse arrives slightly early, one detector may be more likely to click than the other; if it arrives slightly late, the reverse. Eve can shift each pulse a little earlier or later. She does not need to measure anything. By choosing the shift, she biases which detector is likely to fire and so gains information about Bob’s bit.",
        "The abstract reports that Eve had a non-negligible probability, about 4%, of breaking the security of the system under test, and it ties the weakness to the detection efficiency loophole known from Bell inequality experiments. Four per cent may sound small, but security claims are meant to hold with failure probabilities that are astronomically small, so any attack with a percentage-level success rate is a serious break.",
        "The University of Toronto article of 2023 says these attacks on the first commercial systems informed later improvements. They also changed the research agenda. If detectors are the weakest part of a QKD system, there are two choices: model every detector flaw, which is a contest with an ever-growing list of attacks, or design a protocol in which the detector does not need to be trusted at all. Lo and his collaborators chose the second.",
      ],
    },
    {
      heading: "Measurement-device-independent QKD",
      paras: [
        "On 7 September 2011 Lo, Marcos Curty and Bing Qi posted “Measurement-device-independent quantum key distribution”, published in Physical Review Letters volume 108 in 2012. The idea reverses the usual roles. Alice and Bob both become senders. Each prepares weak laser pulses in BB84 states, using decoy intensities, and sends them to a third station in the middle, called Charlie, which may be run by the eavesdropper. Charlie is supposed to interfere the two pulses and perform a Bell-state measurement, announcing which of the four entangled Bell states, if any, he projected onto.",
        "Why does this remove detector attacks? Think of it as time-reversed entanglement-based QKD. In the forward version a source in the middle sends entangled pairs to Alice and Bob, who measure. In MDI-QKD Alice and Bob prepare and Charlie measures. A successful Bell-state measurement correlates Alice’s and Bob’s states, and Charlie’s announcement tells them how to flip their bits so that the bits match. Because Charlie never learns which basis or bit was used, his announcement alone carries no key. Whatever he does with his detectors, honest or not, the security check on Alice and Bob’s data reveals any interference. All detector side channels are removed by construction, because the detectors are no longer inside the trusted perimeter.",
        "The abstract argues that the scheme doubles the secure distance achievable with conventional lasers compared with standard decoy-state QKD, works with standard optical components and low-efficiency detectors, and supports secure long-distance QKD over about 200 km even with seriously flawed detectors. It contrasts this with fully device-independent QKD, which removes trust in every device but needs near-perfect detector efficiency; the MDI key rate is described as many orders of magnitude higher. The 2023 Toronto article calls MDI-QKD standard in the field.",
        "MDI-QKD has its own assumption: Alice’s and Bob’s sources must be characterised and trusted, and the two pulses must arrive at Charlie indistinguishable in time, frequency and polarisation so that they can interfere. Matching two independent lasers over hundreds of kilometres is demanding. Even so, the approach has been pushed far. In June 2016 a team led from China, with no co-authorship by Lo, reported MDI-QKD over 404 km of ultralow-loss fibre and 311 km of standard fibre using a four-intensity decoy method.",
      ],
      worked: {
        title: "A loss budget for MDI-QKD over 200 km",
        steps: [
          "Take standard fibre at 0.2 dB/km. Over 200 km from Alice to Bob that is 40 dB, a transmittance of 10^(−4).",
          "In MDI-QKD Charlie sits in the middle, so each arm is 100 km: 20 dB, a transmittance of 0.01 per arm.",
          "A Bell-state measurement needs both photons, so the joint arrival probability is 0.01 × 0.01 = 10^(−4), the same as the end-to-end loss. MDI does not beat loss; it matches the scaling of an ordinary link.",
          "With linear optics, a Bell-state measurement identifies at most two of the four Bell states, so at most half of the joint arrivals give a usable announcement: about 5 × 10^(−5) per pulse pair before detector efficiency.",
          "What MDI gains is not more photons but more trust: every one of those rare events is secure even if Charlie’s detectors are controlled by Eve. That is why the protocol pays off at long distance, where detectors’ dark counts and flaws would otherwise dominate.",
        ],
      },
    },
    {
      heading: "All-photonic repeaters and the distance problem",
      paras: [
        "Every fibre QKD protocol in this profile loses key rate roughly in proportion to the channel transmittance, and transmittance falls exponentially with distance. The University of Toronto physics department’s report of 15 April 2015 states that more than 90 per cent of photons are lost over distances greater than 50 km. Amplifiers cannot help, because amplifying an unknown quantum state would copy it. The standard answer is a quantum repeater: intermediate stations that create entanglement over short links and then join the links by entanglement swapping.",
        "Most repeater designs need quantum memories, matter systems that can store a photon’s state while waiting for the neighbouring link to succeed, plus an efficient interface between light and matter. Those memories are hard to build. In 2015 Koji Azuma and Kiyoshi Tamaki of NTT, with Lo, published in Nature Communications a design that uses only photons. According to the university’s report, it relies on highly entangled cluster states that tolerate photon loss, needs no matter quantum memories or light–matter interfaces, uses optical elements already demonstrated in proof-of-principle form, and can work at room temperature.",
        "Lo explained the motivation in the department’s report: “Our motivation was to design a means for communicating securely and reliably over long distances.” The report adds that he saw the work as preparation for future networks of quantum computers that would need to exchange information. The Centre for Quantum Technologies’ announcement of his 2026 Optica award lists the all-photonic approach to repeaters next to decoy-state and MDI-QKD among his contributions.",
        "An all-photonic repeater is a design, not yet a deployed network. Generating large cluster states of photons on demand is itself a hard experimental problem, and the sources we opened do not report a working repeater chain built on this scheme. The proposal’s value is that it changes which components are needed, replacing long-lived memories with fast photonic processing.",
      ],
      worked: {
        title: "Why direct transmission runs out of photons",
        steps: [
          "At 0.2 dB/km, 50 km gives 10 dB of loss: transmittance 10^(−1) = 0.1. Ninety per cent of photons are lost, matching the figure in the University of Toronto report.",
          "At 100 km: 20 dB, transmittance 0.01.",
          "At 300 km: 60 dB, transmittance 10^(−6). A source emitting a billion pulses per second would get only about a thousand photons per second to the far end, before detector losses.",
          "At 600 km: 120 dB, transmittance 10^(−12): about one photon every 1,000 seconds from the same source.",
          "Doubling the distance squares the loss factor. A repeater breaks the link into short segments so that each segment loses only a modest fraction, and the overall rate falls much more slowly with distance.",
        ],
      },
    },
    {
      heading: "What the work does not show, and where it stands in 2026",
      paras: [
        "Each of Lo’s main results has a clear boundary. The Lo–Chau proof assumes fault-tolerant quantum computers and is a statement of principle. GLLP covers small, characterised flaws, not arbitrary misbehaviour. Decoy states fix the multi-photon problem in the source but say nothing about detectors. MDI-QKD removes trust in the detectors but still assumes that Alice’s and Bob’s sources behave as modelled. None of these protocols removes the need for an authenticated classical channel, which in practice means sharing some initial secret or using classical authentication. And none of them lifts the exponential loss of fibre, which is why repeaters matter.",
        "Lo, Curty and Tamaki’s review “Secure quantum key distribution”, published in Nature Photonics in 2014 and posted to arXiv in May 2015, sets out these limits directly. Its abstract says it examines the existing security model, including its assumptions, strengths and weaknesses, then surveys experimental progress, quantum hacking and countermeasures. The honest message of the review, and of his career, is that QKD security is a chain of assumptions, and the job of the theorist is to shorten that chain step by step.",
        "Lo’s work also moved toward commercial use. According to the University of Toronto’s 2023 article, in 2019 he co-founded Quantum Bridge Technologies in Toronto with his postdoc Mattia Montagna to commercialise quantum-safe security; the CQT announcement of 2026 describes the start-up as working on quantum-safe communication and quantum repeaters. In the same article Lo is quoted as saying that “The growth in quantum cryptography over the last few years has been truly impressive.” These are the company’s and the researcher’s own descriptions, not independent assessments of products.",
        "The Optica biography, updated for the 2026 award, lists him as Principal Investigator at the Centre for Quantum Technologies in Singapore and as Professor of Physics and Provost’s Chair Professor at the National University of Singapore for 2025–2028, and records an earlier role at the University of Hong Kong as Research Division Director and Chair Professor. The sources we opened do not give the dates of the Hong Kong appointment or say whether his Toronto position continues alongside the Singapore one, so we do not state either.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Insecurity of quantum bit commitment",
      year: "1996–1997",
      description:
        "With H. F. Chau, argued that all proposed quantum bit commitment schemes are insecure, because the committing party can keep an entangled system and delay her measurement until opening time. The result, published in Physical Review Letters in 1997, showed that quantum mechanics does not make every cryptographic task unconditionally secure and helped mark key distribution out as a special case.",
    },
    {
      title: "Unconditional security of QKD over long distances",
      year: "1998–1999",
      description:
        "With Chau, proved in Science that quantum key distribution over a noisy channel of any length can be made unconditionally secure, assuming fault-tolerant quantum computers. The proof reduces a noisy entanglement-purification protocol to a classical sampling problem, an approach later reused in simpler proofs for practical BB84.",
    },
    {
      title: "GLLP security with imperfect devices",
      year: "2002–2004",
      description:
        "With Gottesman, Lütkenhaus and Preskill, proved BB84 secure when sources and detectors have small basis-dependent flaws and gave a lower bound on the key rate for weak laser pulses, basis-dependent detector efficiency and misalignment. The tagging idea from this paper is the standard way to account for multi-photon pulses.",
    },
    {
      title: "Practical decoy-state QKD",
      year: "2004–2006",
      description:
        "With Xiongfeng Ma and Kai Chen, built on Hwang’s decoy proposal to give a practical decoy-state protocol with a security proof, so that ordinary attenuated lasers achieve key rates that scale like a single-photon source. With Li Qian’s group the team then made the first decoy-state experiment: 165 bit/s over 15 km of fibre.",
    },
    {
      title: "Demonstrated hacking of a commercial QKD system",
      year: "2007–2008",
      description:
        "With Yi Zhao and colleagues, showed experimentally that a time-shift attack exploiting mismatched detector efficiencies gave an eavesdropper about a 4% chance of breaking a commercial system. The work showed that detector imperfections were the most pressing gap between proofs and products.",
    },
    {
      title: "Measurement-device-independent QKD",
      year: "2011–2012",
      description:
        "With Marcos Curty and Bing Qi, proposed a protocol in which Alice and Bob both send pulses to an untrusted relay that performs a Bell-state measurement. Every detector side channel is removed by design, while standard lasers and detectors suffice. Later experiments by other groups reached 404 km of ultralow-loss fibre.",
    },
    {
      title: "All-photonic quantum repeaters",
      year: "2015",
      description:
        "With Koji Azuma and Kiyoshi Tamaki of NTT, designed a quantum repeater that uses only photons in loss-tolerant cluster states, without matter quantum memories or light–matter interfaces, and that could in principle operate at room temperature. The 2026 announcement of his Optica award by the Centre for Quantum Technologies lists it among his main contributions.",
    },
  ],
  honors: [
    { year: "1986", name: "Prince Philip Scholarship, Friends of Cambridge University in Hong Kong" },
    { year: "1987", name: "Junior Scholar and Osborne Prize, Trinity College, Cambridge" },
    { year: "1988", name: "Senior Scholar, Trinity College, Cambridge" },
    { year: "1989", name: "Mathison Prize, Trinity College, Cambridge" },
    { year: "2003", name: "Co-winner, Outstanding Young Researcher Award, Overseas Chinese Physics Association" },
    { year: "2003", name: "Premier’s Research Excellence Award (Ontario)" },
    { year: "2003", name: "Canada Research Chair (renewed 2008)" },
    { year: "2005", name: "Scholar, Canadian Institute for Advanced Research (Fellow from 2010)" },
    { year: "2007", name: "NSERC Discovery Accelerator Supplement Award" },
    { year: "2019", name: "Fellow of Optica" },
    { year: "2022", name: "CAP-INO Medal for Outstanding Achievement in Applied Photonics" },
    { year: "2026", name: "Leonard Mandel Quantum Optics Award, Optica" },
    { year: "Year not stated", name: "Fellow of the American Physical Society and of the IEEE" },
    { year: "Year not stated", name: "IEEE Photonics Society Quantum Electronics Award; QCMC International Quantum Award" },
  ],
  publications: [
    { title: "Is Quantum Bit Commitment Really Possible?", year: "1997", venue: "Physical Review Letters 78, 3410 (with H. F. Chau)", url: "https://arxiv.org/abs/quant-ph/9603004" },
    { title: "Unconditional Security of Quantum Key Distribution Over Arbitrarily Long Distances", year: "1999", venue: "Science 283 (with H. F. Chau)", url: "https://arxiv.org/abs/quant-ph/9803006" },
    { title: "Security of quantum key distribution with imperfect devices", year: "2002 (arXiv)", venue: "arXiv:quant-ph/0212066 (with D. Gottesman, N. Lütkenhaus, J. Preskill)", url: "https://arxiv.org/abs/quant-ph/0212066" },
    { title: "Decoy State Quantum Key Distribution", year: "2005", venue: "Physical Review Letters 94, 230504 (with X. Ma, K. Chen)", url: "https://arxiv.org/abs/quant-ph/0411004" },
    { title: "Experimental Quantum Key Distribution with Decoy States", year: "2006", venue: "Physical Review Letters 96, 070502 (Y. Zhao, B. Qi, X. Ma, H.-K. Lo, L. Qian)", url: "https://arxiv.org/abs/quant-ph/0503192" },
    { title: "Quantum Hacking: Experimental demonstration of time-shift attack against practical quantum key distribution systems", year: "2008", venue: "Physical Review A 78, 042333 (Y. Zhao, C.-H. F. Fung, B. Qi, C. Chen, H.-K. Lo)", url: "https://arxiv.org/abs/0704.3253" },
    { title: "Measurement-device-independent quantum key distribution", year: "2012", venue: "Physical Review Letters 108, 130503 (with M. Curty, B. Qi)", url: "https://arxiv.org/abs/1109.1473" },
    { title: "Secure quantum key distribution", year: "2014", venue: "Nature Photonics review (with M. Curty, K. Tamaki)", url: "https://arxiv.org/abs/1505.05303" },
  ],
  legacy: [
    "Lo’s influence is easiest to see in what a QKD security claim now has to say. Before GLLP and the decoy-state method, many experiments reported distances and bit rates without a proof that applied to their laser source. After them, a credible experiment states its intensities, estimates single-photon yields from decoys, and plugs those into a finite security formula. The decoy method is now part of the default design of laser-based QKD, and the University of Toronto reports that companies including Toshiba and Verizon use it.",
    "The second legacy is a method of work: prove, attack, repair. His group proved security for imperfect devices, then attacked a commercial system to find the imperfections the models missed, then designed MDI-QKD so that the most vulnerable component no longer needed to be trusted. That cycle, in which hacking results feed directly into new protocols, has become a recognised subfield of quantum cryptography, surveyed in his 2014 review with Curty and Tamaki.",
    "MDI-QKD itself became a platform. It led to long-distance demonstrations by other groups, including the 404 km result of 2016, and its central idea, letting an untrusted middle station do the measuring, is the starting point for later protocols that interfere light from two senders at a central node. It also made a network picture natural: many users can send to one shared, untrusted measurement hub.",
    "His work on what quantum cryptography cannot do is as lasting as his work on what it can. The bit commitment result with Chau is still the standard reference point for why secure two-party computation needs extra assumptions even in a quantum world. Students meet it early, because it explains why key distribution is singled out as the flagship application of quantum cryptography.",
  ],
  misconceptions: [
    {
      myth: "Lo invented the decoy-state idea from scratch.",
      fact: "Won-Young Hwang proposed decoy pulses against the photon-number-splitting attack in a paper posted in 2002 and published in 2003. Lo, Ma and Chen’s 2005 paper gave the practical protocol and security analysis, and Lo’s group with Li Qian made the first decoy-state experiment. The Centre for Quantum Technologies describes Lo as having helped develop decoy-state QKD, and the University of Toronto says his group developed the technique around 2005; both the earlier proposal and his contribution are part of the record.",
    },
    {
      myth: "The Lo–Chau proof made practical QKD systems provably secure in 1999.",
      fact: "The proof assumed Alice and Bob have fault-tolerant quantum computers, which did not exist then and do not exist at the needed scale now. Its importance was showing that unconditional security is possible in principle and providing a method. Proofs for practical BB84 with real lasers came later, through work including GLLP and decoy states.",
    },
    {
      myth: "MDI-QKD is fully device independent.",
      fact: "MDI-QKD removes trust in the measurement devices only. Alice’s and Bob’s sources must still be characterised and behave as modelled. Fully device-independent QKD removes trust in all devices but, according to the MDI paper’s abstract, needs near-unity detector efficiency and gives far lower key rates.",
    },
    {
      myth: "Quantum hacking shows QKD is broken.",
      fact: "The 2008 time-shift attack broke one implementation by exploiting a detector flaw that the security model did not include. It showed that proofs must match hardware, not that the physics fails. The response was better modelling and protocols such as MDI-QKD that remove the detector from the trusted set.",
    },
  ],
  faq: [
    {
      q: "Who is Hoi-Kwong Lo?",
      a: "He is a physicist working on quantum cryptography and quantum communication. He studied mathematics at Trinity College, Cambridge, and took a PhD in physics at Caltech under John Preskill in 1994. After positions at the Institute for Advanced Study, HP Labs Bristol and MagiQ Technologies, he joined the University of Toronto in 2002 in electrical and computer engineering and physics. In 2026 Optica listed him at the National University of Singapore and the Centre for Quantum Technologies.",
    },
    {
      q: "What is decoy-state quantum key distribution?",
      a: "It is a way to run BB84 securely with an ordinary attenuated laser instead of a true single-photon source. Alice randomly varies the intensity of her pulses. Because an eavesdropper cannot tell which intensity a pulse had, comparing the click rates and error rates at each intensity lets Alice and Bob estimate how many of their detections came from single-photon pulses. Those detections are the ones known to be safe, and the key rate is computed from them.",
    },
    {
      q: "What problem does MDI-QKD solve?",
      a: "Detectors are the easiest place to attack a QKD system, as Lo’s own group showed in 2008. In measurement-device-independent QKD, Alice and Bob only send light; the measuring is done by an untrusted relay in the middle that performs a Bell-state measurement. Since the relay’s announcement contains no key information and any cheating shows up in Alice and Bob’s checks, all detector side-channel attacks are removed by design, with standard lasers and detectors.",
    },
    {
      q: "What did the Lo–Chau paper prove?",
      a: "Published in Science in 1999, it proved that quantum key distribution can be made unconditionally secure over a noisy channel of arbitrary length, provided the users have fault-tolerant quantum computers. The protocol distributes entangled pairs, tests a random sample, and purifies the rest before measuring. The proof reduces the problem to classical probability, showing that the sampled error rate reliably bounds the error rate of the unsampled pairs.",
    },
    {
      q: "What is the GLLP paper and why is it cited so often?",
      a: "GLLP is the 2002 paper by Gottesman, Lo, Lütkenhaus and Preskill on the security of QKD with imperfect devices. It showed that BB84 stays secure with small, basis-dependent flaws in sources and detectors, and gave a lower bound on the key rate for weak laser pulses, misalignment and unequal detector efficiencies. Its tagging argument is the standard way multi-photon pulses are handled, and decoy-state analyses feed their estimates into it.",
    },
    {
      q: "Why is quantum bit commitment impossible when QKD is possible?",
      a: "In QKD, Alice and Bob trust each other and only defend against an outsider. In bit commitment they distrust each other. Lo and Chau showed that if a commitment perfectly hides the bit from Bob, Alice can keep an entangled system and later transform it to open whichever value she wants. The very property that protects Bob gives Alice room to cheat, so no protocol of this kind can be secure for both sides.",
    },
    {
      q: "What was the first decoy-state experiment?",
      a: "Posted in March 2005 by Yi Zhao, Bing Qi, Xiongfeng Ma, Hoi-Kwong Lo and Li Qian, and published in Physical Review Letters in 2006, it modified a commercial QKD system to use decoy states. It achieved a secure key rate of 165 bits per second over 15 km of telecom fibre, about a quarter of the theoretical limit, while a protocol without decoys gave no secure key with the same settings.",
    },
    {
      q: "What is a time-shift attack?",
      a: "It exploits the fact that a QKD receiver’s two detectors do not have identical efficiency at every instant of their detection window. By delaying or advancing each pulse slightly, an eavesdropper makes one detector more likely to click than the other and so gains information about the bit, without measuring the photon. Lo’s group demonstrated this against a commercial system and reported about a 4% probability that Eve could break its security.",
    },
    {
      q: "What is an all-photonic quantum repeater?",
      a: "A quantum repeater extends entanglement over long distances by splitting a link into shorter segments and joining them. Most designs need quantum memories. The 2015 design by Azuma, Tamaki and Lo uses only photons in highly entangled cluster states that tolerate loss, with no matter memories or light–matter interfaces, and could in principle run at room temperature. It is a theoretical design; the sources we opened do not report a working chain.",
    },
    {
      q: "Has Lo been involved with companies?",
      a: "Yes. His CV records that he was Chief Scientist and Senior Vice President for R&D at MagiQ Technologies in New York from 1999 to 2002, and later a consultant there. The University of Toronto reports that in 2019 he co-founded Quantum Bridge Technologies in Toronto with postdoc Mattia Montagna to commercialise quantum-safe security. Descriptions of products come from the company and university, not independent testing.",
    },
    {
      q: "What awards has he received?",
      a: "The sources we opened list, among others, a Prince Philip Scholarship to Cambridge in 1986, college prizes at Trinity, a 2003 Premier’s Research Excellence Award in Ontario, Canada Research Chairs from 2003, Fellowship of Optica in 2019, the 2022 CAP-INO Medal for Outstanding Achievement in Applied Photonics, and Optica’s 2026 Leonard Mandel Quantum Optics Award. Optica also lists him as a Fellow of the APS and IEEE, without dates.",
    },
  ],
  famousQuote: {
    text: "Our motivation was to design a means for communicating securely and reliably over long distances.",
    source: "University of Toronto Department of Physics news, “Quantum cryptography at the speed of light”, 15 April 2015",
  },
  related: [
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "Decoy state", href: "/dictionary/decoy-state" },
    { label: "MDI-QKD", href: "/dictionary/mdi-qkd" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "No-cloning theorem", href: "/learn/no-cloning-theorem" },
    { label: "Quantum repeater", href: "/dictionary/quantum-repeater" },
    { label: "Single-photon detector", href: "/dictionary/single-photon-detector" },
    { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    { label: "BB84 quantum key lab", href: "/bb84-quantum-key-lab" },
  ],
  relatedPeople: ["john-preskill", "daniel-gottesman", "charles-bennett", "gilles-brassard", "sandu-popescu", "artur-ekert"],
  reviewed: "December 2026",
  sources: [
    { title: "Optica biography: Hoi-Kwong Lo", url: "https://www.optica.org/History/Biographies/bios/Hoi-Kwong_Lo", note: "Education at Cambridge and Caltech, current NUS and CQT roles (Provost’s Chair 2025–2028), earlier HKU, IAS, HP Labs and MagiQ roles, promotion to full professor in 2009, fellowships and awards, and the group’s firsts in decoy experiments and hacking." },
    { title: "Hoi-Kwong Lo, curriculum vitae (University of Toronto)", url: "https://www.comm.toronto.edu/~hklo/Hoi-Kwong%20Lo.pdf", note: "Degrees and years, PhD thesis title and adviser, dated positions 1994–2009, scholarships and awards with years, journal co-founding, CQIQC, patents, edited books and 2011 citation counts. No birth date or place is given." },
    { title: "University of Toronto ECE: Professor Hoi-Kwong Lo wins prestigious medal for advancing quantum technology", url: "https://ece.utoronto.ca/?p=33824", note: "2022 CAP-INO Medal (article January 2023), cross-appointment in physics, Quantum Bridge co-founded in 2019 with Mattia Montagna, decoy-state and MDI-QKD summaries, Toshiba and Verizon use, and quotes from Lo." },
    { title: "Centre for Quantum Technologies: Hoi-Kwong Lo receives the 2026 Leonard Mandel Quantum Optics Award", url: "https://www.cqt.sg/?p=21789", note: "Award announced 19 February 2026, his CQT PI role and joint NUS Provost’s Chair appointment, the award’s history, and Quantum Bridge’s focus on quantum-safe communication and repeaters." },
    { title: "University of Toronto Physics: Quantum cryptography at the speed of light", url: "https://www.physics.utoronto.ca/news-and-events/news/physics-news/quantum-cryptography-at-the-speed-of-light/", note: "15 April 2015 report on the all-photonic repeater paper in Nature Communications with Azuma and Tamaki of NTT, the 90% loss over 50 km figure, and Lo’s quoted motivation." },
    { title: "arXiv: Is Quantum Bit Commitment Really Possible? (Lo and Chau)", url: "https://arxiv.org/abs/quant-ph/9603004", note: "Submission date 4 March 1996, abstract describing the EPR-type cheating attack, and the DOI for Physical Review Letters 78, 3410." },
    { title: "arXiv: Unconditional Security of Quantum Key Distribution Over Arbitrarily Long Distances (Lo and Chau)", url: "https://arxiv.org/abs/quant-ph/9803006", note: "Submission date 3 March 1998, Science 283 DOI, and the abstract’s fault-tolerant quantum computer assumption and noisy-to-classical reduction." },
    { title: "arXiv: Security of quantum key distribution with imperfect devices (GLLP)", url: "https://arxiv.org/abs/quant-ph/0212066", note: "Authors, December 2002 submission, and the abstract’s scope: small basis-dependent flaws, key rate bound, weak coherent sources, detector efficiency mismatch and misalignment." },
    { title: "arXiv: Quantum Key Distribution with High Loss: Toward Global Secure Communication (Hwang)", url: "https://arxiv.org/abs/quant-ph/0211153", note: "The earlier decoy-state proposal: submission November 2002, PRL 91, 057901 (2003), and the abstract’s decoy method against photon-number-splitting attacks." },
    { title: "arXiv: Decoy State Quantum Key Distribution (Lo, Ma, Chen)", url: "https://arxiv.org/abs/quant-ph/0411004", note: "Submission 31 October 2004, PRL 94, 230504 DOI, and the abstract’s 150 km context and claim that decoys secure most experiments with the same hardware." },
    { title: "arXiv: Experimental Quantum Key Distribution with Decoy States (Zhao, Qi, Ma, Lo, Qian)", url: "https://arxiv.org/abs/quant-ph/0503192", note: "Submission 24 March 2005, PRL 96, 070502 DOI, and the reported 165 bit/s over 15 km, about a quarter of the theoretical limit." },
    { title: "arXiv: Quantum Hacking: time-shift attack against practical QKD systems (Zhao, Fung, Qi, Chen, Lo)", url: "https://arxiv.org/abs/0704.3253", note: "Submission 24 April 2007, Physical Review A 78, 042333 (2008), and the reported 4% success probability via the detection efficiency loophole." },
    { title: "arXiv: Measurement-device-independent quantum key distribution (Lo, Curty, Qi)", url: "https://arxiv.org/abs/1109.1473", note: "Submission 7 September 2011, PRL 108, 130503 DOI, and the abstract’s claims on removing detector attacks, doubling distance and about 200 km." },
    { title: "arXiv: Measurement device independent quantum key distribution over 404 km optical fibre (Yin et al.)", url: "https://arxiv.org/abs/1606.06821", note: "June 2016 submission, author list (Lo not an author), 404 km ultralow-loss and 311 km standard fibre with a four-intensity decoy method." },
    { title: "arXiv: Secure Quantum Key Distribution (Lo, Curty, Tamaki)", url: "https://arxiv.org/abs/1505.05303", note: "Review article with DOI 10.1038/nphoton.2014.149, arXiv posting May 2015, and the abstract’s scope: security model assumptions, experimental progress and quantum hacking." },
  ],
};
