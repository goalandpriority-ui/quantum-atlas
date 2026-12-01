import type { DeepProfile } from "../deepTypes";

export const quera: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Neutral atoms: the idea and the trade-offs",
      body: [
        "QuEra builds quantum computers from individual neutral atoms held in place by focused laser beams called optical tweezers. Because the atoms can be moved, the connections between qubits can be rearranged during a computation, which allows any-to-any style connectivity that fixed chips cannot match. Google's own comparison of the approaches, published when it added a neutral atom programme, states that neutral atoms have scaled to arrays of about ten thousand qubits with cycle times of milliseconds, against about a microsecond for superconducting chips, and that the outstanding challenge is demonstrating deep circuits with many cycles.",
        "That description explains QuEra's research priorities. If the atoms can be many but are slow, the work that matters is making each cycle count: better error correction, faster operations, and continuous operation so that lost atoms can be replaced without stopping the machine.",
      ],
    },
    {
      heading: "The research behind the company",
      body: [
        "QuEra's own blog post, 'The core architecture is validated, now we go', lists the milestones it considers foundational. A paper from QuEra, Harvard and MIT showed logical qubits and error correction working on neutral-atom machines, and the post cites 48 logical qubits as the headline result from two years earlier. A follow-up produced high-quality magic states on logical qubits, which the post says are necessary for universal computation. A scaling paper estimates that neutral-atom-specific methods could cut algorithm execution time by about 50 times, and the post cites one algorithm dropping from roughly a year to about five days.",
        "A recent Harvard paper, according to the post, reports continuous operation of 3,000 qubits, with atoms reloaded during operation, running for hours, and a companion paper reportedly demonstrated a full fault-tolerant architecture with reloading, continuous error-correction rounds and atom cleaning. The post states that today's best single-qubit operations have error rates around one in a thousand. I did not find on that page a statement about magic-state distillation or below-threshold operation, so avoid attributing those terms to QuEra without reading the papers.",
      ],
    },
    {
      heading: "Systems and customers",
      body: [
        "The post's navigation lists Aquila, an analog system available on Amazon Braket since 2022; Gemini, a digital gate-based system installed on premises; and Libra, listed as fault-tolerant on Amazon Braket in 2028. It describes current systems as drawing about 10 kilowatts, and next-generation systems perhaps reaching 20 kilowatts. It also mentions a deployment at AIST in Japan, without details, and says DARPA selected QuEra for Stage B of its Quantum Benchmarking Initiative.",
        "The listed customer and research programmes include Deloitte on defect classification, Moody's on weather-forecasting exploration, Amgen and Merck on drug-discovery prediction, and Intesa Sanpaolo on credit-card default risk modelling. As with other companies, these are exploration programmes and should be read as such; the useful question is which of them has produced a result compared against a tuned classical method.",
      ],
    },
    {
      heading: "Reading the claims carefully",
      body: [
        "Neutral-atom results have been among the most striking in the field since 2023, so they are also worth examining with care. Three habits help. First, check what a logical-qubit count means: which code, how many rounds of error correction, and what task. Second, check whether a headline fidelity is a best case or a median across the array. Third, check what is being scaled: raw atom count, number of cycles, or the number of operations performed fault-tolerantly. A system with ten thousand atoms and a system running many fault-tolerant cycles are different achievements.",
        "QuEra's post says detailed roadmap figures would be published in early 2026, and the page itself carries no specific qubit counts, so any numerical roadmap you read elsewhere should be traced to QuEra's roadmap publication itself.",
      ],
    },
    {
      heading: "What to watch",
      body: [],
      bullets: [
        "Does the Libra fault-tolerant target for 2028 on Amazon Braket keep its date?",
        "Do continuous-operation experiments grow from hours of 3,000-qubit operation to long fault-tolerant computations?",
        "Does QuEra publish its numerical roadmap, and do later versions change the numbers?",
        "Do customers report results that beat tuned classical methods?",
        "How does Google's collaboration and its separate neutral atom programme affect QuEra's position?",
      ],
    },
  ],
  refs: [
    { title: "The core architecture is validated: now we go", url: "https://www.quera.com/blog-posts/the-core-architecture-is-validated-now-we-go", publisher: "QuEra", note: "Source for the research milestones, systems, power draw, customers and the DARPA stage." },
    { title: "Building superconducting and neutral atom quantum computers", url: "https://blog.google/innovation-and-ai/technology/research/neutral-atom-quantum-computers/", publisher: "Google", note: "Source for the comparison of neutral atom and superconducting scale and cycle times." },
    { title: "Harvard demonstrates 3,000-qubit quantum system capable of continuous operation", url: "https://www.hpcwire.com/off-the-wire/harvard-demonstrates-3000-qubit-quantum-system-capable-of-continuous-operation/", publisher: "HPCwire", note: "Listed in search results; I did not open it." },
  ],
};
