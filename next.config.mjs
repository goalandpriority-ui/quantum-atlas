/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Dec 2026: the short one-gate and one-example pages were merged into
      // single full pages (each item keeps an #anchor there).
      { source: "/circuit-builder/gates/:slug", destination: "/circuit-builder/gates", permanent: true },
      { source: "/circuit-builder/examples/:slug", destination: "/circuit-builder/examples", permanent: true },
      { source: "/hype-cycle/:slug", destination: "/hype-cycle", permanent: true },
      { source: "/industry-readiness/:slug", destination: "/industry-readiness", permanent: true },
      { source: "/pop-culture/:slug", destination: "/pop-culture", permanent: true },
      { source: "/frameworks/compare/:pair", destination: "/frameworks/compare", permanent: true },
      // Lab guides merged into their lab pages (each guide keeps an #anchor).
      { source: "/quantum-noise-lab/:slug", destination: "/quantum-noise-lab", permanent: true },
      { source: "/quantum-teleportation-lab/:slug", destination: "/quantum-teleportation-lab", permanent: true },
      { source: "/vqe-qaoa-playground/:slug", destination: "/vqe-qaoa-playground", permanent: true },
      { source: "/decoherence-t1-t2-lab/:slug", destination: "/decoherence-t1-t2-lab", permanent: true },
      { source: "/shors-algorithm-lab/:slug", destination: "/shors-algorithm-lab", permanent: true },
      { source: "/bell-inequality-lab/:slug", destination: "/bell-inequality-lab", permanent: true },
      { source: "/e91-qkd-lab/:slug", destination: "/e91-qkd-lab", permanent: true },
      { source: "/amplitude-estimation-lab/:slug", destination: "/amplitude-estimation-lab", permanent: true },
      { source: "/boson-sampling-lab/:slug", destination: "/boson-sampling-lab", permanent: true },
      { source: "/density-matrix-lab/:slug", destination: "/density-matrix-lab", permanent: true },
      { source: "/hhl-linear-systems-lab/:slug", destination: "/hhl-linear-systems-lab", permanent: true },
      { source: "/shor-resource-lab/:slug", destination: "/shor-resource-lab", permanent: true },
      { source: "/qft-phase-estimation-lab/:slug", destination: "/qft-phase-estimation-lab", permanent: true },
      { source: "/compiler-lab/:slug", destination: "/compiler-lab", permanent: true },
      { source: "/entanglement-measures-lab/:slug", destination: "/entanglement-measures-lab", permanent: true },
      { source: "/grover-attack-lab/:slug", destination: "/grover-attack-lab", permanent: true },
      { source: "/hamiltonian-simulation-lab/:slug", destination: "/hamiltonian-simulation-lab", permanent: true },
      { source: "/ising-qubo-lab/:slug", destination: "/ising-qubo-lab", permanent: true },
      { source: "/lattice-problems-lab/:slug", destination: "/lattice-problems-lab", permanent: true },
      { source: "/max-cut-lab/:slug", destination: "/max-cut-lab", permanent: true },
      { source: "/post-quantum-crypto-lab/:slug", destination: "/post-quantum-crypto-lab", permanent: true },
      { source: "/pulse-calibration-lab/:slug", destination: "/pulse-calibration-lab", permanent: true },
      { source: "/quantum-annealing-lab/:slug", destination: "/quantum-annealing-lab", permanent: true },
      { source: "/quantum-channels-lab/:slug", destination: "/quantum-channels-lab", permanent: true },
      { source: "/quantum-chemistry-lab/:slug", destination: "/quantum-chemistry-lab", permanent: true },
      { source: "/quantum-game-theory-lab/:slug", destination: "/quantum-game-theory-lab", permanent: true },
      { source: "/quantum-kernel-lab/:slug", destination: "/quantum-kernel-lab", permanent: true },
      { source: "/quantum-metrology-lab/:slug", destination: "/quantum-metrology-lab", permanent: true },
      { source: "/quantum-random-number-lab/:slug", destination: "/quantum-random-number-lab", permanent: true },
      { source: "/quantum-volume-lab/:slug", destination: "/quantum-volume-lab", permanent: true },
      { source: "/quantum-walk-lab/:slug", destination: "/quantum-walk-lab", permanent: true },
      { source: "/random-circuit-sampling-lab/:slug", destination: "/random-circuit-sampling-lab", permanent: true },
      { source: "/randomized-benchmarking-lab/:slug", destination: "/randomized-benchmarking-lab", permanent: true },
      { source: "/portfolio-optimization-lab/:slug", destination: "/portfolio-optimization-lab", permanent: true },
      { source: "/photonic-lab/:slug", destination: "/photonic-lab", permanent: true },
      { source: "/oracle-algorithms-lab/:slug", destination: "/oracle-algorithms-lab", permanent: true },
      { source: "/neutral-atom-lab/:slug", destination: "/neutral-atom-lab", permanent: true },
      { source: "/migration-timeline-lab/:slug", destination: "/migration-timeline-lab", permanent: true },
      { source: "/quantum-error-correction-lab/:slug", destination: "/quantum-error-correction-lab", permanent: true },
      { source: "/bb84-quantum-key-lab/:slug", destination: "/bb84-quantum-key-lab", permanent: true },
    ];
  },
};

export default nextConfig;
