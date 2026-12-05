import type { Programme } from "./programmeTypes";

export const ustcInstitution: Programme = {
  slug: "ustc-hefei-quantum",
  name: "USTC and Hefei National Laboratory",
  shortName: "USTC and Hefei",
  country: "China",
  tagline: "The Pan Jianwei group in Hefei: Jiuzhang photonic machines, Zuchongzhi superconducting processors, Micius-era communication, and how to read advantage claims and counter-claims.",
  metaDescription:
    "The University of Science and Technology of China (USTC) and Hefei National Laboratory: Zuchongzhi-3 with 105 qubits, Jiuzhang 4.0 with 3,050 photons, the Pan Jianwei team, the Hefei site and the classical-simulation counter-claims.",
  summary:
    "The University of Science and Technology of China, USTC, in Hefei is home to the team led by Pan Jianwei that built the Jiuzhang photonic machines and the Zuchongzhi superconducting processors. A national laboratory in Hefei, named Hefei National Laboratory in paper affiliations, hosts much of the work. This page uses USTC's English news pages, the Bulletin of the Chinese Academy of Sciences and press reports to explain what has been claimed, how it has been challenged and what is not public.",
  snapshot: [
    { label: "Institutions", value: "University of Science and Technology of China (USTC), Chinese Academy of Sciences (CAS), and Hefei National Laboratory, Anhui province" },
    { label: "Lead scientist", value: "Pan Jianwei, a CAS member; Zhu Xiaobo and Peng Chengzhi are named with him on Zuchongzhi-3" },
    { label: "Superconducting", value: "Zuchongzhi-3: 105 qubits and 182 couplers, published in Physical Review Letters on 3 March 2025" },
    { label: "Photonic", value: "Jiuzhang 4.0: up to 3,050 photons in an 8,176-mode circuit, reported in Nature in May 2026" },
    { label: "Advantage claims", value: "Boson sampling and random circuit sampling, both tasks chosen to be hard for classical computers" },
    { label: "Counter-claims", value: "USTC itself reported in 2023 that a classical algorithm on over 1,400 A100 GPUs could do Google's 2019 task in 14 seconds" },
    { label: "Unverified", value: "Budget of the national laboratory; press figures such as a $10 billion estimate are not confirmed by an official source opened here" },
  ],
  sections: [
    {
      heading: "What this page covers and what it leaves out",
      body: [
        "This page is about the research group at the University of Science and Technology of China, USTC, in Hefei, the capital of Anhui province, and the national laboratory built around it. It is the most visible quantum research centre in China, and its results are quoted in news from many countries.",
        "It is built from documents that were opened and read: two pages on USTC's English site, one on Jiuzhang 4.0 and one on Zuchongzhi-3, and the Bulletin of the Chinese Academy of Sciences of 24 April 2025 on Zuchongzhi-3. Several other facts were seen only as search excerpts, including press reports from 2017 to 2019 on the national laboratory, and the sources list says which.",
        "The page does not rank USTC against American or other groups, because no source offers a common measure. It does not give budgets, because no official figure was opened. It does not describe military applications beyond what a named source says, and it does not speculate on them.",
        "A word on terms. A quantum computational advantage claim says that a quantum device finished a specific task much faster than the best known classical method. Boson sampling and random circuit sampling are two such tasks, designed to be hard for classical computers and of little direct use. Both are explained below. For the national picture, see the page on China's programme on this site.",
      ],
    },
    {
      heading: "Who is in the team",
      body: [
        "Pan Jianwei is the central figure. The Bulletin of the Chinese Academy of Sciences calls him a CAS member and says the Zuchongzhi-3 research was led by him and his USTC colleagues Zhu Xiaobo and Peng Chengzhi, with colleagues at home and abroad. A China Daily report of March 2019, seen as a search excerpt, says Pan began putting together a quantum science research team at the Hefei university in 2001.",
        "Lu Chaoyang is the only team member named in the USTC page on Jiuzhang 4.0, and an earlier USTC page names him as a member of the research team and professor at USTC. A commentary site, seen as an excerpt, adds names such as Guo Guangcan, Du Jiangfeng and Chen Yu'ao as USTC quantum faculty, and describes Zhu Xiaobo as having spent five years at NTT Basic Research Laboratories in Japan before joining USTC in 2016. Because that is commentary and not an official source, this page treats it as indicative only.",
        "The Zuchongzhi-3 page on USTC's site lists partners: the Shanghai Research Center for Quantum Sciences, the Henan Key Laboratory of Quantum Information and Cryptography, the China National Institute of Metrology, the Jinan Institute of Quantum Technology, the School of Microelectronics at Xidian University and the Institute of Theoretical Physics under the Chinese Academy of Sciences. That list shows a network of institutes around the core group, including one that handles fabrication and measurement standards.",
      ],
    },
    {
      heading: "The Hefei site and the national laboratory",
      body: [
        "The Hefei quantum enterprise did not begin as one project. A commentary site says the roots go back to 1999, when USTC established its first quantum communication laboratory with support from the Chinese Academy of Sciences. That claim is from commentary and is treated as background.",
        "The sources opened show the later steps. A South China Morning Post article of 2017, seen as a search excerpt, reported that a National Laboratory for Quantum Information Science would be built on a 37-hectare site next to a small lake in Hefei, that Pan Jianwei had told local officials that technology developed there would be of immediate use to the armed forces, and that one mission was to build a quantum computer. The same article quotes Pan as saying the plan was to achieve quantum supremacy by 2020 or sooner.",
        "A China Daily report of July 2019 says the Innovation Institute for Quantum Information and Quantum Technology, operated by the Chinese Academy of Sciences, was topped out in Hefei on 30 June 2019 and would serve as an important component of the national laboratory system after final approval from central authorities. Another China Daily report of May 2019 gives the area as 330 hectares. The two reports differ from the 37-hectare figure of 2017, and this page does not decide which is correct. They may describe different phases or different measures.",
        "A popular science article seen as an excerpt gave a figure of $10 billion for the laboratory, and a US Air Force institute page republished it. The excerpts do not say where the figure comes from, and no official source for it was opened, so this page treats it as a press estimate that is not confirmed.",
        "By the time of the Zuchongzhi-3 and later papers, the affiliation Hefei National Laboratory appears in the author lists, for example in a paper correction on superconducting quantum computing seen as an excerpt that lists Hefei National Laboratory alongside Tsinghua's Center for Quantum Information and Beijing's quantum academy. That shows the laboratory exists as an institutional affiliation, but the excerpts do not describe its budget, governance or staff numbers.",
      ],
    },
    {
      heading: "Zuchongzhi: the superconducting line",
      body: [
        "The Zuchongzhi series is the group's superconducting processor line. The USTC page on Zuchongzhi-3 and the Bulletin describe it as a prototype with 105 qubits and 182 couplers, following the 66-qubit Zuchongzhi-2 and the 66-qubit Zuchongzhi-2.1 of 2021. It was published as a cover article in Physical Review Letters on 3 March 2025.",
        "The Bulletin gives performance numbers: a coherence time of 72 microseconds, simultaneous single-qubit gate fidelity of 99.90 percent, simultaneous two-qubit gate fidelity of 99.62 percent and simultaneous readout fidelity of 99.13 percent. Simultaneous means measured while all qubits operate together, which is stricter than a best single pair.",
        "The headline benchmark is random circuit sampling on an 83-qubit, 32-layer task. The USTC page and the Bulletin report that the processor runs about 10 to the 15th times faster than the most powerful supercomputer, and about a million times faster than the latest Google results. The authors describe it as the strongest quantum computational advantage in a superconducting system to date.",
        "The Bulletin also describes ongoing work on error correction using a distance-7 surface code, with plans for distances 9 and 11, and on a two-dimensional grid architecture to improve interconnectivity. These are stated plans in a Bulletin article, not results.",
        "A journal reviewer is quoted calling the work benchmarking a new superconducting quantum computer that shows state-of-the-art performance, and Physics Magazine ran a viewpoint on the paper, per the Bulletin.",
      ],
    },
    {
      heading: "Jiuzhang: the photonic line",
      body: [
        "The Jiuzhang series encodes information in photons and solves a task called Gaussian boson sampling. Sources opened give the sequence of photon counts: Jiuzhang in 2020 with up to 76 detected photons, Jiuzhang 2.0 in 2021 with 113, Jiuzhang 3.0 in October 2023 with 255, and Jiuzhang 4.0 in May 2026 with up to 3,050.",
        "The USTC page on Jiuzhang 4.0, dated 14 May 2026 and based on Xinhua, says the study was published in Nature. It reports that the team integrated 1,024 high-efficiency squeezed-state optical fields into an 8,176-mode spatiotemporally hybrid-coded circuit and manipulated and detected up to 3,050 photons. It says the team developed a high-efficiency optical parametric oscillator light source and a spatiotemporally hybrid-coded interferometer.",
        "The page reports that the machine solved the Gaussian boson sampling problem more than 10 to the 54th times faster than the world's most powerful supercomputer. Lu Chaoyang is quoted saying the most complex sample takes 25 microseconds while the supercomputer would need more than 10 to the 42nd years, and that the work could enable trillion-qubit-mode three-dimensional cluster states and fault-tolerant optical quantum computing hardware in the future.",
        "The last quote is a statement about the future. The page does not claim that fault-tolerant optical hardware has been built. A reader should keep that separation.",
        "Earlier USTC pages describe Jiuzhang 3.0 as 10 quadrillion times faster than the supercomputers at the Gaussian boson sampling task, and a Bulletin line gives 10 to the 16th. These are the same claim in two notations.",
      ],
    },
    {
      heading: "How advantage claims work, and how they are challenged",
      body: [
        "An advantage claim is only as strong as the classical method it is compared with. The comparison is made against the best known classical algorithm at the time, and algorithms improve. The Bulletin gives an example from the group's own work: Google's 53-qubit Sycamore finished a task in 200 seconds in 2019, a task the article says would take about 10,000 years on the fastest supercomputer of that time. In 2023 USTC researchers showed that a classical algorithm could do the same task in 14 seconds using over 1,400 A100 GPUs, and the article says that on Frontier supercomputers with expanded memory the task takes 1.6 seconds.",
        "That is a notable example of a team reporting a counter-claim to a rival's advantage result. It also shows why headlines about speedups of 10 to the 15th or the 54th should be read as claims against a stated classical baseline, and why they may change when better classical methods appear. USTC's own text says establishing advantage requires long-term competition between classical algorithms and quantum hardware, according to an earlier page on Jiuzhang 3.0 seen as an excerpt.",
        "Two further cautions apply. First, random circuit sampling and Gaussian boson sampling are tasks chosen because they are hard to simulate, not because the answers are useful. An advantage on them shows hardware capability but not a practical application. Second, the speedup figures depend on the estimated cost of classical simulation, which is an extrapolation for very large cases. The sources opened do not give the classical estimate method for Jiuzhang 4.0, so a reader should look for it in the Nature paper.",
        "None of this suggests that the results are not real devices doing real experiments. It says that the headline ratio is the least reliable part of the claim and the device description is the most reliable.",
      ],
    },
    {
      heading: "Boson sampling and circuit sampling in plain language",
      body: [
        "Gaussian boson sampling sends special light states, called squeezed states, through a network of beam splitters and counts which output channels the photons come out of. The probabilities of outcomes depend on a matrix quantity that is very hard to compute for large networks. The device does not compute it; it simply produces samples from the distribution, and the claim is that producing such samples is hard classically. This is general background, not a statement from the sources.",
        "Random circuit sampling runs a randomly chosen sequence of gates on qubits and measures the result many times. The output distribution is hard to reproduce classically for enough qubits and layers. The Zuchongzhi-3 benchmark uses 83 qubits and 32 layers according to the Bulletin.",
        "In both cases, how well the device matches the ideal distribution is measured by a fidelity or cross-entropy score, and a high score on a hard task is the evidence. The sources opened give speedup factors but not the scores, so this page does not either.",
        "The numbers 3,050 photons and 8,176 modes in the Jiuzhang 4.0 description say how large the optical circuit is. Larger circuits make classical simulation harder, but they also make loss more important, since each lost photon changes the distribution. The page says the processors are low loss, which is the team's claim.",
      ],
    },
    {
      heading: "Communication and the Micius era",
      body: [
        "USTC's group is also known for quantum communication. A commentary item seen as an excerpt describes Peng Chengzhi as chief engineer of the Micius satellite. A USTC physics page seen as an excerpt lists news of multi-node entanglement in a metropolitan network, and the existing page on China's programme on this site covers the long-distance network and satellite work.",
        "This site's research page on satellite-to-ground quantum key distribution of 2017 covers the Micius result in more detail. For this page the point is that the same Hefei group works across computing, communication and metrology, and that a reader should not assume a result in one area says anything about another.",
        "The sources opened for this page do not give details of current communication results, so this page does not describe them.",
      ],
    },
    {
      heading: "Strengths visible in the public record",
      body: [
        "Judged only by what was opened, several strengths stand out. The first is continuity: the same leader appears in results from 2020 to 2026, across two different hardware platforms, photonic and superconducting.",
        "The second is scale of device reporting. The Bulletin reports gate fidelities and coherence for Zuchongzhi-3 with the word simultaneous, a stricter measure than best-pair numbers, and publishes in a leading physics journal with a cover article.",
        "The third is a network of partner institutes, from metrology to microelectronics, that shows capacity to fabricate and test devices beyond one lab.",
        "The fourth is candour about classical counter-claims. The team's own 2023 algorithm result is reported in the Bulletin, which is a healthy sign in a field that is prone to hype.",
        "The fifth is an open stated plan for error correction, with distance-7 surface code results and a path to larger distances.",
      ],
    },
    {
      heading: "Gaps and open questions",
      body: [
        "Several questions have no answer in the opened sources. The first is the national laboratory's budget and staffing. The press figures from 2017 to 2019 differ, and none is from an official source opened here.",
        "The second is independent verification. The speedup claims are the group's own, and the sources opened do not report independent classical simulation attempts against Zuchongzhi-3 or Jiuzhang 4.0.",
        "The third is the path from sampling advantage to useful computation. The Bulletin lists error correction work, but the sources do not give logical error rates or a timeline.",
        "The fourth is access and collaboration: how outside researchers can work with the group, and how export controls and international collaboration affect it, is not described in the opened sources.",
        "The fifth is the role of the military. The 2017 report quotes Pan on armed forces use, and this page reports that attributed statement without adding to it.",
      ],
    },
    {
      heading: "Where sources disagree or are incomplete",
      body: [
        "The first case is the size of the Hefei site: 37 hectares in a 2017 report and 330 hectares in a 2019 report. The second is the laboratory's cost, where a $10 billion press figure has no opened official source.",
        "The third is notation: the Bulletin writes 1015 and 1016 where it means 10 to the 15th and 10 to the 16th, because the superscript was lost. This page reads them as powers of ten, as the USTC page on Zuchongzhi-3 does.",
        "The fourth is the naming of the institution: USTC, the University of Science and Technology of China, the Chinese Academy of Sciences' Innovation Academy and Hefei National Laboratory are related but not identical bodies. The opened sources do not set out the legal relationship, so this page treats them as linked.",
        "The fifth is the nature of sources: USTC pages are press releases from the group's own university, and the Xinhua text on Jiuzhang 4.0 is state media. Neither is an independent assessment.",
      ],
    },
    {
      heading: "For students",
      body: [
        "This is general guidance, not an admissions statement. USTC runs graduate programmes in physics and in quantum information, and admission routes for international students change, so read the official English pages. The USTC site lists admission and schools sections.",
        "Helpful preparation includes quantum mechanics, quantum optics, solid-state physics, microwave engineering and Python. For photonics, learn about squeezed light, interferometers and single-photon detectors. For superconducting devices, learn circuit quantum electrodynamics, fabrication and measurement. For error correction, learn the surface code.",
        "A student can read the Physical Review Letters paper on Zuchongzhi-3 and the Nature paper on Jiuzhang 4.0 as case studies in how an advantage claim is built and tested.",
        "None of the opened sources gives placement or salary data. The page on China's programme on this site gives national context.",
      ],
    },
    {
      heading: "For engineers and professionals",
      body: [
        "Engineers can learn from the partner list. Metrology institutes, microelectronics schools and quantum technology institutes appear next to the core group, which suggests demand for fabrication, measurement standards, control electronics and cryogenic engineering. These are general observations, not a skills list from USTC.",
        "Photonic work needs low-loss optics, single-photon detectors, laser and parametric oscillator engineering and large-scale optical packaging. Superconducting work needs thin-film fabrication, microwave control and dilution refrigeration.",
        "Readers working for companies should note that the commercial side of Chinese quantum computing is covered on this site in the Origin Quantum company page and the Origin Wukong hardware page, which are separate from the USTC group.",
        "A practical tip for collaboration: ask early about export control and data requirements on both sides, since the sources opened say nothing about them.",
      ],
    },
    {
      heading: "How to read news about USTC and Hefei",
      body: [
        "News about the group usually comes through Xinhua and university pages and often leads with a speedup factor. Read each report in three steps. First, find the device: qubits or photons, couplers or modes, fidelities. Second, find the task and the classical baseline. Third, find the paper and check whether it is peer reviewed.",
        "When a headline says a record, ask whether the record is for a device size, a speed ratio or a fidelity, since they are different things. When it says fault tolerant, check whether it describes a result or a future possibility, as in the Jiuzhang 4.0 quotes.",
        "Prefer primary sources: the journals, USTC and the Chinese Academy of Sciences. Treat state media as summaries and speed ratios as claims against a baseline.",
      ],
    },
    {
      heading: "Reading the numbers carefully",
      body: [
        "Six numbers recur. The first is 105 qubits and 182 couplers, a device description. The second is 72 microseconds coherence and 99.62 percent two-qubit fidelity, performance numbers for Zuchongzhi-3 reported in the Bulletin. The third is 83 qubits and 32 layers, the benchmark size. The fourth is 10 to the 15th, a speed ratio against a supercomputer. The fifth is 3,050 photons and 8,176 modes, the device size of Jiuzhang 4.0. The sixth is 10 to the 54th, another speed ratio.",
        "A sensible habit is to attach one question to each number: what was counted, by whom, when and against what baseline. Device numbers are more stable than ratios. A ratio of 10 to the 54th compared with a classical simulation estimate is a statement about an extrapolation.",
      ],
    },
    {
      heading: "How this fits the Chinese programme",
      body: [
        "The page on China's programme on this site covers the national picture: the Hefei laboratory, the long-distance network, Zuchongzhi, Jiuzhang and the commercial machines. This page goes into one centre in more detail. Together with the Tsinghua, Beijing quantum academy and Peking University pages in this section, it shows several institutions with different roles: Hefei for flagship hardware, Tsinghua for trapped ions, Beijing's academy for superconducting and materials work, and Peking University for quantum materials.",
        "That division is this page's reading of the opened sources and not an official classification. The institutions overlap and collaborate, as the shared affiliations in papers show.",
      ],
    },
    {
      heading: "What this page cannot tell you",
      body: [
        "This page cannot tell you how the Hefei group compares with groups elsewhere, because no opened source offers a common measure. It cannot tell you the laboratory's budget, the number of staff or the state of any military collaboration. It cannot tell you whether the speedup ratios will survive better classical algorithms. And it cannot tell you the detail behind any single result, because the papers themselves were not opened.",
        "What it can do is show the structure: who leads, what was claimed, how it was challenged and what to check. Readers who need more should read the papers and the official pages.",
      ],
    },
    {
      heading: "A timeline of claims and counter-claims",
      body: [
        "Putting the opened sources in order shows a pattern. In 2019 Google reported a 53-qubit Sycamore result. In December 2020 USTC reported the first Jiuzhang with up to 76 detected photons. In 2021 came Jiuzhang 2.0 with 113 photons and the 66-qubit superconducting Zuchongzhi system, which USTC's pages describe as making China the only country to achieve advantage on two mainstream technical routes. In October 2023 Jiuzhang 3.0 followed with 255 photons.",
        "In the same year, per the Bulletin, USTC researchers showed a classical algorithm that completed Google's 2019 task in 14 seconds on over 1,400 A100 GPUs. In October 2024 Google reported a 67-qubit result, which the Bulletin says outperformed classical supercomputers by nine orders of magnitude. In March 2025 Zuchongzhi-3 was published, and in May 2026 Jiuzhang 4.0.",
        "Read as a sequence, the record is a race in which each claim sets a new baseline and is followed by new classical methods or new hardware. The claims of any one year are best understood as the state of the contest at that time, not as final positions. That reading is this page's own summary of the opened sources.",
        "A fair reader would also note that the sources are mostly from the groups themselves and from state media. Independent verification, when it exists, usually appears as separate papers by classical-simulation specialists, and a reader who wants the full picture should search for those.",
      ],
    },
    {
      heading: "How to check an advantage paper",
      body: [
        "A short checklist helps. First, what is the task, and is it defined precisely enough for others to attempt classically? Second, what is the device performance on the task, such as a fidelity or cross-entropy score, and is it high enough to be distinguished from noise or from a cheap spoofing method? Third, what is the classical baseline, and how was its cost estimated, by direct runs or by extrapolation? Fourth, has anyone else tried to simulate it? Fifth, is the claim about time, energy or both?",
        "For Gaussian boson sampling, a particular concern is that loss and imperfect squeezing can make the output closer to a distribution that is easier to simulate. Papers address this with tests such as comparing marginal distributions and higher-order correlations. For random circuit sampling, the concern is whether the measured score reflects the ideal circuit or a noisy approximation that a classical method could reproduce.",
        "None of these concerns is a reason to dismiss either result. They are the questions on which the field itself argues, and they are the reason to read the paper and not only the headline. The sources opened here are summaries and do not answer them.",
      ],
    },
    {
      heading: "What state-media coverage does and does not tell you",
      body: [
        "Two of the opened pages reproduce Xinhua text. Xinhua is a state news agency. Its reports on research are usually accurate on device numbers taken from papers, and they emphasise national milestones and speed ratios. The Zuchongzhi-3 text in USTC's news section frames the work as a direct indicator of national research strength and says that China and the United States are the two global frontrunners, which is a framing and not a measurement.",
        "A reader can use such reports for what they do well: dates, device sizes, names and the journal. For comparisons with other countries, for the significance of a result and for claims about the future, look to the paper's own discussion section and to independent commentary.",
        "The same advice applies to company and laboratory press releases in other countries, including the national centers covered elsewhere in this section. The point is not that one country's reports are less reliable, but that every press office is an interested party.",
      ],
    },
    {
      heading: "From sampling to error correction: the stated next step",
      body: [
        "The Bulletin describes ongoing work on quantum error correction using a distance-7 surface code, with plans for distances 9 and 11. In a surface code, the distance is a measure of how many errors the code can tolerate, and larger distances need more physical qubits per logical qubit but can suppress errors further if the physical error rates are low enough. A step from distance 7 to 9 to 11 is therefore a test of whether adding qubits actually reduces errors.",
        "The Bulletin gives no logical error rates for these experiments, so a reader cannot yet judge how close the group is to the break-even point that other centers in this section discuss. The two-dimensional grid architecture, also mentioned, is aimed at the interconnectivity that larger codes need.",
        "This is the stage at which an advantage-focused programme becomes a useful-computing programme, and it is the stage at which claims should be most carefully checked, because logical error rates are numbers that can be compared across groups in a way that sampling speed-ups cannot.",
      ],
    },
    {
      heading: "Working with or studying near Hefei: what is known",
      body: [
        "The opened sources show that the group works with partners across China, including a metrology institute, a microelectronics school, institutes in Henan, Shanghai and Jinan, and the Institute of Theoretical Physics in Beijing. They do not describe how foreign researchers can collaborate, or what restrictions apply to joint work. A foreign student or company should ask the university directly and should check the rules of their own country on research collaboration.",
        "For students already in China, USTC's graduate schools and the Chinese Academy of Sciences' university system are the entry points the sources point to, but the opened pages give no admission figures. This page does not estimate them.",
      ],
    },
    {
      heading: "Why the photon count matters, and what it does not show",
      body: [
        "The jump from 255 photons in Jiuzhang 3.0 to up to 3,050 in Jiuzhang 4.0 is a factor of about twelve, which is this page's own arithmetic from the two figures. It is a large engineering step, and the USTC page links it to a circuit with 8,176 modes and 1,024 squeezed-state fields.",
        "What a larger photon number does not show is usefulness. The task remains sampling, and the page's own comparison to a supercomputer is a statement about that task. It also does not show that the machine is programmable in the sense of running arbitrary algorithms, although the page calls the prototype programmable. A reader who wants to know what the machine can be configured to do should consult the paper.",
        "The best summary of what the result shows is device scale and low loss, which are prerequisites for later photonic computing schemes. Whether those schemes will work is the question the quoted future possibilities leave open.",
      ],
    },
    {
      heading: "Glossary",
      body: [
        "USTC: University of Science and Technology of China. CAS: Chinese Academy of Sciences. Coupler: a tunable connection between superconducting qubits. Coherence time: how long a qubit keeps its state. Fidelity: how close an operation is to ideal. Random circuit sampling: running random gates and sampling the output. Gaussian boson sampling: sampling photon counts from squeezed light in an interferometer. Squeezed state: a light state with reduced noise in one property. Quantum computational advantage: a quantum device beating the best known classical method on a task. Surface code: an error-correcting code on a grid of qubits. Logical qubit: an error-protected qubit.",
      ],
    },
    {
      heading: "What this page is based on",
      body: [
        "Primary sources opened: USTC's English page on Jiuzhang 4.0 of 14 May 2026 and the Bulletin of the Chinese Academy of Sciences of 24 April 2025 on Zuchongzhi-3. USTC's page on Zuchongzhi-3, the 2017 to 2019 reports on the laboratory, the commentary item and the paper-correction affiliations were seen as search excerpts.",
        "Arithmetic marked as this page's own: none beyond restating the sources. Nothing on this page is investment, admissions, career or policy advice.",
      ],
    },
  ],
  timeline: [
    { year: "2001", event: "Pan Jianwei begins putting together a quantum research team at USTC, per a China Daily report." },
    { year: "2017", event: "Press reports describe a planned National Laboratory for Quantum Information Science in Hefei." },
    { year: "2019", event: "The Innovation Institute for Quantum Information and Quantum Technology is topped out in Hefei, per China Daily." },
    { year: "2020 to 2023", event: "Jiuzhang (76 photons), Jiuzhang 2.0 (113) and Jiuzhang 3.0 (255) are reported; Zuchongzhi-2 and 2.1 follow in 2021." },
    { year: "3 March 2025", event: "Zuchongzhi-3, 105 qubits and 182 couplers, is published in Physical Review Letters." },
    { year: "May 2026", event: "Jiuzhang 4.0 with up to 3,050 photons is reported in Nature." },
  ],
  watch: [
    "Independent classical simulation attempts against Zuchongzhi-3 and Jiuzhang 4.0.",
    "Logical-qubit results beyond the distance-7 surface code mentioned in 2025.",
    "Official figures for the national laboratory's budget and staffing.",
    "Any move from sampling advantage to a task with a practical answer.",
    "Papers from the group on the two-dimensional grid architecture.",
  ],
  faq: [
    {
      q: "What is Zuchongzhi-3?",
      a: "A superconducting quantum processor from the USTC team with 105 qubits and 182 couplers, published in Physical Review Letters on 3 March 2025. It is reported to run a random circuit sampling task about 10 to the 15th times faster than the fastest supercomputer.",
    },
    {
      q: "What is Jiuzhang 4.0?",
      a: "A photonic machine reported in Nature in May 2026 that manipulated and detected up to 3,050 photons in an 8,176-mode circuit, with a claimed speedup of more than 10 to the 54th at Gaussian boson sampling.",
    },
    {
      q: "Have these advantage claims been challenged?",
      a: "Classical algorithms have narrowed earlier claims. USTC itself reported in 2023 that over 1,400 A100 GPUs could do Google's 2019 task in 14 seconds. Independent challenges to the newest results were not found in the sources opened.",
    },
    {
      q: "Is the national laboratory budget known?",
      a: "Not from an official source opened here. Press reports gave estimates, including $10 billion, without a confirmed source.",
    },
    {
      q: "Are these machines useful computers?",
      a: "The advantage tasks are sampling problems chosen to be hard for classical computers and have little direct use. Fault-tolerant optical computing is described as a future possibility, not a built system.",
    },
  ],
  refs: [
    {
      title: "Chinese scientists develop Jiuzhang 4.0, setting new world record in quantum computing",
      url: "https://en.ustc.edu.cn/info/1011/5169.htm",
      publisher: "University of Science and Technology of China (Xinhua text)",
      note: "Dated 14 May 2026. Opened. Source for photon numbers, modes and quotes.",
    },
    {
      title: "Zuchongzhi-3 sets new benchmark with 105-qubit superconducting quantum processor",
      url: "https://www.bcas.cas.cn/highlight/202504/t20250424_1041936.html",
      publisher: "Bulletin of the Chinese Academy of Sciences",
      note: "Dated 24 April 2025. Opened. Source for fidelities, benchmark and the 14-second classical result.",
    },
    {
      title: "Zuchongzhi-3: a 105-qubit superconducting quantum processor with 10^15 times speedup in circuit sampling",
      url: "https://en.ustc.edu.cn/info/1007/5015.htm",
      publisher: "University of Science and Technology of China",
      note: "Dated 3 March 2025. Seen as a search excerpt; lists partners.",
    },
    {
      title: "China hits new landmark in global quantum computing race",
      url: "https://news.ustc.edu.cn/info/1056/90751.htm",
      publisher: "USTC news (Xinhua)",
      note: "Dated 3 March 2025. Seen as a search excerpt.",
    },
    {
      title: "China building world's biggest quantum research facility",
      url: "https://amp.scmp.com/news/china/society/article/2110563/china-building-worlds-biggest-quantum-research-facility",
      publisher: "South China Morning Post",
      note: "2017. Seen as a search excerpt; 37-hectare site and armed forces remark.",
    },
    {
      title: "World-largest quantum laboratory topped out in Hefei",
      url: "https://subsites.chinadaily.com.cn/hefeiht/2019-07/05/c_386183.htm",
      publisher: "China Daily",
      note: "5 July 2019. Seen as a search excerpt.",
    },
    {
      title: "Hefei eyes sustainable growth with rapid high-tech strides",
      url: "https://www.chinadaily.com.cn/a/201905/07/WS5cd0ea83a3104842260ba39f.html",
      publisher: "China Daily",
      note: "7 May 2019. Seen as a search excerpt; gives 330 hectares.",
    },
  ],
  links: [
    { label: "National programme: China", href: "/programmes/china" },
    { label: "Company: Origin Quantum", href: "/companies/origin-quantum" },
    { label: "Hardware: Origin Wukong", href: "/hardware/origin-wukong" },
    { label: "Research: satellite-to-ground QKD, 2017", href: "/research/liao-satellite-to-ground-qkd-2017" },
    { label: "Algorithm: BB84 protocol", href: "/algorithms/bb84-protocol" },
    { label: "Hardware: Google Willow (comparison)", href: "/hardware/google-willow" },
  ],
  checkedOn: "December 2026",
};
