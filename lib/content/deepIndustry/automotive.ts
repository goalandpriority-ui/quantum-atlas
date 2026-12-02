import type { DeepProfile } from "../deepTypes";

export const automotive: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Volkswagen's Lisbon bus pilot",
      body: [
        "Volkswagen's October 31, 2019 release says a D-Wave quantum computer computed the fastest route for each of nine participating buses almost in real time during Web Summit in Lisbon, November 4 to 8, with public-transport provider CARRIS. Twenty-six stops were linked into four bus links. The release gives no measured results; improvements in travel time are stated as expectations, and the prediction component was still in development.",
        "The paper by Yarkoni and colleagues describes two phases: data-driven design of temporary routes from earlier conference movement patterns, then a custom Android app on Carris buses using live traffic data and a quantum optimisation service on a D-Wave processor. The authors call it, to their knowledge, the first commercial application that depends on a quantum processor for a critical live task. The abstract reports no quantitative comparison against conventional routing.",
      ],
    },
    {
      heading: "Production scheduling and design research",
      body: [
        "Ford Otosan reports that scheduling 1,000 vehicles per run fell from 30 minutes to under five minutes with a D-Wave hybrid solver, per a vendor press release (see the Manufacturing page for caveats). Airbus and BMW Group's challenge, with more than 100 submissions, also produced winners in simulation, solvers, logistics, machine learning and an open category.",
      ],
    },
  ],
  refs: [
    {"title": "Volkswagen optimizes traffic flow with quantum computers", "url": "https://www.volkswagen-group.com/en/press-releases/volkswagen-optimizes-traffic-flow-with-quantum-computers-16995", "publisher": "Volkswagen Group (October 31, 2019)", "note": "Opened. Source for the Lisbon pilot."},
    {"title": "Quantum Shuttle: Traffic Navigation with Quantum Computing", "url": "https://arxiv.org/abs/2006.14162", "publisher": "arXiv:2006.14162, Yarkoni et al.", "note": "Opened abstract only."},
    {"title": "In Production: Ford Otosan deploys vehicle manufacturing application built with D-Wave technology", "url": "https://businesswire.com/news/home/20250331687778/en/In-Production-Ford-Otosan-Deploys-Vehicle-Manufacturing-Application-Built-with-D-Wave-Technology", "publisher": "Business Wire press release (D-Wave and Ford Otosan)", "note": "Opened. Vendor-written."},
    {"title": "Quantum leaps: winners of Airbus and BMW Group's Quantum Computing Challenge", "url": "https://www.airbus.com/en/newsroom/press-releases/2024-12-quantum-leaps-winners-of-airbus-and-bmw-groups-quantum-computing", "publisher": "Airbus (December 2024)", "note": "Opened."},
  ],
};
