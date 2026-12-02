import type { DeepProfile } from "../deepTypes";

export const manufacturing: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Ford Otosan's production-scheduling application",
      body: [
        "A D-Wave and Ford Otosan press release (the URL indicates March 31, 2025) says Ford Otosan put a hybrid quantum application into production to sequence vehicles for the Ford Transit line. It reports that scheduling time for 1,000 vehicles per run dropped from 30 minutes to under five minutes. The application uses D-Wave's annealing technology through hybrid solvers on its Leap cloud service. The release does not say which D-Wave system ran it.",
        "Ford Otosan says it plans to extend the approach to more body shops, paint shops, assembly lines and buffer zones, with no dates. Benefits such as less workload imbalance and fewer supply delays are described as expectations, not measurements. Because the release was written with the vendor, treat the time figure as a vendor-reported result, and note that the release does not say what classical solver was the baseline.",
      ],
    },
    {
      heading: "Design and materials work from the Airbus and BMW challenge",
      body: [
        "In the Airbus and BMW Group Quantum Computing Challenge, TU Delft won the open category with a quantum composite-design approach to optimising the layering of carbon-fibre materials, and the University of Southern California won the simulation category for work on material properties. These are research proposals judged from more than 100 submissions, not factory deployments.",
      ],
    },
  ],
  refs: [
    {"title": "In Production: Ford Otosan deploys vehicle manufacturing application built with D-Wave technology", "url": "https://businesswire.com/news/home/20250331687778/en/In-Production-Ford-Otosan-Deploys-Vehicle-Manufacturing-Application-Built-with-D-Wave-Technology", "publisher": "Business Wire press release (D-Wave and Ford Otosan)", "note": "Opened. Source for the scheduling time and plans; vendor-written."},
    {"title": "Quantum leaps: winners of Airbus and BMW Group's Quantum Computing Challenge", "url": "https://www.airbus.com/en/newsroom/press-releases/2024-12-quantum-leaps-winners-of-airbus-and-bmw-groups-quantum-computing", "publisher": "Airbus (December 2024)", "note": "Opened. Source for the challenge winners."},
  ],
};
