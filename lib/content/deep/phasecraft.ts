import type { DeepProfile } from "../deepTypes";

export const phasecraft: DeepProfile = {
  checkedOn: "December 1, 2026",
  sections: [
    {
      heading: "Algorithms first, hardware second",
      body: [
        "Phasecraft is a quantum software company that does not build quantum computers. According to the University of Bristol's announcement of its funding, the company develops hardware-agnostic quantum algorithms for materials discovery, chemistry, energy networks and logistics optimisation, and pairs quantum computing with standard computing so that today's noisy devices can tackle problems that were previously out of reach. It works with hardware partners named in the announcement: Google Quantum AI, IBM, Quantinuum and QuEra.",
        "The business logic is that the main bottleneck in quantum computing is not only the number of qubits but how much useful work can be extracted from each one. Better algorithms reduce the qubits and gates needed, which can bring a useful calculation within reach of an earlier machine. That is the space Phasecraft works in, and it makes the company a useful indicator of how fast the 'resource requirements' of applications are falling.",
      ],
    },
    {
      heading: "Origins, team and funding",
      body: [
        "Phasecraft was founded in 2019 by Toby Cubitt, Ashley Montanaro and John Morton, who previously led research teams at UCL and the University of Bristol. Montanaro is co-founder and CEO and a Professor of Quantum Computation in Bristol's School of Mathematics. The announcement says leaders on the team previously worked at AWS, Johnson Matthey and Goldman Sachs, and that a Washington D.C. quantum R&D office, opened in 2024, is led by Professor Steve Flammia. Ian Hogarth of Plural is its Chairman.",
        "On 2 September 2025 the company announced a $34 million Series B, bringing total funding to over $50 million including grants. The round was co-led by Plural, with existing investor Playground Global and Novo Holdings' Quantum Fund, which the announcement describes as its first direct quantum software investment; AlbionVC, Latitude and Parkwalk Advisors also took part. Named end-user partners include Johnson Matthey, Oxford PV, the UK's National Energy System Operator and BT.",
      ],
    },
    {
      heading: "The efficiency claim, and how to read it",
      body: [
        "The announcement says Phasecraft's materials-simulation approach is 'millions of times more efficient', a figure attributed in part to an investor's quote and linked to the company's materials website. No other resource-reduction numbers are given. A factor of millions can be plausible when comparing a naive algorithm with an optimised one on the same problem, but the baseline determines everything: more efficient than what, for which material, at which accuracy? Ask for the specific comparison, including the number of qubits and gates before and after.",
        "Montanaro is quoted as saying the company is 'actively creating quantum advantage', which is a statement of intent and not a verified result. Advantage claims need a task, a best classical baseline and an independent check, as the Google Quantum Echoes and D-Wave discussions on this site illustrate.",
      ],
      bullets: [
        "Does Phasecraft publish specific before-and-after resource counts for its materials algorithms?",
        "Do its algorithm results run on hardware partners' devices, with the measured accuracy stated?",
        "Do its end-user partners report outcomes that affect real materials or energy-network decisions?",
      ],
    },
  ],
  refs: [
    { title: "Quantum computing a step closer to solving real-world challenges thanks to $34 million funding (University of Bristol, September 2025)", url: "https://bristol.ac.uk/news/2025/september/phasecraft.html", publisher: "University of Bristol", note: "Source for the funding, founders, partners, hardware collaborators and efficiency claim." },
    { title: "Phasecraft raises $34 million from Plural, Playground Global and Novo Holdings", url: "https://thequantuminsider.com/2025/09/02/phasecraft-raises-34-million-from-plural-playground-global-and-novo-holdings/", publisher: "The Quantum Insider", note: "Listed in search results; I did not open it." },
  ],
};
