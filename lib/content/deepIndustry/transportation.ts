import type { DeepProfile } from "../deepTypes";

export const transportation: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A live city pilot and what it did not publish",
      body: [
        "During Web Summit 2019, Volkswagen and Lisbon's public transport operator CARRIS ran nine buses over 26 stops grouped into four links, with a D-Wave quantum computer computing routes for each bus almost in real time. The Volkswagen release says buses carried thousands of passengers but gives no measured travel-time or congestion results, and says the prediction component was still under development.",
        "The Yarkoni et al. paper reports the project in two phases, route design from past movement data and a live phase with a quantum optimisation service. Its abstract gives no baseline comparison. The authors' claim of a first commercial application depending on a quantum processor for a critical live task is their own and is not independently verified here.",
      ],
    },
    {
      heading: "Fleet and maritime routing",
      body: [
        "ExxonMobil and IBM's LNG routing work models a fleet of over 500 ships and reports no benchmark results. IBM's Institute for Business Value names maritime routing and last-mile delivery as use cases in a summary page. Together, the published material shows well-defined problems and early pilots, not demonstrated speedups.",
      ],
    },
  ],
  refs: [
    {"title": "Volkswagen optimizes traffic flow with quantum computers", "url": "https://www.volkswagen-group.com/en/press-releases/volkswagen-optimizes-traffic-flow-with-quantum-computers-16995", "publisher": "Volkswagen Group (October 31, 2019)", "note": "Opened."},
    {"title": "Quantum Shuttle: Traffic Navigation with Quantum Computing", "url": "https://arxiv.org/abs/2006.14162", "publisher": "arXiv:2006.14162, Yarkoni et al.", "note": "Opened abstract only."},
    {"title": "ExxonMobil and IBM: global LNG routing case study", "url": "https://www.ibm.com/case-studies/exxonmobil", "publisher": "IBM", "note": "Opened."},
    {"title": "Exploring quantum computing use cases for logistics", "url": "https://www.ibm.com/thought-leadership/institute-business-value/report/quantum-logistics", "publisher": "IBM Institute for Business Value (2022)", "note": "Opened summary only."},
  ],
};
