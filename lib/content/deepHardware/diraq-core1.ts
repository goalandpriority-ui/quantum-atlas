import type { DeepProfile } from "../deepTypes";

export const diraqCore1: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "A two-qubit device made in a 300 mm foundry",
      body: [
        "The paper 'A 300 mm foundry silicon spin qubit unit cell exceeding 99% fidelity in all operations' (arXiv 2410.15590) reports a silicon two-qubit device designed by Diraq and fabricated at imec in Leuven on a 300 mm spin-qubit process flow. State-preparation-and-measurement fidelity is 99.95%, with initialisation at 99.996% and measurement at 99.959%. Single-qubit gates average 99.45% to 99.74% by gate set tomography, and the two-qubit CZ gate averages 99.37% with a 212-nanosecond gate time.",
        "Coherence for the two qubits is T1 of 2.4 and 6.3 seconds, T2* of about 30 microseconds, and Hahn T2 of 445 and 803 microseconds. The device ran in a dilution refrigerator at 10 millikelvin with a 0.666 tesla field, in silicon with about 400 ppm residual silicon-29.",
      ],
    },
    {
      heading: "Honest limits stated by the authors",
      body: [
        "Only SPAM exceeds 99.9%; the gates are above 99% but below 99.9%, which the authors call a good target for all operations. They say the current results are not yet sufficient for scalable quantum computing with reasonable overhead. Dominant errors are attributed, likely, to residual silicon-29 nuclear spins and not charge noise, calibration is still a manual and intensive process, no statistics across multiple devices are available, and operation at elevated temperatures is not shown. The qubits were driven by an on-chip aluminium stripline and not a global field, so scaling is untested.",
        "The site's hardware table describes an 8-qubit device and the Nature 2025 version of the work ('Industry-compatible silicon spin-qubit unit cells exceeding 99% fidelity'); this page opened only the two-qubit arXiv version and did not open the Nature paper, so the eight-qubit figure is unverified here.",
      ],
      bullets: [
        "Device: two qubits, imec 300 mm line, design by Diraq.",
        "Two-qubit CZ fidelity: 99.37% (212 ns).",
        "SPAM: 99.95%.",
        "Open issues: nuclear-spin noise, manual calibration, multi-device statistics, higher-temperature operation.",
      ],
    },
  ],
  refs: [
    { title: "A 300 mm foundry silicon spin qubit unit cell exceeding 99% fidelity in all operations", url: "https://arxiv.org/html/2410.15590v2", publisher: "arXiv (Diraq and imec authors)", note: "Opened. Source for every figure above." },
  ],
};
