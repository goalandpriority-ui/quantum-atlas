import type { DeepProfile } from "../deepTypes";

export const originQuantum: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "What can and cannot be verified",
      body: [
        "Origin Quantum is one of China's best-known quantum computing companies, based in Hefei, in Anhui province, and established in 2017 according to The Quantum Insider's report on its Wukong computer. It is also one of the harder companies in this database to research from English-language sources: in preparing this page I found few primary documents with detailed technical figures, and several searches returned material that did not concern Origin Quantum at all. This page therefore sticks to the small number of statements I could trace to a source, and says plainly where the record is thin.",
        "That is itself useful information for a reader. When detailed, independently checkable specifications are missing, the right response is to hold claims more loosely, not to assume they are wrong.",
      ],
    },
    {
      heading: "Wukong, the third-generation machine",
      body: [
        "The Quantum Insider, citing media reports that quote the Global Times, describes Origin Wukong as a third-generation superconducting quantum computer launched on January 6, 2024, using a 72-qubit chip. The article states that the chip has 198 qubits in total, made up of 72 working qubits and 126 coupler qubits, where the couplers mediate interactions between the working qubits. A joint statement quoted in the article called it the most advanced programmable and deliverable superconducting quantum computer in China. The article also says the Anhui Quantum Computing Engineering Research Center was founded jointly by the Key Laboratory of Quantum Information of the Chinese Academy of Sciences and Origin Quantum.",
        "The 72-plus-126 breakdown is worth understanding. Some superconducting designs use tunable coupler qubits between data qubits so that interactions can be switched on and off, which reduces unwanted crosstalk. Counting couplers inflates the total, so compare 'working qubits' with working qubits when you compare machines. The article gives no gate fidelities, so the quality of the machine cannot be judged from it.",
      ],
    },
    {
      heading: "Listing and commercial status",
      body: [
        "A Global Times article carried on the Shanghai Stock Exchange's English site, which is mainly about a different company, TuringQ, states that Origin Quantum began STAR Market listing tutoring in September 2025. Listing tutoring is a preparatory stage in China's process for public offerings; it is not a listing. I could not find a confirmed listing date, revenue figures, or funding details in the sources I opened, so check the company's filings and recent announcements if those facts matter to you.",
      ],
      bullets: [
        "Does Origin Quantum publish gate fidelities, coherence times and benchmark circuits for Wukong and later machines?",
        "Do independent groups outside the company report results from access to its systems?",
        "Does the company complete its STAR Market process, and what financial disclosures follow?",
        "How do its systems compare with those from other Chinese groups at similar qubit counts?",
      ],
    },
  ],
  refs: [
    { title: "Reports: Origin Quantum Computing unveils 72-qubit quantum computer", url: "https://thequantuminsider.com/?p=2360080", publisher: "The Quantum Insider", note: "Source for Wukong, the 198-qubit chip breakdown and the founding year." },
    { title: "TuringQ enters IPO tutoring (Global Times via Shanghai Stock Exchange)", url: "https://english.sse.com.cn/news/newsrelease/voice/c/c_20260811_10828579.shtml", publisher: "Shanghai Stock Exchange (English)", note: "Source only for the statement that Origin Quantum began STAR Market listing tutoring in September 2025." },
  ],
};
