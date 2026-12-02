import type { DeepProfile } from "../deepTypes";

export const rigettiNovera: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A small chip you can buy",
      body: [
        "Rigetti's product page describes the Novera QPU as 9 tunable qubits in a 3 by 3 square lattice with 12 tunable couplers, based on Rigetti's Ankaa-class architecture of tunable transmons and tunable couplers. It is sold as Rigetti's first QPU that customers can buy for hands-on research and development, with round-the-clock system access, and shipping takes 4 to 6 weeks after order confirmation. The page does not state a price.",
        "The page lists a median fidelity of 99.9% and a figure of 99.6%, but the text I extracted does not clearly map them to single-qubit and two-qubit gates, so this page does not assign them; the site's table reads them as 99.9% single-qubit and 99.6% two-qubit, which should be checked on Rigetti's page. It also notes that performance may vary and is not guaranteed.",
      ],
    },
    {
      heading: "What buying a QPU involves",
      body: [
        "Novera is the chip, not the whole computer. The page says a dilution refrigerator is required, with a mixing-chamber plate of at least 290 mm in diameter and cooling power of at least 14 microwatts at 20 millikelvin, though the partner section gives 12 microwatts, so the requirement is inconsistent on the page. The buyer must also supply control electronics and software, so the real cost is far higher than the chip.",
        "Rigetti has also announced purchase orders for Novera-class systems, but this page did not open those releases, so it makes no claim about customers or revenue. The page I opened also describes only the 9-qubit chip; a much larger Rigetti system exists on the company's roadmap, covered on the company page.",
      ],
      bullets: [
        "Qubits: 9 in a 3 by 3 lattice with 12 tunable couplers.",
        "Sold for on-premises R&D; 4 to 6 weeks shipping.",
        "Needs: a dilution refrigerator (14 or 12 microwatts at 20 mK, inconsistent on the page).",
        "Price: not stated.",
      ],
    },
  ],
  refs: [
    { title: "Meet the Novera QPU", url: "https://rigetti.com/novera", publisher: "Rigetti Computing", note: "Opened. Source for the qubit count, architecture, cooling requirement and sales model; the fidelity mapping was unclear in the extracted text." },
  ],
};
