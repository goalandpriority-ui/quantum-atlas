import type { DeepProfile } from "../deepTypes";

export const logistics: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Maritime routing: ExxonMobil and IBM",
      body: [
        "IBM's case study says ExxonMobil's problem is routing a fleet of LNG ships so that fuel reaches destination ports just in time. It reports more than 500 LNG ships in use in 2021, and describes the global network as having on the order of 2^1,000,000 combinations of decisions. IBM Research and ExxonMobil modelled the maritime inventory routing problem on quantum devices and compared strategies, with the goal of laying groundwork for combined classical and quantum solutions.",
        "The case study reports no quantum benchmark results. It says exact solutions are not currently possible classically, but it does not claim quantum computers have solved the problem, and it calls the work foundational. An IBM Institute for Business Value report from 2022 names maritime routing and last-mile delivery as logistics use cases. Only its summary page was opened here, so none of its detailed findings are cited.",
      ],
    },
    {
      heading: "Other logistics evidence worth knowing",
      body: [
        "In the Airbus and BMW Group Quantum Computing Challenge, the quantum-powered logistics category went to 4colors Research, a UK start-up that applied quantum computing to supply chain logistics with the aim of minimising CO2 emissions and other costs. The jury chose five winners from more than 100 submissions. The press release describes goals, not measured savings.",
        "Volkswagen's 2019 Lisbon pilot routed nine buses over 26 stops using a D-Wave system. The press release states expected benefits and reports no measured results. For a deeper look see the Transportation page.",
      ],
    },
  ],
  refs: [
    {"title": "ExxonMobil and IBM: global LNG routing case study", "url": "https://www.ibm.com/case-studies/exxonmobil", "publisher": "IBM", "note": "Opened. Source for the fleet size, problem framing and the absence of benchmark results."},
    {"title": "Exploring quantum computing use cases for logistics", "url": "https://www.ibm.com/thought-leadership/institute-business-value/report/quantum-logistics", "publisher": "IBM Institute for Business Value (2022)", "note": "Opened summary page only. Source for the named use cases."},
    {"title": "Quantum leaps: winners of Airbus and BMW Group's Quantum Computing Challenge", "url": "https://www.airbus.com/en/newsroom/press-releases/2024-12-quantum-leaps-winners-of-airbus-and-bmw-groups-quantum-computing", "publisher": "Airbus (December 2024)", "note": "Opened. Source for the logistics category winner."},
    {"title": "Volkswagen optimizes traffic flow with quantum computers", "url": "https://www.volkswagen-group.com/en/press-releases/volkswagen-optimizes-traffic-flow-with-quantum-computers-16995", "publisher": "Volkswagen Group (October 31, 2019)", "note": "Opened. Source for the Lisbon pilot scale."},
  ],
};
