import type { DeepProfile } from "../deepTypes";

export const pasqalFresnel: DeepProfile = {
  checkedOn: "December 2, 2026",
  sections: [
    {
      heading: "What the cloud documentation says",
      body: [
        "Scaleway's documentation for Pasqal's QPUs lists the Fresnel machine (QPU-FRESNEL-100PQ, located in Massy, France) with 100 atoms in a 2D layout. It states the device can trap and control over 100 atoms while the specification table lists 100. The machine operates in analog mode, primarily as a quantum simulator for Hamiltonian evolution and not as a gate-based computer. The shot rate is 0.25 Hz and the price is 3.3 euros per shot, about 0.83 euros per second.",
        "The page is inconsistent about the hardware generation: the table says 'Orion Beta' while the text refers to the 'Orion Gamma' generation, and it does not say which is right. The site's hardware table calls Fresnel 'Orion generation' with rubidium-87 atoms in optical tweezers, and I did not open a Pasqal document to settle the generation naming.",
      ],
    },
    {
      heading: "What analog mode means in practice",
      body: [
        "In analog mode, you program the positions of the atoms and the laser pulses, and the atoms evolve under a Rydberg Hamiltonian. There is no gate set, so there is no conventional two-qubit gate error figure to compare with superconducting or ion machines. The natural uses are simulating spin models and solving optimisation problems that map onto the atom array, such as maximum independent set on graphs.",
        "At 0.25 Hz, a shot takes about four seconds, so collecting thousands of shots takes hours. That is a practical limit worth knowing when planning experiments, and one reason cloud pricing is quoted per shot.",
      ],
      bullets: [
        "Atoms: 100 in a 2D layout (Scaleway documentation).",
        "Mode: analog Hamiltonian evolution.",
        "Rate and price: 0.25 Hz, 3.3 euros per shot.",
        "Open question: Orion Beta versus Orion Gamma naming.",
      ],
    },
  ],
  refs: [
    { title: "Pasqal QPUs", url: "https://www.scaleway.com/en/docs/quantum-computing/additional-content/pasqal-qpus/", publisher: "Scaleway documentation", note: "Opened. Source for the 100 atoms, analog mode, shot rate, price and the generation inconsistency." },
  ],
};
