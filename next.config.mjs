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
    ];
  },
};

export default nextConfig;
