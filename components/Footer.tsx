import Link from "next/link";
import BlochMark from "./BlochMark";

const columns = [
  {
    title: "Learn",
    links: [
      { href: "/certification", label: "Get Certified" },
      { href: "/learn", label: "Learning Center" },
      { href: "/learning-paths", label: "Learning Paths" },
      { href: "/roadmap", label: "Quantum Roadmap" },
      { href: "/learn/quiz-hub", label: "Article Quiz Hub" },
      { href: "/guide/quantum-computing-complete-guide", label: "Complete Guide" },
      { href: "/dictionary", label: "Dictionary" },
      { href: "/glossary", label: "Acronym Glossary" },
      { href: "/algorithms", label: "Algorithms" },
      { href: "/myths", label: "Myths Debunked" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Database",
    links: [
      { href: "/companies", label: "Companies" },
      { href: "/hardware", label: "Hardware" },
      { href: "/compare", label: "Compare Processors" },
      { href: "/frameworks", label: "Frameworks Compared" },
      { href: "/research", label: "Research Papers" },
      { href: "/patents", label: "Patent Filings" },
      { href: "/timeline", label: "Timeline" },
      { href: "/people", label: "Quantum Pioneers" },
    ],
  },
  {
    title: "Insights",
    links: [
      { href: "/industries", label: "By Industry" },
      { href: "/countries", label: "By Country" },
      { href: "/programmes", label: "National Programmes" },
      { href: "/institutions", label: "Universities and Labs" },
      { href: "/quantum-vs-classical", label: "Quantum vs Classical" },
      { href: "/quantum-vs-ai", label: "Quantum vs AI" },
      { href: "/quantum-vs-supercomputers", label: "Quantum vs Supercomputers" },
      { href: "/quantum-vs-blockchain", label: "Quantum vs Blockchain" },
      { href: "/future", label: "Future Predictions" },
      { href: "/hype-cycle", label: "Hype Cycle Tracker" },
      { href: "/investment-tracker", label: "Investment Tracker" },
      { href: "/industry-readiness", label: "Industry Readiness" },
      { href: "/vendor-comparison", label: "Vendor Comparison" },
    ],
  },
  {
    title: "Interactive Labs",
    links: [
      { href: "/circuit-builder", label: "Circuit Builder" },
      { href: "/quantum-circuit-converter", label: "Circuit Converter" },
      { href: "/bloch-sphere", label: "Bloch Sphere Lab" },
      { href: "/entanglement-visualizer", label: "Entanglement Visualizer" },
      { href: "/grovers-builder", label: "Build Grover's Algorithm" },
      { href: "/shors-algorithm-lab", label: "Shor’s Algorithm Lab" },
      { href: "/bb84-quantum-key-lab", label: "BB84 Quantum Key Lab" },
      { href: "/quantum-teleportation-lab", label: "Teleportation Lab" },
      { href: "/quantum-error-correction-lab", label: "Error Correction Lab" },
      { href: "/quantum-noise-lab", label: "Noise and Decoherence Lab" },
      { href: "/vqe-qaoa-playground", label: "VQE and QAOA Playground" },
      { href: "/oracle-algorithms-lab", label: "Oracle Algorithms Lab" },
      { href: "/qft-phase-estimation-lab", label: "QFT and Phase Estimation Lab" },
      { href: "/quantum-walk-lab", label: "Quantum Walk Lab" },
      { href: "/race", label: "Quantum vs Classical Race" },
    ],
  },
  {
    title: "Play",
    links: [
      { href: "/daily-challenge", label: "Daily Challenge" },
      { href: "/quantum-escape", label: "Quantum Escape" },
      { href: "/qubit-defender", label: "Qubit Defender" },
      { href: "/quiz", label: "Quantum Readiness Quiz" },
      { href: "/badges", label: "Badges & Achievements" },
      { href: "/pop-culture", label: "Quantum in Pop Culture" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/news", label: "News" },
      { href: "/jobs", label: "Jobs" },
      { href: "/salary", label: "Salary Insights" },
      { href: "/interview-questions", label: "Interview Questions" },
      { href: "/courses", label: "Courses" },
      { href: "/tools", label: "Calculators" },
      { href: "/search", label: "Search" },
    ],
  },
];

const legalLinks = [
  { href: "/about", label: "About" },
  { href: "/editorial-policy", label: "Editorial Policy" },
  { href: "/data-sources", label: "Data Sources" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-content mx-auto px-6 pt-12 pb-8">
        <div className="flex items-center gap-2.5 mb-3">
          <BlochMark size={26} animated={false} />
          <span className="font-serif text-lg font-semibold">
            Quantum<span className="text-quantum">Atlas</span>
          </span>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed max-w-xl">
          The open encyclopedia of quantum computing — news, research,
          companies, hardware, and interactive learning, all in one place.
        </p>
      </div>
      <div className="max-w-content mx-auto px-6 pb-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
        {columns.map((col) => (
          <div key={col.title}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-quantum mb-4">{col.title}</h3>
            <ul className="space-y-2.5">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm leading-snug text-ink-muted hover:text-quantum transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-content mx-auto px-6 py-6 border-t border-line text-xs text-ink-soft flex flex-col sm:flex-row justify-between gap-3">
        <span>© {new Date().getFullYear()} QuantumAtlas. Built for curious minds.</span>
        <nav className="flex flex-wrap gap-x-4 gap-y-1">
          {legalLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-quantum transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>
        <span className="font-mono">|0⟩ + |1⟩</span>
      </div>
    </footer>
  );
}
