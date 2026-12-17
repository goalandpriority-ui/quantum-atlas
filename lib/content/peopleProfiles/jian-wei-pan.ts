import type { Person } from "../people";

export const person: Person = {
  slug: "jian-wei-pan",
  name: "Jian-Wei Pan",
  born: "1970",
  birthplace: "Dongyang, Zhejiang province, China",
  nationality:
    "Not stated in the sources we opened. Born in Dongyang, Zhejiang; trained at USTC and in Austria (Innsbruck and Vienna); worked in Vienna and Heidelberg; based at USTC in Hefei since the 2000s.",
  field:
    "Experimental quantum optics and quantum information: multiphoton entanglement, satellite and fibre quantum communication, photonic quantum computing",
  affiliations: [
    "University of Science and Technology of China (USTC): BSc 1992 and MSc 1995 in the Department of Modern Physics; professor there from 2001 according to the CUHK citation; Distinguished Chair Professor in Quantum Optics and Quantum Physics since 2008 according to Optica; Executive Vice-President according to the 2024 CUHK citation",
    "CAS Center for Excellence in Quantum Information and Quantum Physics (Director, according to the 2024 CUHK citation)",
    "University of Vienna (PhD 1999; senior research associate 1999–2003, according to Optica)",
    "University of Innsbruck (study in experimental physics; the Innsbruck institute address appears on his 1997 and 1998 papers)",
    "University of Heidelberg (independent research group after 2003, according to Optica)",
    "Chinese Academy of Sciences (academician)",
  ],
  era: "experiments",
  shortBio:
    "USTC physicist who co-authored the 1997 photon teleportation experiment, led the Micius quantum satellite team and the Jiuzhang photonic sampling experiment.",
  whyTheyMatter:
    "Jian-Wei Pan’s career follows one idea outward: if you can make, steer and detect several entangled photons at once, experiments out of reach with one or two become possible. As a student in Innsbruck he was second author on the 1997 Nature paper that teleported a photon’s polarisation, and on the 1998 observation of three-photon GHZ entanglement. Back at USTC he led the team behind Micius, a 635 kg satellite launched on 16 August 2016 that distributed quantum keys over up to 1,200 km, sent entangled photons to stations 1,203 km apart and received teleported states from the ground. His group then reported Jiuzhang, a 100-mode photonic sampler whose quantum advantage claim later met published classical challenges.",
  life: [
    { year: "1970", event: "Born in Dongyang, Zhejiang province (year from a 2026 CAS report, place from his 2024 CUHK citation)." },
    { year: "1992", event: "Completes his bachelor’s degree at the University of Science and Technology of China (USTC), in the Department of Modern Physics." },
    { year: "1995", event: "Completes his master’s degree at USTC, then studies experimental physics in Austria, first at Innsbruck." },
    { year: "1997", event: "Second of six authors of “Experimental quantum teleportation”, Nature 390, 575–579 (December 1997), from the Innsbruck experimental physics institute." },
    { year: "1998", event: "Co-authors the observation of three-photon Greenberger-Horne-Zeilinger entanglement, posted to arXiv on 13 October 1998 with an Innsbruck address." },
    { year: "1999", event: "Receives his PhD from the University of Vienna and stays on as a senior research associate until 2003, according to his Optica biography." },
    { year: "2001", event: "Returns to USTC as a professor in the Department of Modern Physics, according to the CUHK citation." },
    { year: "2003", event: "Conceives a satellite-based space-to-ground quantum network (CUHK); after 2003 starts an independent group at Heidelberg (Optica)." },
    { year: "2008", event: "Becomes Distinguished Chair Professor in Quantum Optics and Quantum Physics at USTC (Optica); ground tests at Qinghai Lake run from 2008 to 2010." },
    { year: "2016", event: "Micius is launched on 16 August from Jiuquan; routine key runs begin in September. Elected a Fellow of Optica (then OSA)." },
    { year: "2017", event: "His team posts three Micius results in July: satellite-to-ground key distribution, entanglement distribution to stations 1,203 km apart (Science 356, 1140–1144) and ground-to-satellite teleportation." },
    { year: "2018", event: "Posts the China–Austria satellite-relayed key exchange (PRL 120, 030501); the entanglement paper wins the 2018 AAAS Newcomb Cleveland Prize." },
    { year: "2020–2021", event: "Posts the Jiuzhang Gaussian boson sampling experiment on 3 December 2020; co-authors the 4,600 km integrated space-to-ground network paper in Nature 589, 214–219 (2021)." },
    { year: "2024–2026", event: "Receives an honorary Doctor of Science from CUHK at its 93rd Congregation (2024); named in July 2026 a laureate of the UNESCO-Russia Mendeleev International Prize in the Basic Sciences." },
  ],
  story: [
    {
      heading: "Dongyang, USTC and the road to Austria",
      paras: [
        "The pages we opened say little about Jian-Wei Pan’s early life. His 2024 honorary degree citation from the Chinese University of Hong Kong (CUHK) gives his birthplace as Dongyang, a city in Zhejiang province, and a July 2026 report from the Chinese Academy of Sciences gives his birth year as 1970. None of the sources we opened describes his family, his schooling before university, or his nationality, and this profile does not fill those gaps.",
        "His university education took place at the University of Science and Technology of China (USTC). Optica’s biography gives a bachelor’s degree in 1992 and a master’s degree in 1995, both from USTC, and the CUHK citation places both in the Department of Modern Physics.",
        "After the master’s degree he went to Austria. The CUHK citation says he continued with experimental physics at the University of Innsbruck and then at the University of Vienna. Optica gives the PhD as 1999 from the University of Vienna. The papers he co-authored in 1997 and 1998 carry the address of the Institut für Experimentalphysik at the University of Innsbruck, which places his first experimental work there. The sources we opened do not name his doctoral supervisor, so we name only the co-authors listed on the papers: Dik Bouwmeester, Klaus Mattle, Manfred Eibl, Harald Weinfurter, Matthew Daniell and Anton Zeilinger.",
        "The Innsbruck experiments were built around a light source that could make more than one entangled pair from one laser pulse, and around making photons from different pairs indistinguishable. That toolkit, which Optica’s biography calls systematic work in multi-photon interferometry, is the thread that runs through the teleportation experiment, the satellite and the photonic sampling machine described below.",
      ],
    },
    {
      heading: "The 1997 teleportation experiment, step by step",
      paras: [
        "Quantum teleportation transfers the unknown quantum state of one particle onto another, distant particle, using shared entanglement plus an ordinary message. The sender never learns the state, the original is destroyed in the process, and nothing travels faster than light, because the receiver cannot finish the job until the ordinary message arrives. The Innsbruck paper, with Pan as second author, reported a working version with photons in Nature in December 1997.",
        "The photons were made by down-conversion: an ultraviolet laser pulse of about 200 femtoseconds, repeated 76 million times a second, passed through a nonlinear crystal and occasionally split into two photons at 788 nm. One such pair was entangled in polarisation and shared between the sender and the receiver. A second down-conversion event supplied the photon whose state was to be teleported, and its partner photon could be detected as a herald that the input photon existed, which is where the paper’s four-fold coincidences come from.",
        "The sender’s key step is a joint measurement of the input photon and the sender’s half of the entangled pair, asking which of the four Bell states the two are in. With linear optics this cannot be done completely. The team overlapped the two photons on a beam splitter and watched for one detector click at each output. That pattern happens only for one of the four Bell states, the antisymmetric one, so it singles out a quarter of the cases. In those cases the receiver’s photon is left in the input state with no correction needed.",
        "To show the effect was real, the team teleported photons polarised at +45 and −45 degrees and also checked 0 degrees, 90 degrees and circular polarisation. When the photons were made to overlap at the beam splitter by moving a mirror, the wrong polarisation at the receiver dipped, as teleportation predicts. The paper’s Table I gives three-fold coincidence visibilities between 0.57 and 0.66, and four-fold visibilities of about 70 percent, after subtracting a measured background of spurious events.",
      ],
      worked: {
        title: "Why the 1997 scheme worked in one case out of four",
        steps: [
          "Two polarisation qubits can be in four Bell states. A full Bell measurement would tell them all apart.",
          "A beam splitter plus two detectors gives a unique signature, one click in each output, only for the antisymmetric state |ψ−⟩. The other three states give other patterns that cannot all be separated.",
          "If the four Bell outcomes are equally likely, the success probability is 1 in 4 = 25 percent, which is the figure the paper states.",
          "In the 25 percent of cases that are identified, the receiver’s photon already carries the input polarisation, so no correction is needed. In the other 75 percent the event is simply discarded.",
          "So teleportation here was real but heralded and probabilistic: it worked whenever the right detector pattern appeared, not on every attempt.",
        ],
      },
    },
    {
      heading: "Three entangled photons: GHZ states and multiphoton rates",
      paras: [
        "Greenberger, Horne and Zeilinger had shown that three or more entangled particles allow a sharper contradiction with local realism. Making such states with photons was hard, because photons do not interact with each other directly. In a paper posted on 13 October 1998, Bouwmeester, Pan, Daniell, Weinfurter and Zeilinger reported the observation of three-photon GHZ entanglement.",
        "The trick was to start from two entangled pairs made by the same laser pulse and arrange the optics so that, once a fourth photon was registered at a trigger detector, there was no way to tell which pair each of the remaining three photons came from. Narrow filters of 3.6 to 4.5 nm stretched each photon’s coherence time to about 500 femtoseconds, longer than the pulse, which is what erased the which-pair information. A four-fold coincidence then projected the other three photons onto a GHZ state.",
        "The paper reports a ratio of 12 to 1 between the wanted and unwanted terms and a visibility of up to 75 percent in measurements at ±45 degrees. It also lists the numbers that made such experiments slow. Each pulse created a pair with a probability of a few in ten thousand, each photon was collected and detected with about 10 percent probability, and four-fold coincidences occurred with an efficiency of about one in ten billion per pulse. With 76 million pulses a second, that meant roughly one useful double-pair event every 150 seconds.",
        "These rates explain why multiphoton experiments became a specialism. Every extra photon multiplies the event rate by another small factor. Much of the later multiphoton work was about pushing that factor up with brighter sources, better detectors and more stable interferometers.",
      ],
      worked: {
        title: "Estimating the four-photon event rate from the 1998 numbers",
        steps: [
          "Take a pair-creation probability per pulse of p ≈ 3 × 10⁻⁴ (the paper says “a few 10⁻⁴”). Two pairs from the same pulse: p² ≈ 9 × 10⁻⁸.",
          "Each of the four photons must be collected and detected, about 10 percent each: 0.1⁴ = 10⁻⁴.",
          "Product: 9 × 10⁻⁸ × 10⁻⁴ ≈ 10⁻¹¹ per pulse. The paper quotes about 10⁻¹⁰, the same order once “a few” is taken nearer 10⁻³.",
          "Using the paper’s 10⁻¹⁰ and 7.6 × 10⁷ pulses per second: 7.6 × 10⁻³ events per second, or one event every 1 / 0.0076 ≈ 130 seconds.",
          "The paper reports about one per 150 seconds, so the estimate is consistent. Adding a fifth and sixth photon would multiply the time by roughly another 10⁴ unless sources and detectors improve.",
        ],
      },
    },
    {
      heading: "Back to USTC, a Heidelberg group and a long-range plan",
      paras: [
        "Two sources describe the years after the PhD differently. Optica says Pan stayed in Vienna as a senior research associate from 1999 to 2003, moved to the University of Heidelberg after 2003 to lead his own independent group, and has been Distinguished Chair Professor in Quantum Optics and Quantum Physics at USTC since 2008. The CUHK citation says he returned to China in 2001 to become a professor in USTC’s Department of Modern Physics and played a key role in setting up a quantum information laboratory there. Read together, they describe several years with roles in both Europe and China.",
        "The CUHK citation also says that as early as 2003 he conceived an integrated space-to-ground quantum communication network that would use satellites. The same citation places his election to the Chinese Academy of Sciences ten years after his return.",
        "The idea needed a long run of ground experiments before anyone would fund a satellite. A 2022 review of the Micius programme, written by Chao-Yang Lu, Yuan Cao, Cheng-Zhi Peng and Pan, lists that history: free-space entanglement in Hefei in 2005, single photons over 16 km near the Great Wall in 2008, links of about 100 km at Qinghai Lake between 2008 and 2010, and decoy-state key distribution over 97 km in 2013.",
        "Today, according to the CUHK citation, he is Executive Vice-President of USTC and Director of the CAS Center for Excellence in Quantum Information and Quantum Physics. The same citation lists public roles as Vice-President of the Jiusan Society and a member of the National Committee of the Chinese People’s Political Consultative Conference. We record these as stated.",
      ],
    },
    {
      heading: "Why optical fibre runs out of photons",
      paras: [
        "Quantum key distribution sends single photons, or very weak pulses, whose states carry the raw material for a shared secret key. Unlike a classical signal, a quantum signal cannot be copied, so it cannot be amplified on the way, and every photon lost in the fibre is simply gone.",
        "Fibre loss is measured in decibels per kilometre. The Micius review uses about 0.2 dB per km for standard fibre, and the entanglement paper compares against commercial fibre at 0.16 dB per km. Ten decibels means a factor of ten. Loss in decibels adds up linearly with distance, which means transmission falls exponentially: double the distance and you square the fraction that survives.",
        "The review quotes an estimate by Gisin and Thew: over 1,000 km of such fibre, a perfect ten-gigahertz source with perfect detectors would deliver about 0.3 photons per century (checked in the worked example below).",
        "Space offers a way around the problem. Most of the loss on a satellite link comes from the beam spreading out (diffraction) and from the few kilometres of dense air near the ground. Above that, the path is almost empty. The review puts the effective thickness of the atmosphere at about 5 to 10 km. For a 1,200 km downlink, it lists about 22 dB of diffraction loss, under 3 dB of pointing loss and 3 to 8 dB of atmospheric loss. Unlike fibre, a satellite link loses photons mainly as the square of distance, not exponentially.",
      ],
      worked: {
        title: "Fibre versus satellite over 1,200 km",
        steps: [
          "Fibre at 0.2 dB per km over 1,200 km: 1,200 × 0.2 = 240 dB, so the transmission is 10^(−240/10) = 10⁻²⁴.",
          "Satellite downlink: the Micius design limit for total key-distribution loss was 40 dB, and measured attenuation at the Delingha station ran from 29 dB at 530 km to 44 dB at 1,600 km. Take 40 dB at 1,200 km: transmission 10⁻⁴.",
          "Ratio: 10⁻⁴ / 10⁻²⁴ = 10²⁰, twenty orders of magnitude. The key-distribution abstract states the satellite link was up to 20 orders of magnitude more efficient than 0.2 dB per km fibre of the same length.",
          "Gisin and Thew’s example: 1,000 km × 0.2 dB = 200 dB = 10⁻²⁰. A 10 GHz source gives 10¹⁰ × 10⁻²⁰ = 10⁻¹⁰ photons per second. One century is about 3.16 × 10⁹ s, so about 0.32 photons arrive per century, matching the quoted 0.3.",
        ],
      },
      table: {
        caption: "Loss figures from the Micius review and abstracts (decibels; 10 dB is a factor of 10)",
        head: ["Channel", "Distance", "Loss as given", "Fraction surviving"],
        rows: [
          ["Standard fibre (0.2 dB per km)", "1,000 km", "200 dB", "10⁻²⁰"],
          ["Standard fibre (0.2 dB per km)", "1,200 km", "240 dB", "10⁻²⁴"],
          ["Satellite one-downlink (review Table I)", "1,000 km", "about 35 dB", "about 3 × 10⁻⁴"],
          ["Satellite two-downlink (review Table I)", "1,000 km", "about 75 dB", "about 3 × 10⁻⁸"],
          ["Satellite one-uplink (review Table I)", "1,000 km", "about 53 dB", "about 5 × 10⁻⁶"],
          ["Measured, Delingha station", "530 to 1,600 km", "29 to 44 dB", "about 10⁻³ to 4 × 10⁻⁵"],
        ],
      },
    },
    {
      heading: "Ground tests that had to come first",
      paras: [
        "A satellite hundreds of kilometres up must hold a narrow beam on a ground telescope while both move relative to each other. Before building one, the team needed evidence that entangled photons would survive the atmosphere and that pointing and timing could be made good enough.",
        "The Micius review sets out the sequence, summarised in the table below. The Hefei test of 2005 sent entangled photons through two free-space arms totalling about 13 km and still gave a Bell parameter of S = 2.45 ± 0.09, above the local limit of 2. Since 13 km is more than the effective thickness of the atmosphere, this suggested entanglement could survive a vertical trip through air.",
        "At Qinghai Lake between 2008 and 2010, two links ran of about 52 km each with an average loss of 79.5 dB, close to what a two-downlink satellite experiment would face, a rehearsal of the hardest Micius task. The 2013 decoy-state key test over 97 km, with more than 50 dB of loss, was likewise chosen to mimic a satellite channel.",
        "The review also explains how these tests set design targets. For the satellite it specified total channel loss of at most 40 dB for key distribution, 80 dB for entanglement distribution and 55 dB for teleportation, along with minimum counts and fidelities for each experiment.",
      ],
      table: {
        caption: "Ground tests listed in the 2022 Micius review",
        head: ["Year", "Place", "Distance", "Key result as stated"],
        rows: [
          ["2003", "Vienna", "600 m", "Entanglement fidelity 0.87 ± 0.03"],
          ["2005", "Hefei", "5.3 km + 7.7 km arms", "S = 2.45 ± 0.09, receivers 10.5 km apart"],
          ["2008", "Great Wall", "16 km", "Single-photon transmission"],
          ["2008–2010", "Qinghai Lake", "51.2 km + 52.2 km links", "79.5 dB average loss, tracking 3.5 µrad"],
          ["2013", "Qinghai Lake (Wang et al.)", "97 km", "Decoy-state QKD with over 50 dB loss"],
        ],
      },
    },
    {
      heading: "Micius: the satellite and what it carried",
      paras: [
        "Micius, also called QUESS in the CUHK citation, was launched on 16 August 2016 on a Long March-2D rocket from the Jiuquan Satellite Launch Centre into a circular, sun-synchronous orbit at about 500 km. The review gives its mass as 635 kg. Optica’s biography describes Pan as chief scientist for one of five scientific experimental satellites set up by the Chinese Academy of Sciences and says he led a multi-institutional team that built it.",
        "The payload had three main parts. Transmitter 1, a 300 mm telescope of 115 kg, served all three of the main experiments. Transmitter 2, a 180 mm telescope of 83 kg, was added so that the satellite could send photons to two ground stations at once for entanglement distribution. The third part was a space-borne entangled photon source of 23.8 kg, which produced 5.9 million pairs per second at 30 mW of pump power with a state fidelity of 0.907 ± 0.007.",
        "The review reports a far-field beam divergence of about 10 microradians and tracking accuracy of about 1.2 microradians. At 1,000 km, 10 microradians is a beam about 10 m across, of which a ground telescope collects only a small part.",
        "Xinglong, linked to Beijing by a 280 km ground fibre, received the key-distribution downlink. Delingha, Nanshan near Urumqi and Lijiang received entangled photons. Ngari in Tibet, at 5,100 m altitude, sent photons up for the teleportation test. A station at Graz in Austria joined for the intercontinental experiment.",
      ],
    },
    {
      heading: "Satellite-to-ground key distribution, by the numbers",
      paras: [
        "The first Micius result, posted on 3 July 2017 with Sheng-Kai Liao as first author and Pan as last author, was decoy-state BB84 key distribution from the satellite to Xinglong. In BB84 the sender encodes each bit in one of two bases, the receiver measures in a randomly chosen basis, and the two keep only the bits where the bases matched. Decoy states are pulses at a few different intensities that let the users detect an eavesdropper who exploits the occasional pulse with more than one photon.",
        "The review gives the details of a single pass on 19 December 2016. In 273 seconds the ground station recorded 3,551,136 detection events, which gave 1,671,072 sifted bits. The satellite-to-station distance ranged from 645 to 1,200 km during passes, and the sifted key rate fell from about 12 kbit per second at 645 km to about 1 kbit per second at 1,200 km. The average quantum bit error rate was 1.1 percent. After error correction and privacy amplification, 300,939 secure bits remained, with a stated failure probability of 10⁻⁹.",
        "What the result did not do is also important. The key was shared between the satellite and one ground station. To use it for communication between two distant parties, the satellite must hold keys with both and act as a relay that the users trust. So security rests partly on the satellite itself. The entanglement experiment described next is the route that avoids trusting the satellite.",
      ],
      worked: {
        title: "Following one Micius pass from clicks to key",
        steps: [
          "Detections: 3,551,136 in 273 s, an average of 3,551,136 / 273 ≈ 13,000 per second.",
          "Sifting keeps rounds where bases matched: 1,671,072 / 3,551,136 ≈ 0.47, close to the one half expected when two bases are chosen at random. Average sifted rate: 1,671,072 / 273 ≈ 6,100 bits per second.",
          "Error rate e = 1.1 percent. For ideal single-photon BB84 with unlimited data, a textbook bound keeps a fraction 1 − 2h(e) of sifted bits, where h is the binary entropy. h(0.011) ≈ 0.087, so 1 − 2 × 0.087 ≈ 0.83.",
          "The pass actually kept 300,939 / 1,671,072 ≈ 18 percent. The gap from 83 percent comes from things the simple bound leaves out: weak laser pulses instead of single photons (handled by decoys), the finite length of one pass, and practical error correction.",
          "Final key rate: 300,939 / 273 ≈ 1,100 bits per second, matching the review’s 1.1 kbit per second.",
        ],
      },
    },
    {
      heading: "Entangled photons to two stations 1,203 km apart",
      paras: [
        "The second paper, posted on 5 July 2017 with Juan Yin as first author and published in Science 356, 1140–1144, used the on-board source and both transmitters to send the two photons of each entangled pair to two ground stations at once. Delingha and Lijiang are about 1,203 km apart, and the total path through both downlinks ranged from 1,600 to 2,400 km. The abstract notes that the previous distance record for entanglement distribution was about 100 km.",
        "With the photons in hand, the stations ran a Bell test. A Bell test compares correlations between measurements on the two photons with the limit that any theory of pre-set local answers must obey. In the CHSH form, local theories give S at most 2, while quantum mechanics allows up to 2√2 ≈ 2.83. The abstract reports a violation of 2.37 ± 0.09 under strict Einstein locality conditions, meaning the measurement choices were made far enough apart in space and time that no light-speed signal could link them.",
        "The abstract also compares the link with fibre: the effective link efficiency at 1,200 km was more than 12 orders of magnitude higher than direct transmission through commercial fibre at 0.16 dB per km. Splitting 1,203 km of fibre from a central source gives two arms of about 600 km and about 192 dB of loss in all, against about 75 to 80 dB estimated in the review for a two-downlink satellite path.",
        "AAAS gave this paper its 2018 Newcomb Cleveland Prize, which covers papers published in Science between June 2017 and May 2018. AAAS describes the winners as a team of 34 physicists led by Pan; the prize was presented in February 2019.",
      ],
      worked: {
        title: "How strong was the 1,203 km Bell violation?",
        steps: [
          "Local limit: S ≤ 2. Quantum maximum: 2√2 ≈ 2.828.",
          "Measured: S = 2.37 ± 0.09.",
          "Distance above the local limit in standard deviations: (2.37 − 2) / 0.09 ≈ 4.1.",
          "Fraction of the possible quantum excess achieved: (2.37 − 2) / (2.828 − 2) ≈ 0.45, a little under half. Lower values than 2.83 are expected when photons pass through turbulent air and imperfect optics.",
          "So the result was a clear but not huge violation, about four standard deviations, obtained under locality conditions that ground experiments at that distance could not provide.",
        ],
      },
    },
    {
      heading: "Teleportation from Tibet to orbit",
      paras: [
        "The third 2017 paper, posted on 4 July with Ji-Gang Ren as first author, ran teleportation upward. The Ngari station in Tibet, at an altitude of 5,100 m, prepared the photon to be teleported and one photon of an entangled pair on the ground, performed the Bell-state measurement there, and sent the other entangled photon up to the satellite. Uplinks lose more light than downlinks because the beam passes through turbulent air first, which spreads it before it travels the long distance to orbit. The paper reports uplink losses of 41 to 52 dB.",
        "The distance from the station to the satellite ranged from about 500 to 1,400 km. The team teleported six input states drawn from mutually unbiased bases, a standard set that tests whether teleportation works for every kind of state, not just a lucky few. The average fidelity was 0.80 ± 0.01. Fidelity measures how close the received state is to the input, with 1 perfect. The best a classical scheme can do on average, without entanglement, is 2/3.",
        "The data came from 32 orbits on 32 different days, with about 350 seconds of data per pass, and gave 911 four-photon coincidence counts. The ground source produced 4,080 four-photon events per second after the Bell measurement with one multiphoton module, and 8,210 per second with two.",
      ],
      worked: {
        title: "Reading the teleportation numbers",
        steps: [
          "Classical limit on average fidelity: 2/3 ≈ 0.667. Measured: 0.80 ± 0.01.",
          "Margin: (0.80 − 0.667) / 0.01 ≈ 13 standard deviations above the classical limit.",
          "Total data time: 32 passes × 350 s ≈ 11,200 s, a little over three hours spread over 32 days.",
          "Successful events: 911 / 32 ≈ 28 per pass, or 911 / 11,200 ≈ 0.08 per second.",
          "Compare with the ground rate of 4,080 to 8,210 four-photon events per second: the uplink kept roughly one event in 10⁵, which fits a channel loss of about 50 dB.",
        ],
      },
    },
    {
      heading: "From a satellite to a network: Graz, Beijing and 4,600 km",
      paras: [
        "In January 2018 the team posted a satellite-relayed intercontinental network, published in Physical Review Letters 120, 030501. Micius exchanged keys with ground stations at Xinglong, Nanshan and Graz, at a rate the abstract describes as about a kilohertz per pass. In a relay of this kind the satellite shares a key with each station in turn and combines them, so that stations 7,600 km apart, in China and Europe, end up with a common key. The team used it for one-time-pad images in both directions and a videoconference between the Austrian and Chinese academies of sciences.",
        "In January 2021 a larger paper in Nature 589, 214–219, with Yu-Ao Chen as first author and Pan as last of 32 authors, described an integrated space-to-ground network. Its abstract reports more than 700 fibre key-distribution links and two satellite-to-ground links, a ground fibre network of more than 2,000 km built with a trusted relay structure, and an average satellite key rate of 47.8 kbit per second for a typical pass, more than 40 times the earlier satellite result. A remote node more than 2,600 km away was linked in, so that users up to 4,600 km apart could share keys.",
        "The phrase trusted relay deserves a plain explanation. At each relay node a key is created with the neighbour on each side, and the node combines them to pass a key along. Anyone who controls a relay could learn the key. Security therefore depends on the relays being physically protected, not only on quantum physics. The abstract itself frames this as the practical option while quantum repeaters, which would remove the need for trust, are not yet deployable.",
      ],
    },
    {
      heading: "Jiuzhang and the claim of quantum computational advantage",
      paras: [
        "On 3 December 2020 the group posted “Quantum computational advantage using photons”, with Han-Sen Zhong as first author and Chao-Yang Lu and Pan as the last two authors. The experiment, named Jiuzhang, ran Gaussian boson sampling. In this task, squeezed light is sent into a large network of beam splitters, and the machine reports which output detectors register photons. The pattern of clicks is random, and theory suggests that drawing samples from the exact distribution is very hard for classical computers once the network is large.",
        "According to the abstract, 50 squeezed states entered a 100-mode interferometer with full random mixing, 100 single-photon detectors read the output, and the whole set-up was phase-stabilised. The key figures are in the table below. The authors also tested their samples against alternative explanations, including thermal light, distinguishable photons and a uniform distribution.",
        "These are the paper’s claims. A claim of quantum advantage is always a comparison with the best classical method known at the time, and classical methods keep improving. In June 2023 Changhun Oh, Minzhao Liu, Yuri Alexeev, Bill Fefferman and Liang Jiang posted a classical tensor-network algorithm for Gaussian boson sampling, later given the DOI 10.1038/s41567-024-02535-8. Their abstract says it outperforms the largest experiments on the benchmarks used as evidence for advantage, using relatively modest resources, and that photon loss in the experiments makes simulation much easier. The abstract does not name Jiuzhang. We report both positions without judging.",
        "The CAS report of July 2026 mentions Jiuzhang and a prototype named Zuchongzhi as later steps in the team’s computing work. The CUHK citation says Jiuzhang surpasses supercomputers on specific problems; neither page gives figures.",
      ],
      worked: {
        title: "Where a number like 10³⁰ comes from",
        steps: [
          "Suppose each of the 100 detectors only says click or no click. Each output pattern is a string of 100 yes/no answers.",
          "Number of possible patterns: 2¹⁰⁰ ≈ 1.27 × 10³⁰, the same order of magnitude as the output state space the abstract gives.",
          "Patterns with exactly 76 clicks alone: the binomial coefficient C(100, 76) ≈ 8.0 × 10²², still far too many to list.",
          "A speed ratio of 10¹⁴ means that if the machine produced a sample in one second, the stated classical method would need 10¹⁴ s, about 3.2 million years.",
          "Such ratios depend entirely on which classical method is chosen, which is why later algorithms, like the 2023 tensor-network method, can change the comparison.",
        ],
      },
      table: {
        caption: "Jiuzhang (2020) figures from the arXiv abstract",
        head: ["Quantity", "Value"],
        rows: [
          ["Squeezed input states", "50 single-mode"],
          ["Interferometer modes", "100"],
          ["Single-photon detectors", "100"],
          ["Largest number of photon clicks", "76"],
          ["Output state space", "about 10³⁰"],
          ["Stated speed-up over classical simulation", "about 10¹⁴"],
        ],
      },
    },
    {
      heading: "What the work did not show, and open problems",
      paras: [
        "The Micius programme showed that quantum links through space work and that a low-orbit satellite beats fibre by many orders of magnitude over 1,000 km and more. It did not produce a network that anyone could use at any time. A low-orbit satellite is over a given station for only a few minutes per pass, and the 2022 review lists daytime key distribution, higher orbits and constellations of satellites as open challenges for wider coverage in time and area. The ground networks rely on trusted relays, as their own paper states. Long-distance links that need no trust would require quantum repeaters, which the 2021 abstract describes as not yet practical.",
        "The 1997 teleportation worked in a quarter of attempts and was confirmed through coincidence counts after a measured background was subtracted, and the 1998 GHZ source gave about one useful event every 150 seconds. They proved principles; reliable tools came later.",
        "On the computing side, Gaussian boson sampling is a sampling task, not a general-purpose computation. The size of any advantage also depends on the classical methods used, and published simulation algorithms have challenged experimental advantage claims of this type.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Experimental quantum teleportation of photon polarisation",
      year: "1997",
      description:
        "As second author of the Innsbruck paper in Nature 390, Pan helped show that the polarisation of one photon can be transferred to a distant photon using entanglement and a Bell-state measurement. The beam-splitter measurement identified one of four Bell states, so the scheme worked in 25 percent of cases, and the team checked five input polarisations. Later experiments, including the 2017 satellite uplink, built on it.",
    },
    {
      title: "Observation of three-photon GHZ entanglement",
      year: "1998",
      description:
        "With Bouwmeester, Daniell, Weinfurter and Zeilinger he reported polarisation entanglement among three separated photons, made from two pairs by erasing which-pair information with a triggered fourth photon. The paper gives a 12 to 1 ratio of wanted to unwanted terms and up to 75 percent visibility. GHZ states give sharper tests of local realism than pairs and became a resource for multiphoton experiments in quantum information.",
    },
    {
      title: "Satellite-to-ground quantum key distribution",
      year: "2017",
      description:
        "Led, as last author, the Micius decoy-state BB84 experiment that delivered secret keys from orbit to the Xinglong station over 645 to 1,200 km. A pass on 19 December 2016 gave 300,939 secure bits in 273 seconds, about 1.1 kbit per second, with a 1.1 percent error rate. The abstract states the link was up to 20 orders of magnitude more efficient than fibre of the same length.",
    },
    {
      title: "Entanglement distribution over 1,203 km",
      year: "2017",
      description:
        "Micius sent entangled photon pairs to Delingha and Lijiang, 1,203 km apart, through two downlinks with a combined path of 1,600 to 2,400 km. The stations measured a Bell value of 2.37 ± 0.09 under strict locality conditions, against a previous distance record of about 100 km. The paper, in Science 356, received the 2018 AAAS Newcomb Cleveland Prize.",
    },
    {
      title: "Ground-to-satellite teleportation and intercontinental key relay",
      year: "2017–2018",
      description:
        "From the Ngari station at 5,100 m, the team teleported six test states to the satellite over 500 to 1,400 km with average fidelity 0.80 ± 0.01, above the classical limit of 2/3. In 2018 the satellite relayed keys between stations in China and Austria 7,600 km apart, used for one-time-pad images and a videoconference between the two academies of sciences.",
    },
    {
      title: "Jiuzhang Gaussian boson sampling experiment",
      year: "2020",
      description:
        "His group sent 50 squeezed states into a 100-mode interferometer read by 100 detectors and recorded up to 76 photon clicks. The paper claims sampling about 10¹⁴ times faster than the best classical simulation. A 2023 classical algorithm by Oh and colleagues argues that lossy experiments of this kind can be simulated well, so the claim remains debated.",
    },
  ],
  honors: [
    { year: "2016", name: "Fellow of Optica (then the Optical Society, OSA)" },
    { year: "2018", name: "AAAS Newcomb Cleveland Prize, with his team, for the 1,200 km satellite entanglement paper (announced 31 January 2019)" },
    { year: "2019", name: "R. W. Wood Prize, Optical Society" },
    { year: "2024", name: "Doctor of Science honoris causa, Chinese University of Hong Kong (93rd Congregation)" },
    { year: "2026", name: "UNESCO-Russia Mendeleev International Prize in the Basic Sciences (third edition, shared with Sergei S. Sheiko)" },
    { year: "2026", name: "IEEE Photonics Society Quantum Electronics Award, with Chao-Yang Lu, as reported by the Chinese Academy of Sciences" },
  ],
  publications: [
    { title: "Experimental quantum teleportation", year: "1997", venue: "Nature 390, 575–579 (Bouwmeester, Pan, Mattle, Eibl, Weinfurter, Zeilinger)", url: "https://arxiv.org/abs/1901.11004" },
    { title: "Observation of three-photon Greenberger-Horne-Zeilinger entanglement", year: "1998", venue: "arXiv quant-ph/9810035; journal DOI 10.1103/PhysRevLett.82.1345", url: "https://arxiv.org/abs/quant-ph/9810035v1" },
    { title: "Satellite-to-ground quantum key distribution", year: "2017", venue: "arXiv:1707.00542; journal DOI 10.1038/nature23655", url: "https://arxiv.org/abs/1707.00542v1" },
    { title: "Satellite-based entanglement distribution over 1200 kilometers", year: "2017", venue: "Science 356, 1140–1144", url: "https://arxiv.org/abs/1707.01339" },
    { title: "Ground-to-satellite quantum teleportation", year: "2017", venue: "arXiv:1707.00934; journal DOI 10.1038/nature23675", url: "https://arxiv.org/abs/1707.00934" },
    { title: "Satellite-relayed intercontinental quantum network", year: "2018", venue: "Physical Review Letters 120, 030501", url: "https://arxiv.org/abs/1801.04418" },
    { title: "Quantum computational advantage using photons", year: "2020", venue: "arXiv:2012.01625; journal DOI 10.1126/science.abe8770", url: "https://arxiv.org/abs/2012.01625v1" },
    { title: "An integrated space-to-ground quantum communication network over 4,600 kilometres", year: "2021", venue: "Nature 589, 214–219", url: "https://ideas.repec.org/a/nat/nature/v589y2021i7841d10.1038_s41586-020-03093-8.html" },
  ],
  legacy: [
    "Entanglement distribution went from a record of about 100 km to 1,203 km in one step, and satellite key rates rose from about 1 kbit per second in 2017 to 47.8 kbit per second per typical pass in the 2021 network paper. Teleportation went from an Innsbruck table top to a 1,400 km uplink.",
    "The Micius programme also shows a way of working that other groups can copy: decide the loss budget first, rehearse it on the ground with links of 13, 100 and 97 km, set numeric targets for counts and fidelities, then fly. The 2022 review lays this out in enough detail that a reader can check whether the flight experiments met their targets.",
    "His group’s results are often presented as steps toward a global quantum network, as in the CAS report of July 2026. The sources we opened are also clear about what is missing: daytime operation, wider coverage, and quantum repeaters to remove trusted relays.",
    "In computing, Jiuzhang put photonic sampling into the debate about quantum advantage alongside other platforms. The debate itself, with classical algorithms published in reply, is part of the legacy: it forced sharper benchmarks and more careful statements of what a sampling experiment does and does not prove.",
  ],
  misconceptions: [
    {
      myth: "Pan’s experiments teleported objects or sent information faster than light.",
      fact: "Teleportation in the 1997 and 2017 papers transferred the quantum state of a photon, not matter. The receiver cannot use the state until ordinary classical information arrives, so no usable signal outruns light. The 1997 scheme worked only in the quarter of cases where the right detector pattern appeared.",
    },
    {
      myth: "Micius created a quantum network that needs no trust in any node.",
      fact: "The satellite key experiments shared keys between the satellite and each ground station, and the intercontinental link used the satellite as a relay. The 2021 network abstract states that its ground fibre segment uses a trusted relay structure. Trust-free long-distance links would need quantum repeaters, which that abstract says are not yet deployable.",
    },
    {
      myth: "Jiuzhang is a general-purpose quantum computer that beats supercomputers.",
      fact: "Jiuzhang ran Gaussian boson sampling, a specific sampling task. Its paper claims a speed-up of about 10¹⁴ over classical simulation for that task. Classical algorithms published afterwards, such as the 2023 tensor-network method by Oh and colleagues, dispute experimental advantage claims of this type, especially when photon loss is high.",
    },
  ],
  faq: [
    {
      q: "Where and when was Jian-Wei Pan born?",
      a: "A July 2026 report from the Chinese Academy of Sciences gives his birth year as 1970, and his 2024 honorary degree citation from the Chinese University of Hong Kong gives his birthplace as Dongyang, a city in Zhejiang province. None of the sources we opened states his nationality, so we do not state one. His career took place at USTC, in Austria at Innsbruck and Vienna, and at Heidelberg.",
    },
    {
      q: "Where did he study and who did he work with in Austria?",
      a: "Optica’s biography gives a bachelor’s degree from USTC in 1992, a master’s from USTC in 1995 and a PhD from the University of Vienna in 1999. CUHK says he studied first at Innsbruck, then Vienna. His 1997 and 1998 papers list co-authors Dik Bouwmeester, Klaus Mattle, Manfred Eibl, Harald Weinfurter, Matthew Daniell and Anton Zeilinger, with an Innsbruck address.",
    },
    {
      q: "What was Pan’s role in the 1997 teleportation experiment?",
      a: "He was second of six authors on “Experimental quantum teleportation” in Nature 390 (1997). The experiment transferred photon polarisation states from one photon to another using an entangled pair and a beam-splitter Bell measurement, which recognised one of four Bell states, so the scheme worked in a quarter of cases. The same author group then reported three-photon GHZ entanglement in 1998.",
    },
    {
      q: "What is Micius and what did it achieve?",
      a: "Micius is a 635 kg quantum science satellite launched on 16 August 2016 into a sun-synchronous orbit at about 500 km. Its team, led by Pan, reported in 2017 satellite-to-ground key distribution over up to 1,200 km, entanglement distribution to stations 1,203 km apart with a Bell value of 2.37 ± 0.09, and ground-to-satellite teleportation over up to 1,400 km with fidelity 0.80.",
    },
    {
      q: "Why use a satellite instead of optical fibre for quantum keys?",
      a: "Quantum signals cannot be amplified, and fibre loss grows exponentially with distance. At 0.2 dB per km, 1,200 km of fibre lets through about one photon in 10²⁴. A satellite link loses light mainly by beam spreading and a few kilometres of air, and Micius measured about 29 to 44 dB of attenuation at distances of 530 to 1,600 km. The key-distribution paper states the satellite link was up to 20 orders of magnitude more efficient than fibre.",
    },
    {
      q: "What did Jiuzhang show, and is the advantage claim settled?",
      a: "Jiuzhang, posted in December 2020, sent 50 squeezed states into a 100-mode interferometer and recorded up to 76 photon clicks. The paper claims sampling about 10¹⁴ times faster than the best classical simulation. The claim is not settled: a 2023 classical tensor-network algorithm by Oh, Liu, Alexeev, Fefferman and Jiang argues that it outperforms the largest Gaussian boson sampling experiments on their own benchmarks, helped by photon loss.",
    },
    {
      q: "What positions does he hold now?",
      a: "According to the 2024 CUHK citation, he is Executive Vice-President of USTC and Director of the CAS Center for Excellence in Quantum Information and Quantum Physics, and also Vice-President of the Jiusan Society and a member of the National Committee of the Chinese People’s Political Consultative Conference. Optica describes him as Distinguished Chair Professor in Quantum Optics and Quantum Physics at USTC since 2008, and the CAS report of 2026 calls him an academician.",
    },
    {
      q: "Which prizes has he received?",
      a: "Sources we opened list the Optica Fellowship (2016), the AAAS Newcomb Cleveland Prize for 2018 shared with his team, the R. W. Wood Prize (2019), an honorary doctorate from CUHK (2024), and in 2026 the UNESCO-Russia Mendeleev International Prize in the Basic Sciences and an IEEE Photonics Society Quantum Electronics Award with Chao-Yang Lu. CUHK also lists, without years, the International Quantum Communication Award, the ZEISS Research Award, a First Class National Prize for Natural Science, the Future Science Prize and the Pioneer Medal of Reform.",
    },
  ],
  related: [
    { label: "Satellite QKD", href: "/dictionary/satellite-qkd" },
    { label: "Quantum key distribution", href: "/dictionary/quantum-key-distribution" },
    { label: "The BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Quantum teleportation lab", href: "/quantum-teleportation-lab" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Entanglement swapping", href: "/dictionary/entanglement-swapping" },
    { label: "Boson sampling", href: "/algorithms/boson-sampling" },
    { label: "Photonic qubits", href: "/dictionary/photonic-qubit" },
    { label: "Quantum advantage", href: "/dictionary/quantum-advantage" },
  ],
  relatedPeople: ["anton-zeilinger", "nicolas-gisin", "charles-bennett", "artur-ekert", "hoi-kwong-lo", "scott-aaronson"],
  reviewed: "December 2026",
  sources: [
    { title: "Optica: Jian-Wei Pan biography", url: "https://www.optica.org/History/Biographies/bios/Jian-Wei_Pan", note: "Degrees (USTC 1992 and 1995, Vienna PhD 1999), Vienna 1999–2003, Heidelberg after 2003, USTC chair since 2008, chief scientist role, Optica Fellow 2016 and R. W. Wood Prize 2019." },
    { title: "CUHK 93rd Congregation (2024): Professor Pan Jianwei, Doctor of Science honoris causa", url: "https://cong.cuhk.edu.hk/hongrads/459", note: "Birthplace Dongyang, USTC Department of Modern Physics, Innsbruck then Vienna, 2001 return to USTC, 2003 satellite network idea, CAS election, current posts and the list of honours." },
    { title: "Chinese Academy of Sciences: Pan Jianwei wins UNESCO-Russia Mendeleev Prize (14 July 2026)", url: "https://english.casad.cas.cn/newsroom/ma/202607/t20260714_1178335.html", note: "Birth year 1970, the 2026 Mendeleev Prize and its citation theme, the IEEE Photonics Society award with Chao-Yang Lu, and mention of Jiuzhang and Zuchongzhi." },
    { title: "AAAS: Advancement in quantum entanglement earns 2018 AAAS Newcomb Cleveland Prize", url: "https://www.aaas.org/news/advancement-quantum-entanglement-earns-2018-aaas-newcomb-cleveland-prize", note: "Announcement date 31 January 2019, the prize-winning Science paper of 16 June 2017, team of 34 led by Pan, the 1,203 km distance, prize amount and ceremony." },
    { title: "arXiv:1901.11004, Experimental quantum teleportation (Bouwmeester, Pan et al.)", url: "https://arxiv.org/abs/1901.11004", note: "Author list, abstract and the full text: 788 nm photons, 200 fs pulses at 76 MHz, ψ− Bell-state detection with 25% success, polarisations tested and visibilities in Table I." },
    { title: "IDEAS/RePEc record: Experimental quantum teleportation, Nature 390 (1997)", url: "https://ideas.repec.org/a/nat/nature/v390y1997i6660d10.1038_37539.html", note: "Bibliographic record confirming Nature volume 390, issue 6660, pages 575–579, December 1997, and the six authors in order." },
    { title: "arXiv:quant-ph/9810035, Observation of three-photon GHZ entanglement", url: "https://arxiv.org/abs/quant-ph/9810035v1", note: "Authors, posting date 13 October 1998 and the full text: two-pair method, 12:1 ratio, 75% visibility, pair probabilities, 10⁻¹⁰ four-fold efficiency and one event per 150 s." },
    { title: "arXiv:1707.00542, Satellite-to-ground quantum key distribution", url: "https://arxiv.org/abs/1707.00542v1", note: "Author list with Pan last, posting date 3 July 2017, distances up to 1,200 km, kHz key rate and the up to 20 orders of magnitude comparison with fibre." },
    { title: "arXiv:1707.01339, Satellite-based entanglement distribution over 1200 kilometers", url: "https://arxiv.org/abs/1707.01339", note: "Posting date 5 July 2017, Science 356, 1140–1144, stations 1,203 km apart, 1,600–2,400 km path, Bell value 2.37 ± 0.09 and the 12 orders of magnitude comparison." },
    { title: "arXiv:1707.00934, Ground-to-satellite quantum teleportation", url: "https://arxiv.org/abs/1707.00934", note: "Abstract and full text: Ngari station at 5,100 m, 500–1,400 km, 41–52 dB uplink loss, six states, fidelity 0.80 ± 0.01, 911 events over 32 orbits." },
    { title: "arXiv:1801.04418, Satellite-relayed intercontinental quantum network", url: "https://arxiv.org/abs/1801.04418", note: "PRL 120, 030501 (2018); Xinglong, Nanshan and Graz stations, 7,600 km separation, kHz rate per pass, 280 km ground fibre, one-time-pad images and the videoconference." },
    { title: "arXiv:2208.10236, Micius quantum experiments in space (Lu, Cao, Peng, Pan)", url: "https://arxiv.org/pdf/2208.10236", note: "Launch details, orbit, mass and payloads, ground-test history 2003–2013, design loss targets, the 19 December 2016 key pass figures and stated open challenges." },
    { title: "IDEAS/RePEc record: An integrated space-to-ground quantum communication network over 4,600 kilometres", url: "https://ideas.repec.org/a/nat/nature/v589y2021i7841d10.1038_s41586-020-03093-8.html", note: "Nature 589, 214–219 (2021), 32 authors with Pan last; abstract figures of 700+ fibre links, 2,000+ km trusted-relay network, 47.8 kbit/s and 4,600 km." },
    { title: "arXiv:2012.01625, Quantum computational advantage using photons", url: "https://arxiv.org/abs/2012.01625v1", note: "Posting date 3 December 2020, authors, and the abstract’s 50 squeezed states, 100 modes and detectors, 76 clicks, 10³⁰ state space and claimed 10¹⁴ speed-up." },
    { title: "arXiv:2306.03709, Classical algorithm for simulating experimental Gaussian boson sampling", url: "https://arxiv.org/abs/2306.03709", note: "Oh, Liu, Alexeev, Fefferman and Jiang (posted June 2023): a tensor-network method that the authors say outperforms the largest GBS experiments on their benchmarks." },
  ],
};
