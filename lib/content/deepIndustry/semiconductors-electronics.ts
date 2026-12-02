import type { DeepProfile } from "../deepTypes";

export const semiconductorsElectronics: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "Intel's Tunnel Falls",
      body: [
        "Physics World reported on June 22, 2023 that Intel released Tunnel Falls, a 12-qubit silicon spin-qubit chip made on 300 mm wafers at its D1 facility in Oregon using extreme ultraviolet lithography. Intel's figures, as reported, are about 95% device yield across a wafer and more than 24,000 quantum-dot devices per wafer. Early recipients were the University of Maryland, Sandia National Laboratories, the University of Rochester and the University of Wisconsin-Madison.",
        "The article notes Intel's caveat that challenges remain before fault tolerance and observes that Intel trailed rivals such as IBM and Google in qubit count. Yield of a physical device is not the same as qubit quality, so the 95% figure should not be read as gate fidelity.",
      ],
    },
    {
      heading: "Silicon spin qubits in DARPA's programme",
      body: [
        "Several silicon-based approaches are in DARPA's Quantum Benchmarking Initiative: Diraq (silicon CMOS spin qubits), Quantum Motion (MOS-based silicon spin qubits), Photonic Inc. (optically linked silicon spin qubits) and Silicon Quantum Computing (precision atom qubits in silicon) entered Stage B, and Diraq moved to Stage C on October 7, 2026. NVIDIA's NVQLink, announced October 28, 2025, is an open interconnect between GPUs and quantum processors.",
      ],
    },
  ],
  refs: [
    {"title": "Intel releases 12-qubit silicon quantum chip to the quantum community", "url": "https://physicsworld.com/a/intel-releases-12-qubit-silicon-quantum-chip-to-the-quantum-community/", "publisher": "Physics World (June 22, 2023)", "note": "Opened. Source for Tunnel Falls details."},
    {"title": "DARPA Quantum Benchmarking Initiative, Stage B selection", "url": "https://www.darpa.mil/research/programs/quantum-benchmarking-initiative/stage-b-selection", "publisher": "DARPA", "note": "Opened."},
    {"title": "Four more teams enter the Quantum Benchmarking Initiative final stage", "url": "https://www.darpa.mil/news/2026/four-more-teams-enter-quantum-benchmarking-initiative-final-stage", "publisher": "DARPA (October 7, 2026)", "note": "Opened."},
    {"title": "NVIDIA introduces NVQLink", "url": "https://nvidianews.nvidia.com/news/nvidia-nvqlink-quantum-gpu-computing", "publisher": "NVIDIA Newsroom (October 28, 2025)", "note": "Opened."},
  ],
};
