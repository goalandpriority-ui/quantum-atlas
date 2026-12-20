import type { Person } from "../people";

export const person: Person = {
  slug: "gilles-brassard",
  name: "Gilles Brassard",
  birthplace: "Montréal, Canada (his US National Academy of Sciences directory entry says he was born and raised in Montréal)",
  nationality: "Canadian (described as a Canadian computer scientist in ACM’s March 2026 Turing Award release and by Cornell University)",
  field: "Computer science: cryptography, quantum information science and quantum algorithms",
  affiliations: [
    "Université de Montréal (bachelor’s and master’s degrees)",
    "Cornell University (PhD in theoretical computer science, 1979, under John E. Hopcroft)",
    "Université de Montréal, Department of Computer Science and Operations Research (assistant professor 1979, associate professor 1983, professor 1988)",
    "Canada Research Chair in Quantum Information Science (2001–2021)",
    "QuSoft, Amsterdam (Turing Chair for Quantum Software at the University of Amsterdam, December 2020 to November 2022)",
  ],
  era: "foundations",
  shortBio:
    "Montréal computer scientist who co-invented BB84 quantum key distribution with Charles Bennett and co-authored quantum teleportation, entanglement distillation and amplitude amplification.",
  whyTheyMatter:
    "Brassard came to quantum mechanics as a cryptographer. His Cornell thesis was on the mathematical foundations of cryptography, and a conversation with Charles Bennett in 1979 turned that interest towards photons. Together they published BB84 in December 1984, the first protocol that lets two people agree a secret key whose safety rests on physics rather than on a hard maths problem, and in October 1989 they ran its first working exchange. Brassard then co-authored quantum teleportation (1993), the purification of noisy entanglement (1995), the 1997 proof that quantum computers cannot search a random oracle faster than the square root of its size, and amplitude amplification. ACM named him and Bennett the 2025 Turing Award recipients on 18 March 2026.",
  life: [
    { year: "Before 1979", event: "Earns bachelor’s and master’s degrees at the Université de Montréal." },
    { year: "1979", event: "Completes a PhD in theoretical computer science at Cornell University at the age of 24, advised by John E. Hopcroft." },
    { year: "1979", event: "Joins the Université de Montréal as an assistant professor, and meets Charles Bennett while swimming off Puerto Rico during a conference." },
    { year: "1983", event: "Promoted to associate professor at the Université de Montréal." },
    { year: "1984", event: "With Bennett, presents “Quantum cryptography: Public key distribution and coin tossing” (BB84) at a conference in Bangalore, India, in December." },
    { year: "1988", event: "Promoted to full professor at the Université de Montréal." },
    { year: "1989", event: "In October, the first convincingly successful quantum key exchange runs over about 32 cm of open air." },
    { year: "1991–1998", event: "Serves as editor-in-chief of the Journal of Cryptology." },
    { year: "1993", event: "The teleportation paper with Bennett, Crépeau, Jozsa, Peres and Wootters appears on 29 March; at Eurocrypt ’93 he and Louis Salvail present key reconciliation." },
    { year: "1995", event: "In November, posts the paper on purifying noisy entanglement with Bennett, Popescu, Schumacher, Smolin and Wootters." },
    { year: "1997", event: "Posts “Strengths and weaknesses of quantum computing” (January) and the quantum collision algorithm with Høyer and Tapp (May)." },
    { year: "2000", event: "Posts “Quantum amplitude amplification and estimation” with Høyer, Mosca and Tapp in May, and receives the Prix Marie-Victorin." },
    { year: "2001", event: "Appointed Canada Research Chair in Quantum Information Science, a chair he held until 2021." },
    { year: "2013", event: "Elected a Fellow of the Royal Society of London and named an Officer of the Order of Canada." },
    { year: "2018", event: "Receives the Wolf Prize in Physics, shared with Bennett, in Jerusalem in May; Québec’s Chief Scientist calls him its first Canadian recipient." },
    { year: "2026", event: "On 18 March, ACM announces Bennett and Brassard as recipients of the 2025 ACM A.M. Turing Award." },
  ],
  story: [
    {
      heading: "Montréal, Cornell and a thesis on cryptography",
      paras: [
        "Gilles Brassard was born and raised in Montréal, according to his US National Academy of Sciences directory entry. No official page opened for this profile gives his date of birth; Cornell reports only that he finished his doctorate in 1979, aged 24.",
        "He studied computer science at the Université de Montréal, where he took both a bachelor’s and a master’s degree, according to ACM’s award release. He then moved to Cornell University for a PhD in theoretical computer science. His adviser was John E. Hopcroft, whom ACM’s release identifies as the 1986 Turing Award laureate, so adviser and student both went on to receive computing’s best-known prize.",
        "Cornell describes his graduate work as being on the mathematical foundations of cryptography. In the late 1970s public-key cryptography rested on computational hardness: it assumes that certain problems, such as factoring a large number, take an impractically long time. Work in that area asks of any scheme what exactly the attacker must be unable to do, and whether that is proved or only believed. Quantum key distribution would answer the first question in an unusual way: the attacker’s limit comes from the rules of measurement, not from computing time.",
        "After Cornell he returned to Montréal. Academia Europaea’s profile lists him as an assistant professor at the Université de Montréal from 1979, an associate professor from 1983 and a full professor from 1988. He has spent his whole career there.",
      ],
    },
    {
      heading: "A swim in Puerto Rico and a forgery-proof bank note",
      paras: [
        "The collaboration that produced BB84 began by chance. Cornell reports that in 1979, when Brassard was presenting his graduate work at a conference, he met Charles Bennett, a physicist at IBM Research, while the two were swimming off the coast of Puerto Rico. Bennett proposed a bank note based on quantum mechanics that could not be counterfeited.",
        "ACM’s release says BB84 was inspired by Stephen Wiesner, whom it calls the pair’s “late collaborator”. In a quantum bank note, information written into the polarisation of single photons, using bases chosen at random, cannot be read by someone who does not know the bases, because a measurement in the wrong basis gives a random answer and changes the photon. A forger trying to copy such a note would damage it.",
        "The next step was to find the cryptographic task hiding in this. A bank note stays in one place and is checked by a bank that knows the secret bases. A secret key has to be created between two people who may share nothing at the start. The pair’s answer was to send photons one by one and then talk openly about what had happened: the quantum channel does the hiding, and an ordinary public channel does the bookkeeping.",
        "The collaboration lasted about four decades, according to ACM, and it paired a physicist at an industrial laboratory with a computer scientist at a university. It brought knowledge of photons and polarisers together with a cryptographer’s habit of defining exactly what an attacker may learn. Many of the results on this page carry both names.",
      ],
    },
    {
      heading: "A career built in Montréal",
      paras: [
        "The Academia Europaea profile gives a sense of how his standing grew through the 1990s: the Prix Urgel-Archambault and an E.W.R. Steacie Memorial Fellowship in 1992, the Steacie Prize in 1994, Scientist of the Year from the newspaper La Presse in 1995, and Fellowship of the Royal Society of Canada in 1996. Election in 2021 as an international member of the US National Academy of Sciences, in its physics section, shows a computer scientist’s work on information being judged as physics.",
        "He also served classical cryptography directly. CWI notes that he was editor-in-chief of the Journal of Cryptology from 1991 to 1998 and was elected a Fellow of the International Association for Cryptologic Research in 2006.",
        "In 2001 he became Canada Research Chair in Quantum Information Science, which ACM dates from 2001 to 2021. The Québec Chief Scientist’s office lists him as a member of the Centre de recherches mathématiques and of INTRIQ, a Québec institute for quantum information.",
        "In Europe he was elected to Academia Europaea in 2011, and CWI says he was involved with QuSoft, the Amsterdam quantum software centre launched in 2015, from its start, holding the Turing Chair for Quantum Software at the University of Amsterdam from December 2020 to November 2022.",
      ],
    },
    {
      heading: "How BB84 works",
      paras: [
        "BB84 is named after its authors and its year. The paper, “Quantum cryptography: Public key distribution and coin tossing”, appeared in the proceedings of an international conference on computers, systems and signal processing held in Bangalore, India, in December 1984, on pages 175 to 179. A retypeset open-access version was published in 2014 in Theoretical Computer Science for the paper’s thirtieth anniversary, and posted to arXiv in March 2020.",
        "The protocol uses two ways of encoding a bit in a photon’s polarisation. In the rectilinear basis, horizontal means 0 and vertical means 1. In the second basis, two other polarisations, chosen so that each is an equal mixture of horizontal and vertical, play the same roles. The 1989 apparatus described below used left- and right-circular polarisation for this second basis. What matters is that a photon prepared in one basis gives a completely random result when measured in the other.",
        "Alice, the sender, picks a random bit and a random basis for each photon and sends it. Bob, the receiver, picks a random basis for each measurement. Afterwards they talk over an ordinary public channel, which anyone may listen to but nobody can alter. Bob says which basis he used for each photon, never the result. Alice says which choices matched. They keep the bits where the bases matched, roughly half of them, and throw the rest away. This step is called sifting.",
        "Now suppose an eavesdropper, Eve, intercepts each photon, measures it and sends a replacement. She does not know Alice’s basis, so half the time she guesses wrong. When she guesses wrong her result is random and the photon she resends is in the wrong basis, so Bob’s result, even in Alice’s basis, is wrong half of those times. Alice and Bob detect her by revealing a random sample of their sifted bits and counting disagreements.",
      ],
      worked: {
        title: "Counting the cost of an intercept-and-resend attack on BB84",
        steps: [
          "Alice sends 4,000 photons and Bob detects all of them (an idealised case). For each photon the chance that Bob’s random basis matches Alice’s is 1/2, so sifting keeps about 4,000 × 1/2 = 2,000 bits.",
          "Eve intercepts every photon and measures each in a random basis. She picks the wrong basis with probability 1/2.",
          "When Eve’s basis is wrong, the photon she resends is in the wrong basis for Bob, so Bob’s result is wrong with probability 1/2. The error rate she causes in the sifted key is therefore 1/2 × 1/2 = 1/4, or 25%.",
          "If Alice and Bob reveal a random 200 of their sifted bits and compare them, they expect about 200 × 0.25 = 50 disagreements under this attack. Such a large excess over the noise level tells them to discard the key.",
          "If Eve intercepts only a fraction f of the photons, the extra error rate is about f/4: intercepting 10% adds about 2.5 percentage points, small but measurable against a known noise level.",
        ],
      },
    },
    {
      heading: "What BB84 promised, and what it did not",
      paras: [
        "Two older results, both mentioned in ACM’s release, show why BB84 mattered. In 1949 Claude Shannon proved that perfect secrecy needs a shared key at least as long as the message, which makes the one-time pad unbreakable but hard to use. Public-key cryptography solved key delivery by assuming certain problems are hard, and Peter Shor showed in 1994 that a large quantum computer would break the public-key systems in wide use.",
        "BB84 offers a different trade. It does not replace the one-time pad or a strong cipher; it supplies the key for one. The Breakthrough Prize Foundation’s summary says the key stays secret even against an eavesdropper with unlimited computing power, and the NAS directory describes Brassard’s quantum cryptography as a challenge to Shannon’s requirement of a prior shared secret as long as the message.",
        "There are conditions. Alice and Bob need an authenticated public channel, which in practice means sharing a small secret at the start, so BB84 is best seen as a way to expand a short secret into a long one. It also assumes devices behave as modelled; the 1989 experiment already had to budget for information leaked by multi-photon pulses.",
        "The 1984 paper was also honest about a failure. Its abstract proposes a coin-tossing protocol, in which two distrustful parties agree on a random bit, that resists ordinary cheating even by an adversary with unlimited computing power. But the same abstract notes that the Einstein–Podolsky–Rosen effect, which uses entangled pairs, can be used to subvert it. Roughly speaking, a cheater who holds entangled photons can postpone her choice until it suits her. The lesson, stated in the founding paper itself, is that quantum mechanics helps some cryptographic tasks more than others.",
      ],
    },
    {
      heading: "October 1989: the first working exchange",
      paras: [
        "For five years BB84 existed only on paper. Bennett and Brassard then built, with François Bessette and Louis Salvail of the Université de Montréal and John Smolin, then at UCLA, a tabletop system. Their full report, “Experimental Quantum Cryptography”, appeared in the Journal of Cryptology in 1992, volume 5, pages 3 to 28, after an earlier version at Eurocrypt ’90 in Aarhus, Denmark. The paper states that the first convincingly successful quantum exchange took place in October 1989.",
        "The quantum channel was about 32 centimetres of open air. A green light-emitting diode behind a 550 nanometre filter supplied the light, and Pockels cells, crystals whose effect on polarisation depends on an applied voltage, set each pulse to horizontal, vertical, left-circular or right-circular. Bob used another Pockels cell, a calcite Wollaston prism and two photomultiplier tubes, and an IBM PC played Alice, Bob and, optionally, Eve.",
        "The pulses were deliberately dim, with a mean of 0.12 photons per pulse in the data runs, to reduce the chance that a pulse carried two photons, one of which Eve could split off unnoticed. The price is that most pulses carry nothing: each reported run sent about 715,000 pulses to collect about 2,000 bits in matching bases.",
        "The paper reports two runs. In one, nobody eavesdropped, and the error rate came from imperfect alignment of the Pockels cells and from detector dark counts. In the other, a simulated eavesdropper intercepted part of the traffic. The table below gives the published figures. After error correction and privacy amplification, both runs produced keys, but the eavesdropped run produced a much shorter one, because Alice and Bob had to give up more bits to make Eve’s knowledge negligible.",
        "The experiment showed that the protocol could run on real, imperfect hardware and supplied the first concrete procedures for correcting errors and removing leaked information. Thirty-two centimetres is not a useful distance, but the method scaled: ACM’s 2026 release says variants of BB84 now run in operational networks over fibre and via satellite.",
      ],
      table: {
        caption: "The two published runs of the 1989 BB84 prototype (Journal of Cryptology, 1992), standard protocol",
        head: ["Quantity", "Run without eavesdropping", "Run with substantial eavesdropping"],
        rows: [
          ["Mean photons per pulse", "0.12", "0.12"],
          ["Sifted bits compared", "2,000", "2,000"],
          ["Errors found", "79 (3.95%)", "160 (8.00%)"],
          ["Estimated bits leaked to Eve", "about 466", "about 699"],
          ["Bits removed by privacy amplification", "625", "902"],
          ["Final secret key length", "754 bits", "105 bits"],
        ],
      },
    },
    {
      heading: "Cleaning up a noisy key: reconciliation and privacy amplification",
      paras: [
        "A quantum channel never delivers identical bit strings. Alice and Bob must first find and fix the differences, a step called reconciliation, and then shrink the result so that whatever Eve learned becomes worthless, a step called privacy amplification. CWI credits Brassard with extending BB84 through the Cascade error-correction protocol.",
        "The 1989 experiment used an early version of reconciliation: Alice and Bob permute their strings the same way, compare the parities of blocks in public, search any disagreeing block by halving to find the wrong bit, discard one bit per revealed parity, and repeat with larger blocks, finishing with random subset parity checks until 20 agree in a row.",
        "At Eurocrypt ’93, Brassard and Salvail analysed this task formally in “Secret-key reconciliation by public discussion”. Every parity bit spoken aloud leaks information, so the goal is to correct all errors while saying as little as possible. The abstract states three results: a protocol that leaks the theoretical minimum but cannot be run efficiently; efficient protocols that leak an arbitrarily small amount more than the minimum; and a practical protocol whose leakage stays close to the minimum for channels where each bit is wrong with probability up to 15%. That practical protocol is the one now known as Cascade.",
        "Privacy amplification then deals with the leakage. If Eve knows some number of bits’ worth of information about an n-bit string, Alice and Bob choose a random function from a suitable family, called universal hashing, and compute a shorter string. Provided they shorten by more than Eve’s information plus a safety margin, her expected knowledge of the result becomes tiny. In the 1989 run without eavesdropping, the paper estimates Eve’s remaining expected information at less than one millionth of a bit.",
      ],
      worked: {
        title: "How many parity bits must be revealed? Shannon’s limit applied to the 1989 data",
        steps: [
          "Information theory says that to reconcile n bits that differ independently with probability e, Alice and Bob must reveal at least n × h(e) bits, where h(e) = −e log₂ e − (1 − e) log₂(1 − e) is the binary entropy.",
          "For the run without eavesdropping, e = 79/2000 = 0.0395. Then h(0.0395) ≈ 0.0395 × 4.662 + 0.9605 × 0.0581 ≈ 0.184 + 0.056 ≈ 0.240.",
          "So the minimum public disclosure is about 2,000 × 0.240 ≈ 480 bits, almost a quarter of the string, even with a perfect protocol.",
          "For the eavesdropped run, e = 0.08 and h(0.08) ≈ 0.402, so the minimum is about 2,000 × 0.402 ≈ 804 bits.",
          "At e = 0.15, the upper end of the range in Brassard and Salvail’s abstract, h(0.15) ≈ 0.610: more than 60% of the string must be disclosed. This shows why errors are so costly, and why the eavesdropped run in 1989 ended with a 105-bit key instead of 754.",
        ],
      },
    },
    {
      heading: "Quantum teleportation, 1993",
      paras: [
        "“Teleporting an unknown quantum state via dual classical and Einstein–Podolsky–Rosen channels” was received on 2 December 1992 and published in Physical Review Letters, volume 70, issue 13, on 29 March 1993. Its authors are Charles Bennett of IBM, Gilles Brassard, Claude Crépeau, Richard Jozsa, then in Paris, Asher Peres of the Technion and William Wootters of Williams College.",
        "The problem: Alice holds a qubit in an unknown state. Measuring it gives one random bit and destroys the rest, and the no-cloning theorem forbids copying it. Can she still transfer the state to Bob?",
        "The answer is yes, if Alice and Bob share an entangled pair in advance. Alice makes a joint measurement on her unknown qubit and her half of the pair, a measurement in the basis of the four maximally entangled Bell states. This gives two classical bits. She sends them to Bob by any ordinary channel. Depending on which of four results she got, Bob applies one of four simple operations to his half of the pair, and it ends up in exactly the original state.",
        "The paper is careful about what this does not do. Alice’s original is destroyed in the process, as it must be to obey the no-cloning theorem. And teleportation cannot happen instantaneously or over a spacelike interval, because Bob cannot finish until the classical message arrives. For a system with N states rather than two, the paper gives the classical cost as 2 log₂ N bits.",
        "The Québec Chief Scientist’s office notes that the magazine Québec Science named teleportation one of the ten discoveries of 1993. Its later importance is practical: teleportation gives a way to move quantum information through a network using only entanglement prepared in advance and ordinary messages. ACM’s release links experimental work on related phenomena to the 2022 Nobel Prize in Physics.",
      ],
      worked: {
        title: "Teleporting the state 0.6|0⟩ + 0.8|1⟩",
        steps: [
          "Alice’s unknown qubit is a|0⟩ + b|1⟩ with a = 0.6 and b = 0.8. Check: 0.6² + 0.8² = 0.36 + 0.64 = 1, so the state is normalised. Alice and Bob share the pair (|00⟩ + |11⟩)/√2.",
          "Alice applies a CNOT from her unknown qubit to her half of the pair, then a Hadamard to the unknown qubit, and measures both, which amounts to the Bell measurement. Each outcome 00, 01, 10, 11 has probability 1/4 whatever a and b are, so it reveals nothing about the state.",
          "Bob’s qubit after each outcome is: 00 gives a|0⟩ + b|1⟩; 01 gives a|1⟩ + b|0⟩; 10 gives a|0⟩ − b|1⟩; 11 gives a|1⟩ − b|0⟩.",
          "Suppose Alice gets 11. Bob’s qubit is 0.6|1⟩ − 0.8|0⟩. Alice phones the two bits “1, 1” to Bob.",
          "Bob applies X (bit flip) because the second bit is 1: 0.6|0⟩ − 0.8|1⟩. Then he applies Z (phase flip) because the first bit is 1: 0.6|0⟩ + 0.8|1⟩. He now holds Alice’s original state.",
          "Before the two bits arrive, Bob’s qubit, averaged over the four equally likely outcomes, is completely random, so no signal travels faster than light. The cost is one entangled pair and 2 classical bits per qubit; for a three-state system the paper’s formula gives 2 log₂ 3 ≈ 3.17 bits.",
        ],
      },
    },
    {
      heading: "Repairing entanglement: distillation, 1995",
      paras: [
        "Teleportation needs a perfect entangled pair. Real pairs, sent through optical fibre, arrive damaged. In November 1995 Bennett, Brassard, Sandu Popescu, Benjamin Schumacher, John Smolin and William Wootters posted “Purification of noisy entanglement and faithful teleportation via noisy channels”, later published in Physical Review Letters volume 76.",
        "Two separated people, acting only on their own particles and talking over an ordinary channel, can turn many partly entangled pairs into fewer nearly perfect ones and then use those to teleport. This is the quantum counterpart of an error-correcting code.",
        "The abstract gives the key threshold. Write the quality of a shared pair as its singlet fraction F: the probability that it would pass a test for being the perfect entangled state. If F is greater than 1/2, distillation can produce a positive yield of perfect pairs. The paper gives upper and lower bounds on that yield.",
        "ACM’s release summarises the contribution as showing how imperfect entanglement could be strengthened into high-quality entanglement. The same combination of distillation and teleportation underlies proposed quantum repeaters, which would carry entanglement beyond the range at which fibre loss kills most photons.",
      ],
      worked: {
        title: "Why a singlet fraction of 1/2 is the dividing line",
        steps: [
          "A standard result in quantum information is that teleporting with a shared pair whose singlet fraction is F gives an average fidelity of (2F + 1)/3 for the teleported state, when averaged over all input states.",
          "For a perfect pair, F = 1, the fidelity is (2 + 1)/3 = 1: perfect teleportation.",
          "For F = 1/2 the fidelity is (1 + 1)/3 = 2/3 ≈ 0.667.",
          "A fidelity of 2/3 is also what Alice could achieve with no entanglement at all, by measuring her qubit and phoning the result for Bob to re-prepare. So a pair with F ≤ 1/2 is no better than a phone call.",
          "A pair with F = 0.9 would give (1.8 + 1)/3 ≈ 0.933 directly. The 1995 paper shows that any F above 1/2, even 0.6, can be refined by distillation towards F = 1, so the advantage of entanglement is recoverable exactly where it starts to exist.",
        ],
      },
    },
    {
      heading: "The limits of quantum search, 1997",
      paras: [
        "By the mid 1990s Shor’s factoring algorithm had raised a natural question: could a quantum computer solve NP-complete problems, such as scheduling or satisfiability, by trying all possible answers at once? Bennett, Ethan Bernstein, Brassard and Umesh Vazirani answered with a paper posted on 1 January 1997, “Strengths and weaknesses of quantum computing”, later published in a journal under the DOI 10.1137/S0097539796300933.",
        "Their method uses an oracle: a black box that answers yes or no to each candidate. A quantum computer may query the oracle on a superposition of candidates. The paper proves that relative to a randomly chosen oracle, with probability 1, a quantum computer cannot solve NP in time less than of order 2 to the power n/2, where n is the number of input bits. The abstract notes that Lov Grover’s search algorithm matches this bound, so the square-root speedup is the best possible for unstructured search.",
        "This is a statement about black boxes. It does not prove that quantum computers cannot solve NP-complete problems quickly; that would also prove P ≠ NP, which nobody has done. What it shows is that any fast quantum algorithm for such problems would have to exploit structure in the problem, as Shor’s algorithm exploits the periodic structure of modular arithmetic. Brute force with superposition is not enough.",
      ],
    },
    {
      heading: "Amplitude amplification and estimation",
      paras: [
        "Grover’s algorithm finds a marked item among N by repeatedly reflecting the quantum state. Brassard, Peter Høyer, Michele Mosca and Alain Tapp turned the trick into a general tool in “Quantum amplitude amplification and estimation”, posted to arXiv in May 2000 and later published in an American Mathematical Society volume.",
        "Suppose a quantum algorithm A gives a good answer, as judged by a yes-or-no check, with probability a. Classically you would run A about 1/a times. Alternating A, its inverse and two reflections finds a good answer with about 1/√a applications, whether or not a is known in advance. Applied on top of a good classical heuristic, the speedup is quadratic over that heuristic, not only over blind search.",
        "The paper’s main result goes further. By combining these reflections with the phase estimation idea from Shor’s algorithm, one can estimate a itself, a technique called amplitude estimation. The authors use it for approximate counting, finding how many good items exist, and obtain optimal quantum algorithms in several settings.",
        "The interest in amplitude estimation comes from precision. Estimating a probability by repeated sampling has an error that falls like 1 divided by the square root of the number of samples. Amplitude estimation, on an ideal machine, has an error that falls like 1 divided by the number of uses of A. To reach an error of 0.001 that is roughly a million samples classically against roughly a thousand quantum uses, before error-correction overheads.",
      ],
      worked: {
        title: "Boosting a 1-in-1,024 success chance",
        steps: [
          "Let a quantum procedure A succeed with probability a = 1/1024 ≈ 0.000977. Classically, repeating A until success takes 1024 tries on average.",
          "Define the angle θ by sin θ = √a = 1/32. Then θ = arcsin(1/32) ≈ 0.03126 radians.",
          "After k rounds of amplification the success probability is sin²((2k + 1)θ). It is largest when (2k + 1)θ is close to π/2, so k ≈ π/(4θ) − 1/2 ≈ 25.13 − 0.5 ≈ 24.6. Take k = 25.",
          "Check: (2 × 25 + 1) × 0.03126 = 51 × 0.03126 ≈ 1.594 radians, close to π/2 ≈ 1.571. sin²(1.594) ≈ 0.9995.",
          "Each round uses A once and its inverse once, plus the first run of A: 1 + 2 × 25 = 51 uses in total, against about 1,024 classically, a saving of about 1024/51 ≈ 20 times. Because the cost grows like 1/√a, the saving grows as a shrinks: for a = 1/1,048,576 it would be about 800 rounds against a million tries.",
        ],
      },
    },
    {
      heading: "Collisions and claws",
      paras: [
        "In May 1997 Brassard, Høyer and Tapp posted “Quantum algorithm for the collision problem”, published the following year in the proceedings of LATIN’98, the Third Latin American Symposium on Theoretical Informatics. A collision is a pair of different inputs that give the same output. Finding collisions is the standard attack on cryptographic hash functions, so the question has direct consequences for security.",
        "The paper considers r-to-one functions, where every output is produced by exactly r inputs, on a domain of size N. Its algorithm finds a collision with an expected number of function evaluations of order (N/r) to the power 1/3. For black-box functions, that beats the best possible classical algorithm, even one using randomness, which needs on the order of the square root of N/r evaluations because of the birthday paradox.",
        "The method is a new use of Grover’s search. Evaluate the function on about (N/r)^(1/3) random inputs and store the results, then use Grover’s algorithm to search the other inputs for one whose output matches the stored set. Balancing the two costs gives the cube root. The paper gives a similar algorithm for claws, matching inputs to two different functions, and a space-time trade-off.",
        "The result counts function evaluations, not total cost: the stored table of about (N/r)^(1/3) values must stay available to the quantum search, so the saving in queries is bought with memory. Even so, for a two-to-one function on 2⁶⁰ inputs it means about 830,000 evaluations instead of about 760 million, as the table shows.",
      ],
      table: {
        caption: "Order-of-magnitude query counts for black-box problems on N inputs (constants omitted; collision case for a two-to-one function, r = 2)",
        head: ["Problem and N", "Classical queries", "Quantum queries", "Quantum method"],
        rows: [
          ["Search, N = 2^20", "about 1,000,000", "about 1,000", "Grover, optimal by the 1997 bound"],
          ["Search, N = 2^40", "about 1.1 trillion", "about 1,000,000", "Grover"],
          ["Collision, N = 2^20", "about 720", "about 80", "Brassard–Høyer–Tapp"],
          ["Collision, N = 2^40", "about 740,000", "about 8,200", "Brassard–Høyer–Tapp"],
          ["Collision, N = 2^60", "about 760 million", "about 830,000", "Brassard–Høyer–Tapp"],
        ],
      },
    },
    {
      heading: "Pseudo-telepathy, foundations and later honours",
      paras: [
        "Academia Europaea lists among Brassard’s later fields entanglement and non-locality as resources, quantum communication complexity and the foundations of quantum mechanics, and CWI names quantum pseudo-telepathy and the classical simulation of entanglement. Pseudo-telepathy refers to games in which players who cannot communicate must give answers that satisfy a rule. With shared entanglement they can win every time, while players with only shared classical randomness cannot, so to a referee unaware of entanglement they seem to be signalling. Classical simulation asks the reverse: how many bits of real communication would fake an entangled pair’s correlations.",
        "The prizes of the last decade recognise the early work: the Wolf Prize in Physics (2018, with Bennett), the BBVA Foundation Frontiers of Knowledge Award and the Micius Quantum Prize (2019), and the 2023 Breakthrough Prize in Fundamental Physics, announced on 22 September 2022 for Bennett, Brassard, David Deutsch and Shor “for foundational work in the field of quantum information”. On 18 March 2026 ACM named Bennett and Brassard the recipients of the 2025 ACM A.M. Turing Award, which carries 1 million US dollars with financial support from Google.",
      ],
    },
    {
      heading: "Where quantum cryptography stands now",
      paras: [
        "Forty years after BB84, its descendants run outside laboratories. ACM’s March 2026 release states that variants of BB84 are used in operational quantum communication networks, over fibre and via satellite. A QKD link still needs dedicated optical hardware at both ends.",
        "Two issues shape the field today. The first is distance: photons are absorbed in fibre and the no-cloning theorem forbids simple amplification, so quantum repeaters built on teleportation and distillation remain a research goal. The second is implementation security: BB84’s proof assumes devices that behave as modelled, and variants called device-independent and measurement-device-independent QKD aim to reduce how much hardware must be trusted.",
        "Classical methods also compete. Post-quantum cryptography replaces factoring-based systems with mathematical problems believed to resist quantum computers and runs on existing networks. QKD’s distinctive claim, security against any future computing power, matters most for secrets that must stay safe for decades.",
        "The ideas in Brassard’s other papers have had a quieter but wider influence. Amplitude amplification and estimation are general tools that later quantum algorithms can call as subroutines. The 1997 square-root bound is part of the basic vocabulary of quantum complexity. Teleportation is the basic recipe for sending a quantum state using entanglement and ordinary messages.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "BB84 quantum key distribution",
      year: "1984",
      description:
        "With Charles Bennett, Brassard designed the first protocol for two parties with no shared secret to agree a random key over a quantum channel and a public channel. Single photons are prepared in one of two randomly chosen polarisation bases, and an eavesdropper’s measurements introduce detectable errors. The paper appeared in the December 1984 Bangalore conference proceedings and also proposed a coin-tossing protocol that, as its own abstract admits, entanglement can subvert.",
    },
    {
      title: "First experimental quantum key exchange",
      year: "1989–1992",
      description:
        "With Bennett, Bessette, Salvail and Smolin, Brassard built a prototype that exchanged keys over about 32 cm of open air in October 1989, using dim LED pulses of about 0.12 photons. The Journal of Cryptology report (1992) gives full error, leakage and key-length figures for runs with and without an eavesdropper, and describes the reconciliation and privacy amplification steps on which later systems built.",
    },
    {
      title: "Quantum teleportation",
      year: "1993",
      description:
        "As one of six authors with Bennett, Crépeau, Jozsa, Peres and Wootters, Brassard showed that an unknown quantum state can be transferred using one shared entangled pair and two classical bits per qubit. The original is destroyed, consistent with no-cloning, and the transfer cannot beat light because Bob must wait for the classical bits. The paper appeared in Physical Review Letters on 29 March 1993.",
    },
    {
      title: "Entanglement purification (distillation)",
      year: "1995–1996",
      description:
        "With Bennett, Popescu, Schumacher, Smolin and Wootters, Brassard showed that separated parties using local operations and classical messages can distil nearly perfect entangled pairs from many noisy ones whenever the singlet fraction exceeds 1/2. Combined with teleportation this allows faithful transfer of quantum information over noisy channels, an idea at the heart of proposed quantum repeaters.",
    },
    {
      title: "Quantum query lower bound and collision finding",
      year: "1997",
      description:
        "With Bennett, Bernstein and Vazirani, Brassard proved that relative to a random oracle a quantum computer cannot solve NP faster than of order 2^(n/2), matching Grover’s search. With Høyer and Tapp he gave a quantum algorithm finding collisions in r-to-one functions with of order (N/r)^(1/3) evaluations, beating every classical black-box method.",
    },
    {
      title: "Amplitude amplification and estimation",
      year: "2000",
      description:
        "With Høyer, Mosca and Tapp, Brassard generalised Grover’s algorithm so that any quantum procedure succeeding with probability a can be boosted with about 1/√a applications, whether or not a is known. Combining this with phase estimation gave amplitude estimation, which the paper uses for approximate counting with optimal quantum algorithms in several settings.",
    },
  ],
  honors: [
    { year: "1992", name: "Prix Urgel-Archambault; E.W.R. Steacie Memorial Fellowship" },
    { year: "1994", name: "Steacie Prize" },
    { year: "1996", name: "Fellow of the Royal Society of Canada" },
    { year: "2000", name: "Prix Marie-Victorin (Québec)" },
    { year: "2006", name: "Fellow of the International Association for Cryptologic Research; Rank Prize in Opto-Electronics; NSERC Award of Excellence" },
    { year: "2009", name: "Gerhard Herzberg Canada Gold Medal for Science and Engineering (CWI dates the presentation to June 2010)" },
    { year: "2010", name: "Honorary doctorate, ETH Zürich" },
    { year: "2011", name: "Killam Prize for Natural Sciences; foreign member of Academia Europaea" },
    { year: "2013", name: "Fellow of the Royal Society of London; Officer of the Order of Canada" },
    { year: "2014", name: "Honorary doctorate, University of Ottawa" },
    { year: "2015", name: "Honorary doctorate, Università della Svizzera italiana" },
    { year: "2017", name: "Officer of the Ordre national du Québec" },
    { year: "2018", name: "Wolf Prize in Physics (shared with Charles H. Bennett)" },
    { year: "2019", name: "BBVA Foundation Frontiers of Knowledge Award in Basic Sciences (shared with Bennett and Peter Shor); Micius Quantum Prize" },
    { year: "2021", name: "International member, US National Academy of Sciences" },
    { year: "2023", name: "Breakthrough Prize in Fundamental Physics (announced 22 September 2022; shared with Bennett, David Deutsch and Peter Shor)" },
    { year: "2025", name: "ACM A.M. Turing Award (announced 18 March 2026; shared with Charles H. Bennett)" },
  ],
  publications: [
    {
      title: "Quantum cryptography: Public key distribution and coin tossing (with C. H. Bennett)",
      year: "1984",
      venue: "Proceedings of the International Conference on Computers, Systems and Signal Processing, Bangalore, pp. 175–179; reprinted in Theoretical Computer Science 560 (2014) 7–11",
      url: "https://arxiv.org/abs/2003.06557",
    },
    {
      title: "Experimental quantum cryptography (with C. H. Bennett, F. Bessette, L. Salvail, J. Smolin)",
      year: "1992",
      venue: "Journal of Cryptology 5, 3–28",
      url: "https://eclass-b.uoa.gr/modules/document/file.php/PHYS253/Bennett1992_Article_ExperimentalQuantumCryptograph.pdf",
    },
    {
      title: "Secret-key reconciliation by public discussion (with L. Salvail)",
      year: "1994",
      venue: "Advances in Cryptology, EUROCRYPT ’93 (Springer)",
      url: "https://www.springerprofessional.de/secret-key-reconciliation-by-public-discussion/13576624",
    },
    {
      title: "Teleporting an unknown quantum state via dual classical and Einstein–Podolsky–Rosen channels (with Bennett, Crépeau, Jozsa, Peres, Wootters)",
      year: "1993",
      venue: "Physical Review Letters 70, 1895",
      url: "https://people.disim.univaq.it/~serva/teaching/Bennet.1993.pdf",
    },
    {
      title: "Purification of noisy entanglement and faithful teleportation via noisy channels (with Bennett, Popescu, Schumacher, Smolin, Wootters)",
      year: "1996",
      venue: "Physical Review Letters 76, 722 (arXiv November 1995)",
      url: "https://arxiv.org/abs/quant-ph/9511027",
    },
    {
      title: "Strengths and weaknesses of quantum computing (with Bennett, Bernstein, Vazirani)",
      year: "1997",
      venue: "arXiv quant-ph/9701001; journal version DOI 10.1137/S0097539796300933",
      url: "https://arxiv.org/abs/quant-ph/9701001",
    },
    {
      title: "Quantum algorithm for the collision problem (with P. Høyer, A. Tapp)",
      year: "1998",
      venue: "LATIN’98, LNCS 1380, pp. 163–169 (arXiv May 1997)",
      url: "https://arxiv.org/abs/quant-ph/9705002",
    },
    {
      title: "Quantum amplitude amplification and estimation (with P. Høyer, M. Mosca, A. Tapp)",
      year: "2000",
      venue: "arXiv quant-ph/0005055; later in an American Mathematical Society volume, DOI 10.1090/conm/305/05215",
      url: "https://arxiv.org/abs/quant-ph/0005055",
    },
  ],
  legacy: [
    "BB84 is the reference protocol of quantum cryptography. ACM’s 2026 release reports that variants run in operational networks over fibre and satellite. The 1989 prototype also fixed the shape of a QKD system: a quantum transmission, an error estimate, public reconciliation and privacy amplification, steps that later systems still perform.",
    "Teleportation and entanglement distillation turned entanglement from a puzzle in the foundations of physics into a resource that can be counted, spent and repaired. That change of view underlies proposals for quantum repeaters and quantum networks.",
    "Brassard’s career also shows a pattern that the field now takes for granted: computer scientists and physicists writing the same papers. A computer scientist receiving the Wolf Prize in Physics and election to the physics section of the US National Academy of Sciences, and then the Turing Award for the same body of work, is a measure of how completely the two disciplines merged in quantum information.",
  ],
  misconceptions: [
    {
      myth: "Brassard and Bennett won the Turing Award in 2023.",
      fact: "ACM calls it the 2025 ACM A.M. Turing Award and announced it on 18 March 2026. The 2023 date belongs to the Breakthrough Prize in Fundamental Physics, which was announced on 22 September 2022 and shared with David Deutsch and Peter Shor.",
    },
    {
      myth: "BB84 makes any real communication system unbreakable.",
      fact: "BB84’s security argument assumes ideal devices and an authenticated public channel. The 1989 prototype already had to budget for information leaked by multi-photon pulses, and any real device can depart from the ideal model in ways the proof does not cover. BB84 secures key creation in principle; implementations must be checked separately.",
    },
    {
      myth: "Quantum teleportation sends information faster than light or moves matter.",
      fact: "The 1993 paper states that teleportation cannot happen instantaneously or over a spacelike interval, because Bob needs two classical bits from Alice. Only a quantum state is transferred, and the original is destroyed, as the no-cloning theorem requires.",
    },
    {
      myth: "Quantum computers solve NP-complete problems by checking every answer at once.",
      fact: "Brassard’s 1997 paper with Bennett, Bernstein and Vazirani proves that, relative to a random oracle, quantum computers need of order 2^(n/2) steps, a square-root speedup and no more. Any faster algorithm would have to exploit special structure in the problem.",
    },
  ],
  faq: [
    {
      q: "What is Gilles Brassard best known for?",
      a: "He is best known as co-inventor, with Charles Bennett, of BB84, the first quantum key distribution protocol, presented in Bangalore in December 1984. He is also one of the six authors of the 1993 quantum teleportation paper, co-author of the 1995 entanglement purification paper, and first-listed author of the work on quantum amplitude amplification and estimation with Høyer, Mosca and Tapp. ACM credits him and Bennett with an essential role in establishing the foundations of quantum information science.",
    },
    {
      q: "Which year’s Turing Award did Brassard receive?",
      a: "ACM announced on 18 March 2026 that Charles Bennett and Gilles Brassard would receive the 2025 ACM A.M. Turing Award, for their essential role in establishing the foundations of quantum information science. The prize carries 1 million US dollars, with financial support from Google. ACM’s own release names it the 2025 award even though it was announced in 2026.",
    },
    {
      q: "How did Brassard meet Charles Bennett?",
      a: "According to the Cornell Chronicle, they met in 1979 while swimming off the coast of Puerto Rico, at a conference where Brassard was presenting his work. That graduate work was on the mathematical foundations of cryptography. Bennett proposed a quantum bank note that could not be counterfeited, and ACM’s release says BB84 was inspired by their late collaborator Stephen Wiesner. Their partnership lasted about four decades.",
    },
    {
      q: "Where did Brassard study?",
      a: "ACM’s release says he took bachelor’s and master’s degrees at the Université de Montréal and a PhD in theoretical computer science at Cornell University in 1979, under John E. Hopcroft, the 1986 Turing laureate. Cornell adds that his graduate work concerned the mathematical foundations of cryptography.",
    },
    {
      q: "When was Gilles Brassard born?",
      a: "None of the official pages opened for this profile gives his date of birth, so we do not state one. The US National Academy of Sciences directory says he was born and raised in Montréal, and the Cornell Chronicle says he completed his PhD in 1979 at the age of 24, which places his birth in the mid 1950s.",
    },
    {
      q: "What did the first BB84 experiment achieve?",
      a: "In October 1989 a prototype by Bennett, Bessette, Brassard, Salvail and Smolin exchanged keys over about 32 cm of open air using dim pulses of green LED light. In a run without eavesdropping, 2,000 sifted bits with a 3.95% error rate gave a 754-bit secret key; with substantial eavesdropping the error rate rose to 8% and the final key shrank to 105 bits, as reported in the Journal of Cryptology in 1992.",
    },
    {
      q: "Did Brassard also work on classical cryptography?",
      a: "Yes. Cornell describes his doctoral work as being on the mathematical foundations of cryptography, and CWI records that he edited the Journal of Cryptology from 1991 to 1998 and became a Fellow of the International Association for Cryptologic Research in 2006. His reconciliation work with Louis Salvail is itself classical information theory, applied to keys made with photons.",
    },
    {
      q: "What is Brassard’s nationality?",
      a: "ACM’s Turing Award release and the Cornell Chronicle both describe him as a Canadian computer scientist, and the Québec Chief Scientist’s office calls him the first Canadian to receive the Wolf Prize in Physics. The NAS directory says he was born and raised in Montréal. He is an Officer of the Order of Canada and of the Ordre national du Québec.",
    },
  ],
  related: [
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "BB84 quantum key lab", href: "/bb84-quantum-key-lab" },
    { label: "Quantum teleportation protocol", href: "/algorithms/quantum-teleportation-protocol" },
    { label: "Quantum amplitude amplification", href: "/algorithms/quantum-amplitude-amplification" },
    { label: "Quantum amplitude estimation", href: "/algorithms/quantum-amplitude-estimation" },
    { label: "Quantum collision finding", href: "/algorithms/quantum-collision-finding" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "No-cloning theorem", href: "/dictionary/no-cloning-theorem" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
  ],
  relatedPeople: ["charles-bennett", "stephen-wiesner", "william-wootters", "asher-peres", "lov-grover", "umesh-vazirani"],
  reviewed: "December 2026",
  sources: [
    {
      title: "ACM: Bennett and Brassard receive the 2025 ACM A.M. Turing Award (news release on EurekAlert!, 18 March 2026)",
      url: "https://www.eurekalert.org/news-releases/1120415",
      note: "ACM release: names the award as the 2025 Turing Award, announced 18 March 2026; citation, 1 million US dollar prize, Brassard described as a Canadian computer scientist; Montréal degrees, Cornell PhD 1979 under Hopcroft, Canada Research Chair 2001–2021; Wiesner as inspiration; Shannon 1949 and Shor 1994 context; BB84 variants in fibre and satellite networks.",
    },
    {
      title: "Cornell Chronicle: Alum Gilles Brassard receives Turing Award, highest CS honor (19 March 2026)",
      url: "https://www.news.cornell.edu/stories/2026/03/alum-gilles-brassard-receives-turing-award-highest-cs-honor",
      note: "PhD in 1979 at age 24 under John Hopcroft; graduate work on the mathematical foundations of cryptography; meeting Bennett in 1979 while swimming off Puerto Rico and Bennett’s quantum bank note idea.",
    },
    {
      title: "Academia Europaea member profile: Gilles Brassard",
      url: "https://ae-info.org/ae/User/Brassard_Gilles",
      note: "Positions with years (assistant professor 1979, associate 1983, professor 1988, Canada Research Chair 2001, renewed 2008 and 2015); election 2011; full dated list of awards from 1992 to 2019 used for the honours list.",
    },
    {
      title: "US National Academy of Sciences directory: Gilles Brassard",
      url: "https://www.nasonline.org/directory-entry/gilles-brassard-fczsyo/",
      note: "International member elected 2021, Section 13 (Physics), University of Montréal; states he was born and raised in Montréal; summary of research interests including Shannon’s prior-secret requirement. No birth date given.",
    },
    {
      title: "CWI: Gilles Brassard wins 2023 Breakthrough Prize in Fundamental Physics (26 September 2022)",
      url: "https://cwi.nl/en/news/gilles-brassard-wins-2023-breakthrough-prize-in-fundamental-physics",
      note: "Editor-in-chief of the Journal of Cryptology 1991–1998; IACR Fellow 2006; Herzberg Medal June 2010; Turing Chair for Quantum Software at UvA December 2020 to November 2022; QuSoft role; Cascade; pseudo-telepathy among research areas.",
    },
    {
      title: "Breakthrough Prize Foundation: Winners of the 2023 Breakthrough Prizes announced",
      url: "https://breakthroughprize.org/News/73",
      note: "2023 Breakthrough Prize in Fundamental Physics to Bennett, Brassard, Deutsch and Shor “for foundational work in the field of quantum information”; announced 22 September 2022; 3 million US dollar prize; BB84 security against unlimited computing power.",
    },
    {
      title: "Office of the Chief Scientist of Québec: Gilles Brassard receives the Wolf Prize in Physics (May 2018)",
      url: "https://www.scientifique-en-chef.gouv.qc.ca/en/gilles-brassard-receives-the-wolf-prize-in-physics",
      note: "Wolf Prize ceremony in Jerusalem, May 2018, shared with Bennett; first Canadian recipient; membership of CRM and INTRIQ; teleportation named one of Québec Science’s ten discoveries of 1993; Crépeau now at McGill.",
    },
    {
      title: "Bennett and Brassard, Quantum cryptography: Public key distribution and coin tossing (arXiv:2003.06557)",
      url: "https://arxiv.org/abs/2003.06557",
      note: "arXiv abstract page: original venue (Bangalore proceedings, December 1984, pp. 175–179), 2014 Theoretical Computer Science reprint, abstract on key distribution with no prior secret and the coin-tossing protocol subverted by EPR effects.",
    },
    {
      title: "Bennett, Bessette, Brassard, Salvail and Smolin, Experimental Quantum Cryptography, Journal of Cryptology 5 (1992)",
      url: "https://eclass-b.uoa.gr/modules/document/file.php/PHYS253/Bennett1992_Article_ExperimentalQuantumCryptograph.pdf",
      note: "Full paper copy: October 1989 first exchange, 32 cm air path, LED and Pockels cell apparatus, 0.12 photons per pulse, error counts, leakage estimates, compression and final key lengths for both runs, and the reconciliation procedure.",
    },
    {
      title: "Brassard and Salvail, Secret-Key Reconciliation by Public Discussion, EUROCRYPT ’93 (Springer)",
      url: "https://www.springerprofessional.de/secret-key-reconciliation-by-public-discussion/13576624",
      note: "Chapter page with abstract: minimal-leakage but inefficient protocol, efficient near-optimal protocols, and a practical protocol close to the minimum for error probabilities up to 15%.",
    },
    {
      title: "Bennett, Brassard, Crépeau, Jozsa, Peres and Wootters, Teleporting an unknown quantum state, Physical Review Letters 70 (1993)",
      url: "https://people.disim.univaq.it/~serva/teaching/Bennet.1993.pdf",
      note: "Copy of the published paper: authors and affiliations, volume 70 issue 13, received 2 December 1992, published 29 March 1993; two classical bits per qubit and 2 log₂ N in general; original destroyed; no instantaneous transfer.",
    },
    {
      title: "Bennett, Brassard, Popescu, Schumacher, Smolin and Wootters, Purification of noisy entanglement (arXiv:quant-ph/9511027)",
      url: "https://arxiv.org/abs/quant-ph/9511027",
      note: "arXiv abstract page: submitted 22 November 1995, DOI to Physical Review Letters 76, 722; distillation by local operations when singlet fraction exceeds 1/2; faithful teleportation over noisy channels.",
    },
    {
      title: "Bennett, Bernstein, Brassard and Vazirani, Strengths and weaknesses of quantum computing (arXiv:quant-ph/9701001)",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      note: "arXiv abstract page: submitted 1 January 1997; random-oracle bound of order 2^(n/2) for NP, matched by Grover; related result for NP ∩ coNP; journal DOI 10.1137/S0097539796300933.",
    },
    {
      title: "Brassard, Høyer and Tapp, Quantum algorithm for the collision problem (arXiv:quant-ph/9705002)",
      url: "https://arxiv.org/abs/quant-ph/9705002",
      note: "arXiv abstract page: submitted 1 May 1997; O((N/r)^(1/3)) expected evaluations for r-to-one functions; claw-finding variant and space-time trade-off; published in LATIN’98, LNCS 1380, pp. 163–169.",
    },
    {
      title: "Brassard, Høyer, Mosca and Tapp, Quantum amplitude amplification and estimation (arXiv:quant-ph/0005055)",
      url: "https://arxiv.org/abs/quant-ph/0005055",
      note: "arXiv abstract page: submitted 15 May 2000; about 1/√a applications for success probability a, known or unknown; amplitude estimation and approximate counting; DOI 10.1090/conm/305/05215.",
    },
  ],
};
