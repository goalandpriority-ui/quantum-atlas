import type { DeepProfile } from "../deepTypes";

export const xanadu: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Light as a qubit: the photonic approach",
      body: [
        "Xanadu builds quantum computers from light. Photons do not need cooling to near absolute zero to exist, they travel through optical fibre with little loss over short distances, and photonic chips can be made with semiconductor-style manufacturing. The difficulty is that photons do not interact with each other naturally, so building the entangling operations a quantum computer needs, and detecting single photons reliably, is hard, and any lost photon is lost information.",
        "Xanadu's chosen encoding is the GKP (Gottesman-Kitaev-Preskill) state, a special state of light designed so that small errors can be detected and corrected. According to the company's April 2026 results release, Xanadu demonstrated 12 logical GKP qubits with real-time error-correction decoding, published in Nature, and reduced optical loss by 60 percent during 2025, a 20-fold improvement over three years. Optical loss is the central engineering number for photonic computing, so progress on it matters more than a headline qubit count.",
      ],
    },
    {
      heading: "Aurora and the modular idea",
      body: [
        "The release describes Aurora as the world's first modular, scalable and networked photonic quantum computer, and the Nature paper it references describes a 12-qubit system. The release itself gives no chip count, module count or fibre length, so check the paper for the architecture details. The modular concept is the important point: instead of one giant chip, many modules are linked by optical fibre, which suits photons, since light is the natural carrier between modules.",
        "Xanadu is also known for PennyLane, its open-source framework for differentiable quantum programming. The release reports about 160,000 average monthly downloads, up 161 percent year over year. A widely used software framework gives Xanadu influence over how developers learn quantum computing, independent of its hardware results. See the PennyLane guide in this site's Frameworks section.",
      ],
    },
    {
      heading: "Going public and the financial picture",
      body: [
        "The same release states that Xanadu completed its business combination with Crane Harbor Acquisition Corp. and began trading on March 27, 2026, under the ticker XNDU on both Nasdaq and the Toronto Stock Exchange, with $302 million in gross proceeds. For fiscal 2025 it reports revenue of $4.617 million (up 188 percent from $1.589 million), a net loss of $70.667 million, R&D expense of $55.237 million, and cash of $16.164 million at December 31, 2025, before the transaction proceeds arrived. Long-term debt was $29.998 million and the accumulated deficit $206.303 million.",
        "Funding support includes advancement to Stage B of DARPA's Quantum Benchmarking Initiative, unlocking up to $15 million, Canada's Quantum Champions Program with up to CAD 23 million, and negotiations for up to CAD 390 million from Canada and Ontario that the release says remain subject to due diligence and final agreements. The risk statements mention revenue concentrated in government or state-funded contracts, material weaknesses in internal control over financial reporting, and the possibility of not realising the anticipated benefits of the business combination.",
      ],
    },
    {
      heading: "Roadmap and what to watch",
      body: [
        "The roadmap in the release targets fault-tolerant operations by 2028 and up to 500 logical qubits in 2029 to 2030. Compared with what has been demonstrated today (12 logical qubits), that is a steep climb, and the most useful way to track it is through loss and error numbers rather than announcements.",
      ],
      bullets: [
        "Does optical loss keep falling at the 2025 pace, and do published logical error rates follow?",
        "Does Xanadu publish architecture details and performance for networked Aurora modules beyond the 12-qubit system?",
        "Does the 2028 fault-tolerance target hold, and how is it defined?",
        "Does revenue diversify beyond government-funded contracts?",
        "Are the Canadian and Ontario funding negotiations concluded on the stated terms?",
      ],
    },
  ],
  refs: [
    { title: "Xanadu Q4 and full year 2025 results (Form 6-K exhibit 99.1, April 9, 2026)", url: "https://www.sec.gov/Archives/edgar/data/2097163/000121390026042075/ea028571201ex99-1.htm", publisher: "U.S. Securities and Exchange Commission", note: "Source for the listing, financials, GKP result, optical loss, PennyLane downloads, roadmap and funding." },
    { title: "Xanadu introduces Aurora: world's first scalable, networked and modular quantum computer", url: "https://prnewswire.com/news-releases/xanadu-introduces-aurora-worlds-first-scalable-networked-and-modular-quantum-computer-302355496.html", publisher: "PR Newswire", note: "Listed in search results; I did not open it." },
  ],
};
