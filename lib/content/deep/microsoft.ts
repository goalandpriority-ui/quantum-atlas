import type { DeepProfile } from "../deepTypes";

export const microsoft: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "The topological idea, in plain terms",
      body: [
        "Every quantum computer has to fight noise. Most companies do this with error-correcting codes layered on top of fragile qubits. Microsoft has pursued a different route for many years: to build qubits that are protected by the physics of the material itself. In a topological qubit, information would be stored in a global property of the system, such as the parity (even or odd) of electrons in a nanowire, which local disturbances should not easily change. If it works, the payoff is large: far fewer physical qubits per reliable logical qubit.",
        "The difficulty is that the exotic particles needed, called Majorana zero modes, are hard to create and hard to prove. This is why Microsoft's quantum programme has been among the most scientifically controversial in the field, and why it is useful to separate what has been claimed, what has been shown, and what remains open.",
      ],
    },
    {
      heading: "What Microsoft announced with Majorana 1",
      body: [
        "In February 2025 Microsoft's Azure blog announced Majorana 1, describing it as the first quantum processor with a 'Topological Core' and based on a new class of materials the company calls a topoconductor. The devices combine indium arsenide, a semiconductor, with aluminium, a superconductor; when cooled and tuned with magnetic fields they form nanowires with Majorana zero modes at their ends. Microsoft says it has already placed eight topological qubits on a chip designed to house one million.",
        "The blog describes the building block as a tetron: two parallel topological wires, each with a Majorana zero mode at its ends, joined by a perpendicular trivial superconducting wire. The qubit state is read by coupling the wire ends to a quantum dot with digital switches and measuring reflected microwaves, and error handling is described as using simple digital pulses that connect and disconnect the dots from the wires. The blog reports that initial single-shot readout had a 1 percent error probability. It also says DARPA selected Microsoft as one of two companies to advance to the final phase of its Underexplored Systems for Utility-Scale Quantum Computing programme, which is part of DARPA's Quantum Benchmarking Initiative.",
        "The blog is also unusually specific about what remains. Microsoft lists the next steps as demonstrating entanglement and measurement-based braiding on a two-qubit subset of a 4 by 2 tetron array, using the full eight-qubit array to perform error detection on two logical qubits, and moving toward error correction with a larger array its roadmap describes as 27 by 13 tetrons. It also says readout error must fall well below 1 percent, and that rare parity flips caused by external radiation, occurring about once per millisecond on average, must be reduced.",
      ],
    },
    {
      heading: "What physicists said in response",
      body: [
        "Science News reported on the debate after a conference session. It says the Nature paper published around the time of the announcement did not itself demonstrate a topological qubit, and that the announcement came by press release without public data backing it. The central measurement discussed was a parity measurement: a signal switching between two states, which was described as 'purportedly' parity flips, meaning changes in whether a wire holds an even or odd number of electrons. Scientists disagreed about whether such flips count as evidence for Majorana modes. Sankar Das Sarma, a theorist, said he was persuaded but that people of goodwill could disagree.",
        "Others were more critical. Henry Legg argued that the topological gap protocol underlying Microsoft's claim is flawed because it can give different results for the same data depending on the parameter ranges used. Sergey Frolov called the data noise and said the eight-qubit chip could not work. Kartiek Agarwal, who thinks the gap protocol is sound, said the presented device cannot be used as a qubit in its present state. Microsoft's team responded that some statements were incorrect, that they stand behind the results in their papers, and that they expect to improve the devices until sceptics are convinced.",
        "The way to hold both sides is this: Microsoft has put specific, testable steps on the table, and many outside experts say the evidence for a working topological qubit is not yet convincing. A claim about fundamental physics is settled by data that other groups can examine, which is why reproduction and independent measurements matter more here than any announcement.",
      ],
    },
    {
      heading: "Why Microsoft's quantum business is not only topological qubits",
      body: [
        "Microsoft's wider quantum offering includes the Azure Quantum cloud platform, the Q# language, resource-estimation tools for fault-tolerant algorithms, and partnerships with hardware companies. These are valuable independent of the topological programme. The Q# resource estimator, for example, lets researchers calculate how many qubits and how much time a given algorithm would need on a given error-corrected design, which is the kind of analysis that decides whether an application is realistic. See the Q# framework guide on this site for how it compares with the other languages.",
        "For a learner or a business evaluating Microsoft, the practical advice is to separate the two layers: use the software and cloud tools for what they do today, and treat the topological hardware as a research bet whose outcome will be clear only when independent groups confirm the physics.",
      ],
    },
    {
      heading: "What to watch",
      body: [],
      bullets: [
        "Do independent groups reproduce Microsoft's parity measurements and the claimed topological gap with devices from other labs?",
        "Does Microsoft publish the two-qubit entanglement and measurement-based braiding result on the 4 by 2 array, with the raw data?",
        "Does readout error fall well below the initial 1 percent, and do radiation-induced parity flips decrease from about once per millisecond?",
        "Does the DARPA programme's final phase produce public evaluation results?",
        "Does the company describe what it would do for hardware if the topological route took longer than planned?",
      ],
    },
  ],
  refs: [
    { title: "Microsoft unveils Majorana 1, the world's first quantum processor powered by topological qubits", url: "https://azure.microsoft.com/en-us/blog/quantum/2025/02/19/microsoft-unveils-majorana-1-the-worlds-first-quantum-processor-powered-by-topological-qubits/", publisher: "Microsoft Azure Quantum Blog", note: "Source for Microsoft's claims, the tetron design, the 1% readout error, DARPA selection and the list of remaining steps." },
    { title: "Physicists are mostly unconvinced by Microsoft's new topological quantum chip", url: "https://sciencenews.org//article/microsoft-topological-quantum-majorana", publisher: "Science News", note: "Source for the outside experts' views and Microsoft's response." },
    { title: "Physics: Microsoft's topological qubit claim (APS Physics)", url: "https://physics.aps.org/articles/pdf/10.1103/Physics.18.68", publisher: "American Physical Society", note: "Listed in search results; I did not open it." },
  ],
};
