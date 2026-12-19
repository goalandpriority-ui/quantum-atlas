import type { Person } from "../people";

export const person: Person = {
  slug: "artur-ekert",
  name: "Artur Ekert",
  born: "1961",
  birthplace: "Wrocław, Poland",
  nationality: "Polish-British, as Polskie Radio described him in 2023 (born in Poland, working in the United Kingdom and Singapore)",
  field: "Quantum information science: quantum cryptography, quantum computation and the foundations of quantum theory",
  affiliations: [
    "University of Oxford, Mathematical Institute (Professor of Quantum Physics, from 2006)",
    "Merton College, Oxford (Junior Research Fellow from 1991; Professorial Fellow in Quantum Physics and Cryptography)",
    "National University of Singapore (Lee Kong Chian Centennial Professor, from 2006)",
    "Centre for Quantum Technologies, Singapore (Founding Director 2007–2020, then Distinguished Fellow)",
    "University of Cambridge (Leigh-Trapnell Professor of Quantum Physics, 2002–2006)",
    "Okinawa Institute of Science and Technology (Adjunct Professor, from 2020)",
  ],
  era: "algorithms",
  shortBio:
    "Oxford and Singapore physicist who in 1991 proposed key distribution secured by Bell’s theorem (E91) and led Singapore’s Centre for Quantum Technologies from 2007 to 2020.",
  whyTheyMatter:
    "In 1991 Artur Ekert showed that the strange correlations of entangled particles, the ones John Bell had used to rule out local hidden variables, could also be used to share a secret key and to catch an eavesdropper. That single letter in Physical Review Letters joined cryptography to the foundations of physics, and the idea that a Bell test itself certifies secrecy grew into device-independent key distribution, demonstrated with trapped ions in 2022. Ekert also co-wrote a 1996 review of Shor’s factoring algorithm, worked on entanglement purification and on a unified picture of quantum algorithms, and built Singapore’s Centre for Quantum Technologies from a few research groups into a centre of about 180 staff and students.",
  life: [
    { year: "1961", event: "Born in Wrocław, in south-western Poland, according to a 2023 Polskie Radio report." },
    { year: "Before 1991", event: "Studies physics at the Jagiellonian University in Kraków, then continues in physics at the University of Oxford." },
    { year: "1988", event: "Receives the Pirie-Reid Award of the University of Oxford, the earliest honour on his Academia Europaea record." },
    { year: "1991", event: "His single-author letter “Quantum cryptography based on Bell’s theorem” is received by Physical Review Letters on 18 April and published on 5 August, with the address Merton College and Physics Department, Oxford. He completes his Oxford DPhil the same year and becomes a Junior Research Fellow at Merton." },
    { year: "1992", event: "With John Rarity, Paul Tapster and G. Massimo Palma, publishes an optical design for entanglement-based key distribution using two unbalanced Mach-Zehnder interferometers (Physical Review Letters 69, 1 August 1992)." },
    { year: "1993–1994", event: "Visiting professor at the University of Innsbruck, Austria; begins a Royal Society Howe Fellowship." },
    { year: "1995", event: "Awarded the Maxwell Medal and Prize of the Institute of Physics." },
    { year: "1996", event: "Co-authors “Quantum privacy amplification” (arXiv, 30 April) with Deutsch, Jozsa, Macchiavello, Popescu and Sanpera, and the review “Quantum computation and Shor’s factoring algorithm” with Richard Jozsa (Reviews of Modern Physics, 1 July)." },
    { year: "2002–2006", event: "Leigh-Trapnell Professor of Quantum Physics at the University of Cambridge and professorial fellow of King’s College; also Temasek visiting professor in Singapore (2002–2005)." },
    { year: "2006", event: "Becomes Professor of Quantum Physics at Oxford’s Mathematical Institute and Lee Kong Chian Centennial Professor at the National University of Singapore." },
    { year: "2007", event: "Becomes founding Director of the Centre for Quantum Technologies, Singapore’s first research centre of excellence; receives the Royal Society’s Hughes Medal." },
    { year: "2016", event: "Elected a Fellow of the Royal Society and a member of the Academia Europaea (Informatics section)." },
    { year: "2019", event: "Receives a Micius Quantum Prize (theory) for entanglement-based key distribution, entanglement swapping and entanglement purification." },
    { year: "2020", event: "Hands the CQT directorship to José Ignacio Latorre on 27 July; stays on as Distinguished Fellow." },
    { year: "2023–2026", event: "Named for the Royal Society Milner Award (for 2024); receives the Commander’s Cross of the Order of Polonia Restituta (2025) and becomes a foreign member of the Polish Academy of Sciences (2026)." },
  ],
  story: [
    {
      heading: "From Wrocław and Kraków to Oxford",
      paras: [
        "Artur Ekert was born in 1961 in Wrocław, a city in south-western Poland. A September 2023 report by Polskie Radio, the Polish public broadcaster, gives the year and the city. It does not describe his schooling, so this profile says nothing about it.",
        "His university education began at the Jagiellonian University in Kraków, where he studied physics. The record kept by Tel Aviv University’s Institute for Advanced Studies, which hosted him as a senior professor from 2020 to 2023, lists physics at the Jagiellonian, then physics at Oxford, and finally a DPhil in physics from Oxford awarded in 1991. The same record places him at Merton College, Oxford, as a Junior Research Fellow and then Research Fellow from 1991 to 1994.",
        "Two smaller details from the Oxford years appear on his Academia Europaea page. In 1988 he received the Pirie-Reid Award from the University of Oxford. And in 1993 to 1994 he spent time as a visiting professor at the University of Innsbruck in Austria.",
        "Ekert’s 1991 letter was received by Physical Review Letters in April 1991, the year his Oxford doctorate was awarded. Within a few years he had co-authored papers with John Rarity and Paul Tapster on an optical design, and with David Deutsch and Richard Jozsa on noise and on quantum algorithms.",
        "A note on nationality. Polskie Radio’s headline called him a “Polish-British scientist”, and its text called him a “Polish-born Oxford University professor”. None of the institutional pages consulted for this profile states his citizenship, so the nationality field above repeats the broadcaster’s description and goes no further.",
      ],
    },
    {
      heading: "The 1991 letter and the career it launched",
      paras: [
        "The letter that made Ekert’s name has a single author, Artur K. Ekert, and the address “Merton College and Physics Department, Oxford University”. It was received on 18 April 1991 and published on 5 August 1991 in Physical Review Letters, volume 67, page 661, under the title “Quantum cryptography based on Bell’s theorem”. The abstract describes a practical use of a generalised form of Bell’s theorem for distributing a key, built on David Bohm’s version of the Einstein-Podolsky-Rosen thought experiment, with a test of Bell’s theorem used to reveal an eavesdropper.",
        "The better-known prepare-and-measure scheme, BB84, named after Charles Bennett and Gilles Brassard, has one party send single photons in randomly chosen polarisation bases. In Ekert’s scheme a source between the two parties emits entangled pairs and both sides only measure, and the security check is a statistical test borrowed from experiments on the foundations of quantum mechanics.",
        "The Royal Society’s Fellow page says that in 1991 he invented entanglement-based quantum cryptography, which stimulated research worldwide, and he showed that Bell’s inequalities can be used to detect eavesdropping. The Micius Quantum Foundation used similar language in 2019, citing him for “his invention of entanglement-based quantum key distribution”, together with entanglement swapping and entanglement purification.",
        "The decade after 1991 brought a run of appointments. His Academia Europaea record lists a Royal Society Howe research fellowship, a professorship of physics at Oxford with a tutorship at Keble College from 1998 to 2002, a visiting post at NTT Basic Research Laboratories in Japan in 2000, and the Leigh-Trapnell chair of quantum physics at Cambridge, with a fellowship at King’s College, from 2002 to 2006. In 2006 he returned to Oxford as Professor of Quantum Physics at the Mathematical Institute and became Lee Kong Chian Centennial Professor at the National University of Singapore.",
        "The records differ on small dates: the Tel Aviv record gives the Howe Fellowship as 1993 to 2000 and the Academia Europaea record as 1994 to 2001, and this profile reports both.",
      ],
    },
    {
      heading: "The problem E91 solves: sharing a key",
      paras: [
        "Cryptography has one scheme that is provably unbreakable: the one-time pad. Alice and Bob share a random string of bits, the key, as long as the message. Alice combines her message with the key bit by bit using the exclusive-or operation (XOR: 0 with 0 gives 0, 1 with 1 gives 0, anything else gives 1) and sends the result. Bob applies the same key and recovers the message. If the key is truly random, used once and known only to Alice and Bob, the ciphertext tells an outsider nothing at all, because every possible message is equally consistent with it.",
        "The catch is the phrase “known only to Alice and Bob”. Before they can use the pad, they have to get the same random key into two places without anyone else copying it. Classical methods either rely on couriers, or on public-key mathematics whose security rests on problems believed to be hard, such as factoring large numbers. The second option is exactly what Shor’s algorithm threatens, a point the Oxford news office made again when Ekert and Renato Renner wrote about privacy in Nature in 2014.",
        "Quantum key distribution attacks the delivery problem with physics instead of computational hardness. The parties exchange quantum systems, measure them, and talk over an ordinary public channel that anyone may listen to but no one may alter. The quantum part produces correlated random bits; the public discussion turns them into a key and estimates how much an eavesdropper could know. If the estimate is too high, they discard everything and try again.",
        "In BB84 the evidence of eavesdropping is a raised error rate, because measuring an unknown quantum state generally disturbs it. Ekert located the evidence somewhere else: in whether the measured correlations are strong enough to break a Bell inequality. If they are, the outcomes cannot have been written down in advance by anyone, an eavesdropper included.",
      ],
    },
    {
      heading: "Entanglement and Bell’s theorem in plain terms",
      paras: [
        "E91 runs on entangled pairs. The standard example is two spin-½ particles, or two qubits, in the singlet state, written (|01⟩ − |10⟩)/√2. Whenever Alice and Bob measure along the same direction, their results are opposite: if Alice gets “up”, Bob gets “down”, and vice versa. If they measure along directions that differ by an angle θ, quantum mechanics predicts that the average of the product of their results (counting up as +1 and down as −1) is E(θ) = −cos θ.",
        "Perfect anticorrelation along one axis is not mysterious by itself; it could come from instructions packed with each pair. John Bell’s insight was that if every pair carried pre-written instructions for every possible measurement direction, then the correlations across several different pairs of directions would have to satisfy certain inequalities. Quantum mechanics predicts correlations that break those inequalities for well-chosen angles, and Bell experiments test exactly that prediction.",
        "The most used version is the CHSH inequality, named after Clauser, Horne, Shimony and Holt. Alice chooses between two settings a and a′, Bob between b and b′. Define S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′). Any model in which the outcomes are fixed in advance by shared local information, and in which neither side’s choice affects the other’s result, obeys |S| ≤ 2. Quantum mechanics allows |S| up to 2√2, about 2.83, a value known as the Tsirelson bound.",
        "For a physicist, a violation shows that nature is not locally pre-scripted. Ekert read the same mathematics as a cryptographer. If the outcomes were pre-scripted, someone could hold a copy of the script, and that someone could be an eavesdropper. If Alice and Bob observe |S| close to 2√2, no such script exists, and the outcomes used for the key were not determined until they measured. The Bell test is both a fundamental experiment and a security audit.",
      ],
      worked: {
        title: "Computing the CHSH value for the singlet state",
        steps: [
          "Choose Alice’s settings a = 0° and a′ = 90°, and Bob’s settings b = 45° and b′ = 135°. Use E(a,b) = −cos(a − b).",
          "E(a,b) = −cos(0° − 45°) = −cos 45° = −0.7071.",
          "E(a,b′) = −cos(0° − 135°) = −cos 135° = +0.7071.",
          "E(a′,b) = −cos(90° − 45°) = −cos 45° = −0.7071, and E(a′,b′) = −cos(90° − 135°) = −cos 45° = −0.7071.",
          "S = E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′) = −0.7071 − 0.7071 − 0.7071 − 0.7071 = −2.8284.",
          "So |S| = 2.83 = 2√2, larger than the local bound of 2 by a factor of √2 ≈ 1.414. No set of pre-written answers can reproduce this.",
        ],
      },
    },
    {
      heading: "How an E91-style exchange works, step by step",
      paras: [
        "The 1991 abstract gives the principle; the details below follow the usual textbook version. A source sends one particle of each singlet pair to Alice and the other to Bob. For every pair, Alice picks one of three measurement directions at random, 0°, 45° or 90°, and Bob independently picks one of 45°, 90° or 135°. Each records the direction and the result.",
        "After many pairs, they announce over the public channel which direction each of them used for each pair, but not the results. That splits the data into three groups. When both happened to measure along the same direction, 45° and 45° or 90° and 90°, their results are perfectly anticorrelated; Bob flips each of his bits and the pair now holds identical secret bits. When Alice used 0° or 90° and Bob used 45° or 135°, they have exactly the four combinations needed for the CHSH test, so they reveal those results publicly and compute S. The remaining combinations are discarded.",
        "If |S| comes out close to 2√2, the key bits are certified as unknown to anyone else. If |S| is close to or below 2, something has interfered with the pairs, either noise or an eavesdropper, and Alice and Bob abort.",
        "The table shows the fractions when all nine combinations of settings are equally likely: only about one pair in five becomes key. Real systems choose key settings far more often than test settings; the 2022 Oxford trapped-ion experiment discussed later set the probability of a test round at about 5.1 per cent.",
        "Notice what E91 asks of the source: nothing. The Bell test checks the pairs after the fact, so Alice and Bob need not trust whoever made them. In the 1991 picture they still had to trust their own measuring devices, and removing that assumption is what later work on device independence achieved.",
      ],
      table: {
        caption: "Uses of the nine equally likely setting combinations in the textbook E91 exchange (Alice 0°, 45°, 90°; Bob 45°, 90°, 135°)",
        head: ["Setting pairs (Alice, Bob)", "Number of combinations", "Fraction of all pairs", "Use"],
        rows: [
          ["(45°, 45°), (90°, 90°)", "2", "2/9 ≈ 22.2%", "Secret key bits (perfectly anticorrelated)"],
          ["(0°, 45°), (0°, 135°), (90°, 45°), (90°, 135°)", "4", "4/9 ≈ 44.4%", "Published to compute the CHSH value S"],
          ["(0°, 90°), (45°, 90°), (45°, 135°)", "3", "3/9 ≈ 33.3%", "Discarded"],
        ],
      },
    },
    {
      heading: "What noise and eavesdropping do to the Bell value",
      paras: [
        "Suppose an eavesdropper, Eve, intercepts each particle on its way to Bob, measures it along some direction and sends on a fresh particle in the state she found. After her measurement Alice’s and Bob’s particles are no longer entangled; their correlations are now produced by Eve’s recorded results, which is a local, pre-scripted model. By Bell’s theorem such correlations cannot give |S| above 2, so Eve’s presence shows up as a drop in S. This is the sense in which Bell’s inequalities detect eavesdropping, the result the Royal Society credits to Ekert.",
        "Real channels also add innocent noise. A simple model mixes the perfect singlet with completely random results: with probability V (the visibility) the pair behaves like a singlet, otherwise the outcomes are random coin flips. Every correlation then shrinks by the factor V, so |S| = 2√2 × V. The key bits are also affected: when Alice and Bob use the same setting, they disagree with probability (1 − V)/2, the quantum bit error rate or QBER.",
        "The table shows how fast the margin disappears. At V = 0.7071 the Bell value falls to exactly 2 and the error rate reaches 14.6 per cent; below that visibility, the observed correlations could have been produced by pre-written instructions, and nothing can be certified from the Bell test alone. In practice the usable threshold is stricter still, because finite data, imperfect detectors and the cost of error correction all eat into the margin.",
        "Noise and eavesdropping look the same to Alice and Bob, and the safe assumption is that all disturbance is Eve’s. Running entanglement-based schemes over real links therefore needed a way to distil a smaller amount of good entanglement from a larger amount of noisy data, the subject of Ekert’s 1996 work on quantum privacy amplification.",
      ],
      table: {
        caption: "Bell value and key error rate for a singlet mixed with random noise (model: |S| = 2√2 V, QBER = (1 − V)/2)",
        head: ["Visibility V", "CHSH value |S|", "QBER", "Bell test certifies the pairs?"],
        rows: [
          ["1.00", "2.828", "0%", "Yes, maximal violation"],
          ["0.90", "2.546", "5.0%", "Yes"],
          ["0.80", "2.263", "10.0%", "Yes"],
          ["0.7071", "2.000", "14.6%", "No, at the local bound"],
          ["0.60", "1.697", "20.0%", "No"],
        ],
      },
    },
    {
      heading: "From a thought experiment to optics: the 1992 interferometer design",
      paras: [
        "A protocol on paper still needs a way to make and measure entangled pairs. In 1992 Ekert published a proposal with three collaborators, John Rarity, Paul Tapster and G. Massimo Palma, in Physical Review Letters volume 69, pages 1293 to 1295, dated 1 August 1992. Oxford’s research archive summarises it as a practical method for sharing keys through the quantum correlations of entangled photon pairs.",
        "The design uses an external source that produces photon pairs and sends one photon of each pair to each of two widely separated unbalanced Mach-Zehnder interferometers. An unbalanced interferometer splits a photon into a short path and a long path and recombines them. When both photons of a pair are sent through such devices, there are two ways for both to end up detected at the same time: both took the short path, or both took the long path. Because those two possibilities cannot be told apart, they interfere, and the probability of a joint detection at any pair of outputs depends on the phase settings of both interferometers together.",
        "In the abstract’s words, phase plates in either interferometer can fully control the probability of detecting photon pairs at any two outputs. That is the photonic version of Alice and Bob turning their measurement directions. Setting the phases to chosen values plays the role of choosing 0°, 45° or 90° in the spin picture, so the same CHSH bookkeeping applies.",
        "The scheme encodes information in the timing and phase of photons rather than their polarisation, an early example of a theme that runs through the field: rewriting a protocol designed for idealised particles for the light that real equipment can generate.",
        "The archive abstract describes a proposed setup, so this profile treats the paper as a design study, not an experimental demonstration.",
      ],
    },
    {
      heading: "Quantum privacy amplification: distilling good entanglement",
      paras: [
        "On 30 April 1996 Ekert and five co-authors, David Deutsch, Richard Jozsa, Chiara Macchiavello, Sandu Popescu and Anna Sanpera, posted “Quantum privacy amplification and the security of quantum cryptography over noisy channels” to arXiv; it appeared in Physical Review Letters volume 77, page 2818.",
        "Its abstract states the problem: existing schemes did not work as they stood over a noisy channel. They could be made to work by adding classical privacy amplification, but the resulting schemes were hard to analyse and had not been proven secure. The authors proposed instead to clean up the entanglement itself before using it. Their procedure needs only a few controlled-NOT gates and single-qubit operations, and they described the resulting scheme as provably secure over a noisy channel, able to make an eavesdropper’s information about the message arbitrarily small.",
        "Alice and Bob take two noisy pairs. Each applies a controlled-NOT gate between their two halves, using one pair as control and the other as target. Then each measures the target particle and they compare results publicly. If the results are consistent, they keep the control pair, which is now more likely to be in the ideal state; if not, they discard both. Repeated rounds turn many poor pairs into a few excellent ones.",
        "Why does this help secrecy? A perfectly entangled pair cannot be entangled with anything else, a property called monogamy, so as Alice’s and Bob’s pairs approach perfect entanglement, Eve’s particles must become uncorrelated with them. The worked example uses a simplified error model, not the paper’s own analysis.",
        "The 2019 Micius citation names entanglement purification together with a second tool, entanglement swapping. In swapping, Alice shares a pair with a middle station and Bob shares another pair with the same station; a joint Bell-state measurement there leaves Alice’s and Bob’s particles entangled although they never met. Purification and swapping together are the building blocks of quantum repeaters, which assemble long-distance entanglement from short, noisy links, and the 2022 Oxford experiment used a related heralded, event-ready scheme to entangle two ions.",
      ],
      worked: {
        title: "One round of purification in a bit-flip-only toy model",
        steps: [
          "Assume each pair independently suffers a bit flip with probability p = 0.10 and is otherwise perfect. Take two pairs and apply the bilateral controlled-NOT and comparison described above.",
          "In this toy model the comparison passes when both pairs are good, probability (1 − p)² = 0.81, or both are flipped, probability p² = 0.01. Success probability: 0.81 + 0.01 = 0.82.",
          "Among the kept pairs, the error remains only in the both-flipped case: 0.01 / 0.82 = 0.0122, so the error falls from 10% to about 1.2%.",
          "Cost: two pairs went in and at most one came out, and 18% of attempts failed, so on average 0.82 / 2 = 0.41 good pairs result per input pair.",
          "A second round on pairs with p = 0.0122 succeeds with probability (0.9878)² + (0.0122)² ≈ 0.976 and leaves an error of about 0.000149 / 0.976 ≈ 0.00015. Errors fall roughly as the square at each round while the number of pairs halves.",
        ],
      },
    },
    {
      heading: "Explaining Shor’s algorithm: the 1996 review with Richard Jozsa",
      paras: [
        "Peter Shor’s factoring algorithm is the standard example of a task a quantum computer could do efficiently where no efficient classical method is known. Ekert and Richard Jozsa explained it in “Quantum computation and Shor’s factoring algorithm”, published in Reviews of Modern Physics, volume 68, issue 3, pages 733 to 753, on 1 July 1996.",
        "Their abstract notes that technology was beginning to let physicists manipulate individual quantum systems, not merely observe them, which might allow computations beyond any classical machine. Shor’s algorithm factors integers efficiently using distinctly quantum effects. The review explains the algorithm, introduces quantum computation and complexity theory, and discusses experiments that might make it practical.",
        "The core of Shor’s method is period finding. To factor N, pick a number a that shares no factor with N, and look at the sequence a¹, a², a³, … reduced modulo N. The sequence repeats with some period r. If r is even, the numbers a^(r/2) − 1 and a^(r/2) + 1 very often share factors with N, and the greatest common divisor, which a classical computer finds quickly, reveals them. The only hard step is finding r, and that is what the quantum computer does, by preparing a superposition over many exponents and applying a quantum Fourier transform so that interference concentrates probability on outcomes related to 1/r.",
        "A year later, in August 1997, Ekert posted “Quantum Algorithms Revisited” with Richard Cleve, Chiara Macchiavello and Michele Mosca. Its abstract treats quantum computation as multi-particle interference, in which paths to correct answers reinforce and paths to wrong ones cancel, and shows that the known quantum algorithms are instances of quantum phase estimation: reading out the phase e^(2πiφ) that an operation imprints on its eigenstates. In that language, Shor’s period finding estimates phases of the form k/r, which for the example below means k/4.",
      ],
      worked: {
        title: "Shor’s classical post-processing for N = 15 with a = 7",
        steps: [
          "Compute powers of 7 modulo 15: 7¹ = 7, 7² = 49 ≡ 4, 7³ = 7 × 4 = 28 ≡ 13, 7⁴ = 7 × 13 = 91 ≡ 1. The sequence 7, 4, 13, 1 then repeats, so the period is r = 4.",
          "This period is what the quantum part of the algorithm finds; for a number this small we can list it by hand, which is exactly what becomes impossible for numbers with hundreds of digits.",
          "Since r = 4 is even, form 7^(r/2) = 7² = 49 ≡ 4 (mod 15).",
          "Compute gcd(4 − 1, 15) = gcd(3, 15) = 3 and gcd(4 + 1, 15) = gcd(5, 15) = 5.",
          "Result: 15 = 3 × 5. The classical steps (powers, gcd) take a handful of operations; the quantum speed-up lies entirely in finding r.",
        ],
      },
    },
    {
      heading: "Building the Centre for Quantum Technologies in Singapore",
      paras: [
        "Ekert’s Singapore connection predates the centre. His Academia Europaea record lists him as Temasek visiting professor in Singapore from 2002 to 2005, and from 2006 he held the Lee Kong Chian Centennial Professorship at the National University of Singapore alongside his Oxford chair.",
        "In 2007 Singapore set up the Centre for Quantum Technologies (CQT) as the country’s first research centre of excellence, funded by the National Research Foundation and the Ministry of Education, and Ekert became its founding director. A CQT announcement of 3 June 2020 described what happened over the next thirteen years: he developed the centre from a few theoretical physics and quantum optics groups into a centre of about 180 staff and students, whose researchers had published more than 2,000 scientific papers since its start. The same announcement notes that he was first drawn to NUS by Singapore’s quantum research community.",
        "The handover was planned. After Ekert said he wished to pass on the role, an international search chose José Ignacio Latorre, who took over on 27 July 2020. Ekert said he was “happy to take a back seat” and would continue his research at NUS. Latorre, for his part, credited Ekert’s leadership with turning Singapore’s vision for a quantum research centre of excellence into reality. The Tel Aviv record now lists Ekert as a Distinguished Fellow of CQT, formerly Founding Director, from 2020.",
        "Singapore awarded him the Public Administration Medal (Silver) in 2017, according to the Tel Aviv record. The Royal Society’s Fellow page, which still lists him as CQT director, also names him a trustee of the Croucher Foundation.",
        "Both posts, the Oxford chair and the NUS professorship, run from 2006 to the present on the Tel Aviv record, and since 2020 he has also been an adjunct professor at the Okinawa Institute of Science and Technology. The Academia Europaea record adds posts at Tsinghua University (from 2011) and the National Institute of Informatics in Tokyo (from 2010).",
      ],
    },
    {
      heading: "Device independence: Bell tests as the whole security argument",
      paras: [
        "The 1991 scheme already used a Bell test, but it also assumed that Alice’s and Bob’s detectors faithfully measured along the directions they chose. Real devices can fail unnoticed, or hide a back door.",
        "Device-independent key distribution drops the assumption altogether. Alice and Bob treat their devices as black boxes with a button for each setting and a light for each outcome. They assume only that quantum theory is correct, that their boxes cannot secretly signal to each other or to Eve, and that they can choose settings at random. Everything else, including the dimension of the systems inside the boxes, is unknown. Security then follows from the observed CHSH value alone: the further |S| lies above 2, the less any outsider can know about the outcomes.",
        "In March 2014 Ekert and Renato Renner of ETH Zurich wrote a Perspective in Nature titled “The ultimate physical limits of privacy”. Oxford’s announcement summed up its message: “we can communicate secretly even if we have very little trust in our cryptographic devices.” It also stresses the remaining requirement, that some of the users’ choices must be unpredictable, and notes work by Renner on randomness amplification, which turns weakly random numbers into fully random ones.",
        "The experimental milestone came from Oxford, without Ekert as an author. In a paper posted on 29 September 2021 and published in Nature volume 607 in 2022, D. P. Nadlinger and fourteen colleagues reported device-independent key distribution between two trapped-ion qubits; their abstract cites the pioneering work of Ekert. The violation certified a key with no assumptions about the inner workings of the devices, but the ions sat about 2 metres apart and the key grew at a few bits per second.",
      ],
      table: {
        caption: "Reported figures from the 2022 Oxford device-independent QKD experiment (Nadlinger et al., arXiv 2109.14600, Nature 607)",
        head: ["Quantity", "Reported value"],
        rows: [
          ["Qubits", "Two trapped-ion qubits linked by optical fibre"],
          ["Separation of the two nodes", "About 2 m (each node on a 1.75 m fibre)"],
          ["CHSH value in characterisation", "S = 2.677(6); protocol modelled with S = 2.64"],
          ["Fidelity to a maximally entangled state", "96.0(1)%"],
          ["Quantum bit error rate", "1.44(2)%; protocol modelled with 1.8%"],
          ["Final key", "95,628 bits over about eight hours (7.9 h wall-clock)"],
        ],
      },
      worked: {
        title: "Reading the 2022 result against the Bell bounds",
        steps: [
          "Local models allow |S| ≤ 2; quantum theory allows up to 2√2 ≈ 2.828. The gap is 0.828.",
          "The observed S = 2.677 exceeds the local bound by 0.677, which is 0.677 / 0.828 ≈ 0.82, or about 82% of the way from the classical limit to the quantum maximum.",
          "Key rate: 95,628 bits divided by 7.9 h × 3,600 s/h = 28,440 s gives about 3.4 bits per second, averaged over the whole run including its 4.4-hour pause.",
          "Test rounds: the paper chose n = 1.5 × 10⁶ rounds with test probability about 5.1%, so roughly 1.5 × 10⁶ × 0.051 ≈ 76,500 rounds went to estimating S.",
        ],
      },
    },
    {
      heading: "Limits, open questions and what the work did not show",
      paras: [
        "E91 did not make quantum cryptography secure in practice on its own. The 1991 letter showed that a Bell violation reveals interference with the pairs. Turning that observation into a full security proof, valid for noisy channels, finite amounts of data and arbitrary attacks, took years of further work. Ekert’s own 1996 paper with Deutsch and colleagues said in its abstract that the schemes of the time, patched with classical privacy amplification, had not been proven secure over noisy channels.",
        "Nor did the original scheme remove trust in the measuring devices. Device independence, the strongest form of the idea, depends on closing the loopholes that matter in any Bell experiment: detectors must catch enough of the particles, settings must be chosen freely and quickly, and no information may leak between the boxes. The 2022 trapped-ion experiment achieved the key result over about 2 metres, and the gap between that and a useful network link is large.",
        "There is also a philosophical cost that Ekert and Renner highlighted in 2014. Device-independent security still needs the users’ setting choices to be at least partly unpredictable. If everything, including those choices, were determined in advance, the argument would fail. Randomness amplification shrinks this requirement but cannot remove it entirely.",
        "Finally, E91 is one protocol among many, and entangled-pair sources add hardware that prepare-and-measure schemes do not need. The lasting influence of Ekert’s idea lies less in deployed hardware than in the way the field thinks: security derived from observed statistics, with the Bell test as a certificate.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "E91: key distribution certified by Bell’s theorem",
      year: "1991",
      description:
        "A single-author letter in Physical Review Letters 67 proposing that two parties measure halves of entangled pairs and use a test of Bell’s theorem to detect eavesdropping. It was the first entanglement-based key distribution scheme, and the Royal Society credits it with stimulating research worldwide. Its central idea, that observed violation of a Bell inequality certifies that outcomes were not fixed in advance, later became the basis of device-independent cryptography.",
    },
    {
      title: "Two-photon interferometer design for entangled key distribution",
      year: "1992",
      description:
        "With Rarity, Tapster and Palma, a proposed optical implementation in Physical Review Letters 69: photon pairs from an external source go to two distant unbalanced Mach-Zehnder interferometers, and phase plates control the joint detection probabilities. It translated the spin-based picture of E91 into phase and timing of photons, an encoding suited to practical optical setups.",
    },
    {
      title: "Quantum privacy amplification",
      year: "1996",
      description:
        "With Deutsch, Jozsa, Macchiavello, Popescu and Sanpera, a scheme that purifies noisy entangled pairs using a few controlled-NOT and single-qubit operations before they are used for key. The authors presented it as provably secure over a noisy channel, addressing the gap left by earlier schemes that relied on classical privacy amplification and lacked proofs. The Micius Prize later cited Ekert for entanglement purification.",
    },
    {
      title: "Review of quantum computation and Shor’s algorithm",
      year: "1996",
      description:
        "With Richard Jozsa, a 21-page review in Reviews of Modern Physics 68 that explained Shor’s factoring algorithm, introduced quantum computation and complexity theory to a physics readership, and discussed experiments that might make the algorithm practical. Its abstract describes Shor’s result as a sign of the potential power of quantum computation.",
    },
    {
      title: "Quantum algorithms as phase estimation",
      year: "1997–1998",
      description:
        "With Cleve, Macchiavello and Mosca, “Quantum Algorithms Revisited” described quantum computation as multi-particle interference, in which computational paths to right answers reinforce and paths to wrong ones cancel, and showed that the known quantum algorithms are instances of quantum phase estimation. The paper also reported improvements to some algorithms and gave a method for producing any prescribed interference pattern to arbitrary precision.",
    },
    {
      title: "Founding the Centre for Quantum Technologies",
      year: "2007–2020",
      description:
        "As founding director of Singapore’s first research centre of excellence, funded by the National Research Foundation and the Ministry of Education, he grew the centre from a few theory and quantum optics groups to about 180 staff and students, with more than 2,000 papers published by 2020, before handing over to José Ignacio Latorre on 27 July 2020.",
    },
  ],
  honors: [
    { year: "1988", name: "Pirie-Reid Award, University of Oxford" },
    { year: "1995", name: "Maxwell Medal and Prize, Institute of Physics" },
    { year: "1996", name: "Windows on Science Award, US Air Force" },
    { year: "2004", name: "Descartes Prize of the European Union (team award, project IST-QuComm)" },
    { year: "2007", name: "Hughes Medal, Royal Society" },
    { year: "2016", name: "Fellow of the Royal Society" },
    { year: "2016", name: "Member of the Academia Europaea (Informatics section)" },
    { year: "2017", name: "Public Administration Medal (Silver), Singapore" },
    { year: "2019", name: "Micius Quantum Prize (theory), for entanglement-based key distribution, entanglement swapping and entanglement purification" },
    { year: "2024", name: "Royal Society Milner Award (announced in 2023)" },
    { year: "2025", name: "Commander’s Cross of the Order of Polonia Restituta" },
    { year: "2026", name: "Foreign member, Polish Academy of Sciences" },
  ],
  publications: [
    {
      title: "Quantum cryptography based on Bell’s theorem",
      year: "1991",
      venue: "Physical Review Letters 67, 661",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.67.661",
    },
    {
      title: "Practical quantum cryptography based on two-photon interferometry (with J. Rarity, P. Tapster and G. M. Palma)",
      year: "1992",
      venue: "Physical Review Letters 69, 1293–1295",
      url: "https://ora.ox.ac.uk/objects/uuid:05c527f9-d372-4f5f-99dd-6258d17ee42f",
    },
    {
      title: "Quantum computation and Shor’s factoring algorithm (with R. Jozsa)",
      year: "1996",
      venue: "Reviews of Modern Physics 68, 733–753",
      url: "https://ora.ox.ac.uk/objects/uuid:024e1fab-5faa-497a-a106-c54ae0c6df71",
    },
    {
      title: "Quantum privacy amplification and the security of quantum cryptography over noisy channels (with D. Deutsch, R. Jozsa, C. Macchiavello, S. Popescu and A. Sanpera)",
      year: "1996",
      venue: "Physical Review Letters 77, 2818 (arXiv quant-ph/9604039)",
      url: "https://arxiv.org/abs/quant-ph/9604039",
    },
    {
      title: "Quantum Algorithms Revisited (with R. Cleve, C. Macchiavello and M. Mosca)",
      year: "1998",
      venue: "arXiv quant-ph/9708016 (1997); Royal Society journal, DOI 10.1098/rspa.1998.0164",
      url: "https://arxiv.org/abs/quant-ph/9708016",
    },
    {
      title: "The ultimate physical limits of privacy (with R. Renner)",
      year: "2014",
      venue: "Nature (Perspective), described by the Oxford Mathematical Institute",
      url: "https://www.maths.ox.ac.uk/node/887",
    },
  ],
  legacy: [
    "Ekert’s lasting contribution is a change of viewpoint: secrecy can be read off from measured statistics. A Bell violation, once a test of the foundations of physics, became evidence that no one, not even the maker of the equipment, could have known the outcomes in advance. Device-independent key distribution is built on that reading.",
    "The idea moved from blackboard to laboratory over three decades: an optical design in 1992, a purification scheme for noisy channels in 1996, a Nature Perspective on minimal trust in devices in 2014, and in 2022 an Oxford trapped-ion experiment that produced 95,628 key bits certified by a Bell value of about 2.68, its abstract citing Ekert’s pioneering work.",
    "In quantum computing, his best-known papers explained and organised the subject. The 1996 review with Richard Jozsa gave physicists a careful entry into Shor’s algorithm, and the 1998 paper with Cleve, Macchiavello and Mosca presented known quantum algorithms as instances of phase estimation.",
    "In Singapore he led a national centre from its founding in 2007 to 2020, growing it from a few theory and quantum optics groups to about 180 staff and students, with more than 2,000 papers published by its researchers.",
  ],
  misconceptions: [
    {
      myth: "E91 is just BB84 with entangled photons.",
      fact: "The security argument is different in kind. BB84 infers eavesdropping from errors caused by measurement disturbance; E91 infers the absence of pre-determined outcomes from a violation of a Bell inequality. That is why E91 is the ancestor of device-independent key distribution.",
    },
    {
      myth: "Entanglement lets Alice and Bob send the key faster than light.",
      fact: "No information travels through the entanglement: each side’s results look random on their own. The correlations become useful only after Alice and Bob compare their settings over an ordinary public channel, which is limited by the speed of light like any other signal.",
    },
    {
      myth: "Ekert built the first device-independent QKD system.",
      fact: "He proposed the Bell-test idea in 1991 and argued for minimal trust in devices with Renato Renner in 2014, but the 2022 trapped-ion experiment in Oxford was carried out by Nadlinger and colleagues; Ekert is not among its fifteen authors, though their abstract cites his pioneering work.",
    },
    {
      myth: "A Bell violation alone guarantees a secure key in any real system.",
      fact: "Security also needs enough data to estimate the Bell value, error correction, privacy amplification, random settings and no hidden signalling between devices. The 1996 privacy amplification paper starts from the fact that the early schemes were not yet proven secure on noisy channels.",
    },
  ],
  faq: [
    {
      q: "What is the E91 protocol?",
      a: "E91 is the entanglement-based key distribution scheme Ekert published in Physical Review Letters in August 1991. A source sends one particle of each entangled pair to Alice and one to Bob. Each measures along randomly chosen directions. Matching directions give key bits; other combinations give a Bell (CHSH) value. If the value is close to the quantum maximum of 2√2, no eavesdropper can hold a copy of the outcomes; if it drops towards 2, they abort.",
    },
    {
      q: "Why does a Bell inequality violation reveal an eavesdropper?",
      a: "Bell’s theorem says that if measurement outcomes were fixed in advance by information carried by the particles, correlations across certain pairs of settings could not exceed a limit, |S| ≤ 2 for the CHSH form. An eavesdropper who wants to know the outcomes must, in effect, hold such advance information, which pushes the correlations back under that limit. Observing |S| well above 2 therefore shows that the outcomes did not exist before Alice and Bob measured, so nobody else could know them.",
    },
    {
      q: "How is E91 different from BB84?",
      a: "In BB84, named after Bennett and Brassard, one party prepares single photons in random bases and the other measures them; eavesdropping is revealed by an increased error rate, because measuring an unknown quantum state disturbs it. In E91 both parties only measure halves of entangled pairs from a source they need not trust, and eavesdropping is revealed by a reduced Bell violation. The difference in the security argument is what led to device-independent schemes.",
    },
    {
      q: "Where and when was Artur Ekert born?",
      a: "A September 2023 Polskie Radio report states that he was born in 1961 in Wrocław, in south-western Poland. The institutional pages consulted for this profile, from the Royal Society, the Academia Europaea and Tel Aviv University, do not give a birth date or place. No opened source states his citizenship; Polskie Radio describes him as a Polish-British scientist.",
    },
    {
      q: "Where did Artur Ekert study?",
      a: "According to the record of Tel Aviv University’s Institute for Advanced Studies, he studied physics at the Jagiellonian University in Kraków and then at the University of Oxford, where he was awarded a DPhil in physics in 1991. His 1991 letter on Bell-based cryptography gives his address as Merton College and the Physics Department at Oxford, and he held a Junior Research Fellowship at Merton from 1991.",
    },
    {
      q: "What is the Centre for Quantum Technologies and what was Ekert’s role?",
      a: "The Centre for Quantum Technologies (CQT) at the National University of Singapore was established in 2007 as Singapore’s first research centre of excellence, funded by the National Research Foundation and the Ministry of Education. Ekert was its founding director. According to CQT’s 2020 announcement, he grew it from a few theoretical physics and quantum optics groups to about 180 staff and students, before José Ignacio Latorre succeeded him on 27 July 2020.",
    },
    {
      q: "What is device-independent quantum key distribution, and how does it relate to Ekert?",
      a: "Device-independent QKD derives security from the observed Bell violation alone, treating the measuring devices as untrusted black boxes. It extends the logic of Ekert’s 1991 scheme, which already used a Bell test but still trusted the detectors. Ekert and Renato Renner argued in a 2014 Nature Perspective that secret communication is possible with very little trust in devices. In 2022 an Oxford team demonstrated it with two trapped ions about 2 metres apart, producing 95,628 key bits.",
    },
    {
      q: "What did the Micius Quantum Prize recognise?",
      a: "In April 2019 the Micius Quantum Foundation, which focused that year’s prizes on quantum communication, awarded Ekert a prize in the theory category “for his invention of entanglement-based quantum key distribution, entanglement swapping, and entanglement purification”, according to the Oxford Mathematical Institute. His Oxford colleague David Deutsch received a prize in the quantum computation theory category in the same round.",
    },
  ],
  famousQuote: {
    text: "Unearthing the connections between cryptography and the foundations of quantum theory has been a captivating journey",
    source: "Artur Ekert, quoted by Polskie Radio on 1 September 2023 after the announcement of his Royal Society Milner Award",
  },
  related: [
    { label: "E91 protocol", href: "/algorithms/e91-protocol" },
    { label: "E91 key distribution lab", href: "/e91-qkd-lab" },
    { label: "Device-independent QKD", href: "/algorithms/device-independent-qkd" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Bell inequality lab", href: "/bell-inequality-lab" },
    { label: "BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Entanglement distillation", href: "/dictionary/entanglement-distillation" },
    { label: "Quantum cryptography lesson", href: "/learn/quantum-cryptography-lesson" },
    { label: "Shor’s algorithm", href: "/learn/shors-algorithm" },
  ],
  relatedPeople: ["john-bell", "charles-bennett", "gilles-brassard", "richard-jozsa", "david-deutsch", "sandu-popescu"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Tel Aviv University Institute for Advanced Studies: Prof. (Emeritus) Artur Konrad Ekert",
      url: "https://ias.tau.ac.il/scholars/Artur_Ekert_SA",
      note: "Education (Jagiellonian University, Oxford, DPhil 1991), dated positions at Oxford, Merton, Cambridge, NUS, CQT and OIST, and dated honours from 1995 to 2025, including the Polonia Restituta Commander’s Cross.",
    },
    {
      title: "Academia Europaea member page: Artur Ekert",
      url: "https://ae-info.org/ae/User/Ekert_Artur",
      note: "Election in 2016 (Informatics), positions including Innsbruck, Keble, King’s, Temasek, Tsinghua and NII Tokyo, and honours including the 1988 Pirie-Reid Award, 1996 Windows on Science Award, 2004 Descartes Prize and 2026 Polish Academy membership.",
    },
    {
      title: "Royal Society Fellow page: Professor Artur Ekert FRS",
      url: "https://royalsociety.org/people/artur-ekert-12863/",
      note: "Election as Fellow in 2016, the summary of his 1991 invention and use of Bell inequalities to detect eavesdropping, Hughes Medal 2007, Milner Award, Maxwell Medal 1995, and Croucher Foundation trusteeship.",
    },
    {
      title: "Polskie Radio: Polish-British scientist honoured by UK Royal Society (1 September 2023)",
      url: "https://polskieradio.pl/395/7789/artykul/3233669,polishbritish-scientist-honoured-by-uk-royal-society",
      note: "Birth year 1961 and birthplace Wrocław, the description “Polish-British scientist”, the Milner Award and Lecture 2024, and Ekert’s quoted comment used as the famous quote.",
    },
    {
      title: "Centre for Quantum Technologies: announcement of new director (3 June 2020)",
      url: "https://www.cqt.sg/?p=7890",
      note: "CQT founded 2007 as Singapore’s first research centre of excellence (NRF and MOE funding), growth to about 180 staff and students and 2,000+ papers, handover to José Ignacio Latorre on 27 July 2020, and Ekert’s “back seat” remark.",
    },
    {
      title: "Oxford Mathematical Institute news: Micius Quantum Prizes for Artur Ekert and David Deutsch (26 April 2019)",
      url: "https://www.maths.ox.ac.uk/node/32312",
      note: "Prize category (theory), the citation naming entanglement-based key distribution, entanglement swapping and entanglement purification, and the 2019 focus on quantum communication.",
    },
    {
      title: "Physical Review Letters 67, 661 (1991): Quantum cryptography based on Bell’s theorem",
      url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.67.661",
      note: "Single author, Merton College and Physics Department address, received 18 April 1991, published 5 August 1991, and the abstract on using Bell’s theorem to detect eavesdropping.",
    },
    {
      title: "Oxford University Research Archive: Practical quantum cryptography based on two-photon interferometry",
      url: "https://ora.ox.ac.uk/objects/uuid:05c527f9-d372-4f5f-99dd-6258d17ee42f",
      note: "Authors, Physical Review Letters 69(9) pages 1293–1295, date 1 August 1992, and the abstract describing unbalanced Mach-Zehnder interferometers with phase plates.",
    },
    {
      title: "Oxford University Research Archive: Quantum computation and Shor’s factoring algorithm",
      url: "https://ora.ox.ac.uk/objects/uuid:024e1fab-5faa-497a-a106-c54ae0c6df71",
      note: "Authors Ekert and Jozsa, Reviews of Modern Physics 68(3) pages 733–753, publication date 1 July 1996, DOI and abstract.",
    },
    {
      title: "arXiv quant-ph/9604039: Quantum privacy amplification and the security of quantum cryptography over noisy channels",
      url: "https://arxiv.org/abs/quant-ph/9604039",
      note: "Six authors, submission date 30 April 1996, PRL 77 2818 DOI, and the abstract on CNOT-based entanglement purification and provable security over noisy channels.",
    },
    {
      title: "arXiv quant-ph/9708016: Quantum Algorithms Revisited",
      url: "https://arxiv.org/abs/quant-ph/9708016",
      note: "Authors Cleve, Ekert, Macchiavello and Mosca, submission 8 August 1997, journal DOI, and the abstract on interference and phase estimation.",
    },
    {
      title: "Oxford Mathematical Institute news: The ultimate physical limits of privacy (27 March 2014)",
      url: "https://www.maths.ox.ac.uk/node/887",
      note: "The Ekert and Renner Nature Perspective, its message about minimal trust in devices, the need for unpredictable choices and randomness amplification, and the authors’ closing remark.",
    },
    {
      title: "arXiv 2109.14600 (full text): Experimental quantum key distribution certified by Bell’s theorem",
      url: "https://arxiv.org/pdf/2109.14600",
      note: "Author list (Ekert not an author), Nature 607 reference, abstract crediting Ekert’s pioneering work, and reported figures: 95,628 key bits, 7.9 h, about 2 m separation, S = 2.677(6), 96.0(1)% fidelity, 1.44(2)% QBER, test probability 5.1%.",
    },
  ],
};
