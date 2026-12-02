import type { DeepProfile } from "../deepTypes";

export const oilGasMining: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "ExxonMobil and IBM: shipping, not drilling",
      body: [
        "The published oil-and-gas case in this research is maritime routing. IBM's case study describes ExxonMobil's need to route more than 500 LNG ships so fuel arrives just in time, a problem it says classical computing cannot solve exactly, with about 2^1,000,000 combinations of decisions in a global network. IBM Research and ExxonMobil modelled the problem on quantum devices and compared strategies. The case study reports no quantum performance results and says the work is foundational, depending on IBM hardware scaling.",
        "No sourced evidence was opened for seismic imaging, reservoir simulation or mining operations, so this page does not describe them as proven quantum applications.",
      ],
    },
  ],
  refs: [
    {"title": "ExxonMobil and IBM: global LNG routing case study", "url": "https://www.ibm.com/case-studies/exxonmobil", "publisher": "IBM", "note": "Opened. Source for the fleet size and the absence of results."},
    {"title": "Exploring quantum computing use cases for logistics", "url": "https://www.ibm.com/thought-leadership/institute-business-value/report/quantum-logistics", "publisher": "IBM Institute for Business Value (2022)", "note": "Opened summary only."},
  ],
};
