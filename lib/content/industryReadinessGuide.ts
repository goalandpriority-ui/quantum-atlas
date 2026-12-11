import type { GuideSection, Reference } from "@/lib/content/gatesGuide";

// Long-form guide shown on /industry-readiness above the full sector assessments.
// Every factual statement here comes from a source in READINESS_GUIDE_REFERENCES or in a sector's own sources,
// each of which was opened and read when the page was last reviewed (December 2026).

export const readinessGuide: GuideSection[] = [
  {
    id: "how-to-use",
    heading: "How to use this guide",
    paragraphs: [
      "Most quantum advice for businesses is written either by vendors, who have something to sell, or by sceptics, who have a point to make. This guide tries to do something narrower. For each sector it asks which problems quantum technology could plausibly help with, what kind of machine that help would need, how strong the published evidence is, and what it would cost an organisation to wait. The answers become a recommended stage: act now, pilot, learn or watch.",
      "Start with your own sector further down the page, then read the sections in this guide that match the questions your leadership is asking. If they are asking about security, read the section on cryptography first. If they are asking whether to buy computer time or hire specialists, read the sections on hardware, pilots and vendor claims. Every sector entry ends with the sources it relies on, and the full reference list at the end of the page links to each document we opened.",
      "Two things this guide is not. It is not a forecast: the scores are editorial judgements from the evidence available when the page was reviewed, and they will move as new results appear. And it is not professional advice: a security, legal or investment decision should rest on your own systems, contracts and specialists, using this page as a map of where to look.",
    ],
  },
  {
    id: "security-first",
    heading: "Why security comes first for almost everyone",
    paragraphs: [
      "The one quantum topic that touches every organisation is cryptography. The public-key algorithms that protect web traffic, software updates and digital signatures today, such as RSA and elliptic-curve schemes, could be broken by a large enough fault-tolerant quantum computer. Nobody has built such a machine. But data recorded today could be stored and decrypted later, and replacing cryptography across a large organisation takes years, so the work has to start long before the threat is real.",
      "The replacement algorithms already exist. On 13 August 2024 the US National Institute of Standards and Technology (NIST) published three post-quantum standards: FIPS 203 for key establishment (ML-KEM), FIPS 204 for digital signatures (ML-DSA) and FIPS 205 for hash-based signatures (SLH-DSA). In March 2025 NIST selected a fifth algorithm, HQC, as a backup for key establishment built on different mathematics, and said it expects to finalise that standard in 2027.",
      "NIST has also set dates. Its final transition report, IR 8547, says that today’s quantum-vulnerable public-key algorithms will be deprecated after 2030 and disallowed after 2035. The same report describes a US federal memorandum that asks agencies to adopt post-quantum key establishment for high-value systems by the end of 2030 and to complete the move for signatures by the end of 2031. Many companies outside the US will meet these dates indirectly, because their customers, suppliers and software vendors follow them.",
      "Deployment is further along than many people assume. In October 2025 Cloudflare reported that most human-initiated traffic to its network already used a hybrid key agreement that combines a classical algorithm with ML-KEM, and that all major browsers enable it by default. For many organisations the first post-quantum protection arrives through browsers, operating systems and cloud services before anyone in the building makes a decision. The work that remains is the part vendors cannot do for you: finding every place your own systems, devices and partners use vulnerable cryptography, and planning how to replace it.",
      "How soon could a code-breaking machine exist? Nobody knows, and this guide does not guess. What we can say is that published estimates have fallen over time. In 2025 Craig Gidney of Google published a resource estimate for factoring a 2048-bit RSA key with less than a million noisy qubits. That is still far beyond any machine that exists, but it is the reason security teams no longer treat the threat as remote.",
      "Quantum key distribution (QKD) is sometimes sold as the answer. It uses quantum physics to share keys, and real links have been built, including a 2017 satellite experiment that delivered entangled photons to ground stations 1,203 km apart. The US National Security Agency, however, does not recommend QKD for securing national security systems. It notes that QKD cannot authenticate the sender by itself, needs special equipment rather than software, often relies on trusted relays that add cost and insider risk, is hard to validate in practice, and is open to denial of service. It calls post-quantum cryptography a more cost-effective and easily maintained solution. That is why most sectors below treat QKD as something to watch, not to buy.",
    ],
  },
  {
    id: "where-computing-fits",
    heading: "Where quantum computing could fit, by kind of problem",
    paragraphs: [
      "Quantum computers are not faster computers in general. They are expected to help with particular kinds of problem, and the strength of the case differs a great deal between them. Grouping a sector’s problems by kind is the quickest way to judge a pitch.",
      "Simulating quantum systems is the strongest case. In 1996 Seth Lloyd showed that a quantum computer can efficiently simulate local quantum systems, which is exactly what chemistry and materials science need. Later work turned this into concrete resource estimates. In 2017 Markus Reiher and colleagues estimated what it would take to study the mechanism of nitrogen fixation in the enzyme nitrogenase and concluded that it would be feasible on a small error-corrected quantum computer. A 2023 review of drug design by Santagati and colleagues found a clear but narrow niche for fault-tolerant machines, mainly in accurate energy calculations for hard molecules. This is why chemicals, materials and pharmaceuticals score high on problem fit but lower on hardware readiness.",
      "Optimisation is the most common pitch and the weakest evidence. For unstructured search, a 1997 result by Bennett, Bernstein, Brassard and Vazirani showed that quantum computers can give at most a quadratic speedup over brute force, not an exponential one. The best-known heuristic for combinatorial optimisation on today’s machines, the quantum approximate optimization algorithm (QAOA), was introduced by Farhi, Goldstone and Gutmann in 2014 with a first performance bound for a simple graph problem. Since then it has been studied widely, but we have not seen a published result in which it beats well-tuned classical solvers on an industrial problem. For logistics, retail, transport and scheduling, the honest message is to improve classical optimisation first.",
      "Machine learning is a mixed picture. Some early quantum machine-learning speedups rested on the HHL algorithm for linear systems, which comes with strict conditions on how data is loaded and read out. Scott Aaronson’s 2015 essay on reading the fine print explains these conditions. In 2018 Ewin Tang found a classical algorithm that matched a claimed exponential quantum speedup for recommendation systems. Training quantum neural networks also faces barren plateaus, described by McClean and colleagues in 2018, where gradients vanish as circuits grow. None of this rules out quantum machine learning, but it does mean that an AI team should ask for a strong classical baseline before believing a claim.",
      "Finance sits between these cases. A 2022 survey by Herman and colleagues collects proposals for portfolio optimisation, risk simulation and machine learning in finance. Some rely on quadratic speedups for Monte Carlo simulation, which need fault-tolerant hardware to pay off. Others rely on optimisation heuristics with the weak evidence described above. Banks with strong research teams have a reason to learn and run small pilots; most others should focus on cryptography.",
    ],
  },
  {
    id: "hardware-today",
    heading: "What today’s hardware can and cannot do",
    paragraphs: [
      "John Preskill’s 2018 paper named today’s machines noisy intermediate-scale quantum, or NISQ, devices: machines whose gate errors limit how large a circuit can run reliably. He wrote that such machines would not change the world right away. Most of the business value described above needs fault-tolerant machines instead, which use error correction to build reliable logical qubits out of many physical ones.",
      "Error correction is now working in the laboratory. In 2024 Google reported a surface-code memory on 101 qubits in which the logical error rate fell by a factor of about 2.14 each time the code grew, the behaviour theory predicts below threshold. A Harvard-led team ran algorithms on up to 48 logical qubits using 280 neutral atoms. Quantinuum reported two-qubit gate fidelity of 99.914 percent on a trapped-ion machine in April 2024. These are real milestones, and they explain why many readiness scores for hardware rose over the past two years.",
      "They are not yet machines that run the chemistry or code-breaking workloads above. IBM’s published plan, for example, aims for a fault-tolerant machine called Starling in 2029 with 200 logical qubits able to run 100 million gates. Roadmaps like this are useful for planning, but they are plans, not results, and every vendor’s dates should be treated that way. Google researchers have also described correlated error bursts caused by cosmic rays in large superconducting arrays, one example of the engineering problems that remain between a laboratory demonstration and a dependable product.",
      "For a reader in a non-specialist sector, the practical rule is simple. If a pitch needs fault tolerance, ask the vendor what logical qubit count and gate count it needs, and compare that with the published roadmaps. If a pitch claims value on today’s noisy machines, ask for the classical comparison, as described in the section on vendor claims.",
    ],
  },
  {
    id: "sensing",
    heading: "Quantum sensing is the quiet success story",
    paragraphs: [
      "Quantum sensing gets less attention than computing, but parts of it are already established. A 2017 review in Reviews of Modern Physics by Degen, Reinhard and Cappellaro names atomic clocks, atomic vapour magnetometers and superconducting quantum interference devices (SQUIDs) as established quantum sensors, and describes newer platforms such as spin qubits in diamond and trapped ions. These devices can measure magnetic and electric fields, rotations, temperature and pressure with very high sensitivity.",
      "For sectors such as defence, aerospace, energy, mining and healthcare, this means the right question is not whether quantum sensing works but whether a particular sensor beats the classical one it would replace, in a real environment, at an acceptable cost. Many proposed uses, such as navigation without satellite signals or new kinds of medical imaging, are still being tested. That is why several sectors below list sensing as a best bet under active piloting rather than as something to buy at scale.",
      "National programmes reflect the same view. India’s National Quantum Mission, approved on 19 April 2023, sets targets for atomic magnetometers with sensitivity of 1 femtotesla per root hertz, for magnetometers based on nitrogen-vacancy centres in diamond at 1 picotesla per root hertz, and for atomic clocks with stability of 10^-19, alongside its computing and communication goals.",
    ],
  },
  {
    id: "running-a-pilot",
    heading: "How to run a sensible pilot",
    paragraphs: [
      "A quantum pilot is worth doing when it builds skills your organisation will need, answers a real question about your own problems, and costs little. It is not worth doing as a marketing exercise. The sectors marked pilot below are those where we think a small, well-scoped project can meet the first two tests.",
      "Access is cheaper than many people expect. IBM’s Open Plan gives free access to its quantum processors for up to 10 minutes of runtime in each 28-day window. Amazon Braket offers machines from several hardware makers, including AQT, IonQ, IQM, QuEra and Rigetti, alongside managed classical simulators, through one cloud account. Most first pilots can run on simulators and free tiers before any money is spent on hardware time.",
      "Three rules make a pilot honest. First, write down the classical baseline before you start: the best method your team or a partner can run, tuned as well as you would tune it in production. Second, choose a problem small enough to run on today’s machines but shaped like the real one, so you learn how the approach would scale. Third, decide in advance what result would make you stop, and record it. A pilot that ends with a clear no is a success if it cost little and taught your team how to judge the next pitch.",
      "Involve the people who would own the result. For chemistry and materials that is your computational science team. For finance it is quantitative research and risk. For security it is your architecture and identity teams. Each sector below lists who to involve in its first 90 days.",
    ],
  },
  {
    id: "reading-claims",
    heading: "How to read a vendor’s claim",
    paragraphs: [
      "A claim that a quantum computer did something no classical computer can do is a claim about the best classical method, and classical methods keep improving. Two recent cases show why the classical comparison matters more than the headline.",
      "In 2023 an IBM team led by Youngseok Kim ran a 127-qubit experiment with error mitigation and argued that its results were beyond brute-force classical simulation. Soon after, Joseph Tindall and colleagues at the Flatiron Institute simulated the same experiment with a tensor network that follows the chip’s wiring, and reported results more accurate than the processor using modest classical resources. In 2024 Andrew D. King and colleagues reported spin-glass dynamics on superconducting quantum annealing processors and titled their paper Beyond-classical computation in quantum simulation. In 2025 Tindall, Mello and colleagues answered with two- and three-dimensional tensor-network simulations of those D-Wave annealing experiments, reporting high accuracy with modest resources.",
      "Neither case means the quantum work was worthless. Each produced real data and pushed classical methods forward. Some newer results are designed to be checked: in October 2025 Google described a verifiable algorithm it calls Quantum Echoes, running a task on its Willow chip in about two hours that it estimated would take about 13,000 times longer on a classical supercomputer. That figure is an estimate, and it is exactly the kind of claim that classical researchers will now test. Results like this are the ones to watch, because they can be confirmed by others.",
      "When a vendor brings you a claim, ask five things: which peer-reviewed paper supports it, whether an independent group has repeated it, what classical method it was compared with and how well that method was tuned, what problem size was run, and how the approach scales. The same five questions appear after the sector assessments below, and each sector adds its own.",
    ],
  },
  {
    id: "public-programmes",
    heading: "Public programmes and skills",
    paragraphs: [
      "Governments treat quantum technology as a long-term capability, and their programmes shape what is available to companies in each country through funding, shared facilities and trained people. India’s National Quantum Mission is a useful example because its targets are public. It has a budget of about ₹6,003.65 crore for the period 2023–24 to 2030–31, aims for quantum computers with 20 to 50 physical qubits within three years, 50 to 100 within five years and 50 to 1,000 within eight years, and plans satellite-based secure communication over 2,000 km. It runs four thematic hubs, at IISc Bengaluru, IIT Madras with C-DOT, IIT Bombay and IIT Delhi.",
      "For an organisation, programmes like this matter in three ways. They create university groups you can partner with instead of hiring a full team. They train the graduates you may hire later. And their published targets give you a neutral yardstick for vendor roadmaps. Where a sector below suggests partnering with a university or consortium, a national programme is usually the place to start looking.",
      "Skills take longer to build than hardware takes to improve. That is why even sectors marked watch are advised to give one or two people time to follow the field, read the sources listed on this page, and keep a short internal note on what has changed. When a real opportunity arrives, those people will be able to recognise it.",
    ],
  },
];

export const READINESS_GUIDE_REFERENCES: Reference[] = [
  {
    label: "NIST FIPS 205, Stateless Hash-Based Digital Signature Standard (13 August 2024)",
    url: "https://csrc.nist.gov/pubs/fips/205/final",
    note: "The third post-quantum standard, SLH-DSA.",
  },
  {
    label: "NIST news, NIST selects HQC as fifth algorithm for post-quantum encryption (11 March 2025)",
    url: "https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption",
    note: "Backup key-establishment algorithm, with a final standard expected in 2027.",
  },
  {
    label: "Lloyd, Universal quantum simulators, Science 273 (1996)",
    url: "https://fab.cba.mit.edu/classes/862.22/notes/computation/Lloyd-1996.pdf",
    note: "Efficient simulation of local quantum systems.",
  },
  {
    label: "Harrow, Hassidim and Lloyd, Quantum algorithm for linear systems of equations (2009)",
    url: "https://arxiv.org/abs/0811.3171",
    note: "The HHL algorithm behind many early quantum machine-learning proposals.",
  },
  {
    label: "Aaronson, Read the fine print, Nature Physics 11 (2015)",
    url: "https://www.nature.com/articles/nphys3272",
    note: "The conditions under which HHL-style speedups hold.",
  },
  {
    label: "Preskill, Quantum Computing in the NISQ era and beyond (2018)",
    url: "https://arxiv.org/abs/1801.00862",
    note: "Defines noisy intermediate-scale quantum machines.",
  },
  {
    label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays (2023)",
    url: "https://arxiv.org/abs/2312.03982",
    note: "Up to 48 logical qubits using 280 neutral atoms.",
  },
  {
    label: "Quantinuum, record two-qubit gate fidelity of 99.914% (April 2024)",
    url: "https://quantinuum.com/news/quantinuum-extends-its-significant-lead-in-quantum-computing-achieving-historic-milestones-for-hardware-fidelity-and-quantum-volume",
    note: "Trapped-ion two-qubit gate fidelity.",
  },
  {
    label: "McEwen et al., Resolving catastrophic error bursts from cosmic rays in large arrays of superconducting qubits (Google Research)",
    url: "https://research.google/pubs/resolving-catastrophic-error-bursts-from-cosmic-rays-in-large-arrays-of-superconducting-qubits/",
    note: "Correlated errors caused by cosmic rays.",
  },
  {
    label: "Kim et al., Evidence for the utility of quantum computing before fault tolerance, Nature 618 (2023)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970/",
    note: "IBM’s 127-qubit error-mitigated experiment.",
  },
  {
    label: "Tindall et al., Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment (2023)",
    url: "https://ar5iv.labs.arxiv.org/html/2306.14887",
    note: "Classical simulation of the Kim experiment.",
  },
  {
    label: "King et al., Beyond-classical computation in quantum simulation (2024)",
    url: "https://arxiv.org/abs/2403.00910",
    note: "Spin-glass dynamics on quantum annealing processors, claimed beyond classical reach.",
  },
  {
    label: "Tindall, Mello et al., Dynamics of disordered quantum systems with two- and three-dimensional tensor networks (2025)",
    url: "https://arxiv.org/abs/2503.05693",
    note: "Tensor-network simulation of the D-Wave annealing experiments.",
  },
  {
    label: "Google Research blog, A verifiable quantum advantage (October 2025)",
    url: "https://research.google/blog/a-verifiable-quantum-advantage/",
    note: "The Quantum Echoes result.",
  },
  {
    label: "IBM Quantum documentation, IBM Quantum plans overview",
    url: "https://quantum.cloud.ibm.com/docs/guides/plans-overview",
    note: "Open Plan access limits.",
  },
];
