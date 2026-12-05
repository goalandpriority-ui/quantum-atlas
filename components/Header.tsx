"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import BlochMark from "./BlochMark";
import { dictionaryTerms } from "@/lib/content/dictionary";
import { algorithms } from "@/lib/content/algorithms";
import { processors } from "@/lib/content/hardware";
import { companies } from "@/lib/content/companies";
import { industries } from "@/lib/content/industries";
import { researchPapers } from "@/lib/content/research";

type DropdownItem = { href: string; label: string; desc?: string };
type NavItem = { href: string; label: string; dropdown?: DropdownItem[][] };

const nav: NavItem[] = [
  {
    href: "/learn",
    label: "Learning Center",
    dropdown: [
      [
        { href: "/learn", label: "All Articles", desc: "Every lesson, by level" },
        { href: "/learning-paths", label: "Learning Paths", desc: "Curated by goal" },
        { href: "/tracks", label: "Country Tracks", desc: "India, Singapore, United States" },
        { href: "/roadmap", label: "Roadmap", desc: "Beginner → Researcher" },
        { href: "/learn/quiz-hub", label: "Quiz Hub", desc: "Test your knowledge" },
        { href: "/certification", label: "Get Certified", desc: "Earn a certificate" },
      ],
      [
        { href: "/learn/superposition-visual", label: "Superposition (Visual)" },
        { href: "/learn/entanglement-visual", label: "Entanglement (Visual)" },
        { href: "/learn/interference-visual", label: "Interference (Visual)" },
        { href: "/interview-questions", label: "Interview Questions" },
        { href: "/frameworks", label: "Frameworks Compared" },
      ],
    ],
  },
  {
    href: "/dictionary",
    label: "Dictionary",
    dropdown: [
      [
        { href: "/dictionary", label: "Full Dictionary", desc: "Terms explained plainly" },
        { href: "/algorithms", label: "Algorithms", desc: "Quantum algorithms explained" },
        { href: "/glossary", label: "Acronym Glossary", desc: "NISQ, QEC, VQE…" },
      ],
    ],
  },
  {
    href: "/hardware",
    label: "Hardware",
    dropdown: [
      [
        { href: "/hardware", label: "Hardware Database", desc: "Processors profiled" },
        { href: "/companies", label: "Companies", desc: "Companies profiled" },
        { href: "/compare", label: "Compare Processors" },
        { href: "/vendor-comparison", label: "Vendor Comparison" },
        { href: "/people", label: "Quantum Pioneers" },
      ],
    ],
  },
  {
    href: "/research",
    label: "Research",
    dropdown: [
      [
        { href: "/research", label: "Research Papers", desc: "Papers with full references" },
        { href: "/news", label: "News", desc: "Live quantum news" },
        { href: "/timeline", label: "Timeline", desc: "Key events, 1900 to 2026" },
        { href: "/hype-cycle", label: "Hype Cycle Tracker" },
        { href: "/investment-tracker", label: "Investment Tracker" },
        { href: "/patents", label: "Patent Filings" },
      ],
    ],
  },
  {
    href: "/industries",
    label: "Insights",
    dropdown: [
      [
        { href: "/industries", label: "By Industry", desc: "Sectors covered" },
        { href: "/countries", label: "By Country", desc: "Global quantum landscape" },
        { href: "/programmes", label: "National Programmes", desc: "USA, China, India, Singapore" },
        { href: "/institutions", label: "Universities and Labs", desc: "Where quantum research happens" },
        { href: "/quantum-vs-classical", label: "Quantum vs Classical" },
        { href: "/quantum-vs-ai", label: "Quantum vs AI" },
        { href: "/quantum-vs-supercomputers", label: "Quantum vs Supercomputers" },
        { href: "/quantum-vs-blockchain", label: "Quantum vs Blockchain" },
      ],
      [
        { href: "/future", label: "Future Predictions" },
        { href: "/myths", label: "Myths Debunked", desc: "Myths fact-checked" },
        { href: "/faq", label: "FAQ", desc: "Common questions answered" },
        { href: "/pop-culture", label: "Quantum in Pop Culture" },
        { href: "/industry-readiness", label: "Industry Readiness" },
      ],
    ],
  },
  {
    href: "/tools",
    label: "Tools",
    dropdown: [
      [
        { href: "/tools", label: "Quick Tools", desc: "Interactive tools" },
        { href: "/calculators", label: "Calculators", desc: "In-depth interactive calculators" },
        { href: "/circuit-builder", label: "Circuit Builder" },
        { href: "/grovers-builder", label: "Build Grover's" },
        { href: "/race", label: "Quantum vs Classical Race" },
        { href: "/entanglement-visualizer", label: "Entanglement Visualizer" },
      ],
      [
        { href: "/bloch-sphere", label: "Bloch Sphere Lab" },
        { href: "/shors-algorithm-lab", label: "Shor’s Algorithm Lab" },
        { href: "/bb84-quantum-key-lab", label: "BB84 Quantum Key Lab" },
        { href: "/quantum-error-correction-lab", label: "Error Correction Lab" },
        { href: "/quantum-teleportation-lab", label: "Teleportation Lab" },
        { href: "/quantum-circuit-converter", label: "Circuit Converter" },
        { href: "/quantum-noise-lab", label: "Noise and Decoherence Lab" },
        { href: "/vqe-qaoa-playground", label: "VQE and QAOA Playground" },
        { href: "/oracle-algorithms-lab", label: "Oracle Algorithms Lab" },
        { href: "/qft-phase-estimation-lab", label: "QFT and Phase Estimation Lab" },
        { href: "/quantum-walk-lab", label: "Quantum Walk Lab" },
      ],
      [
        { href: "/daily-challenge", label: "Daily Challenge" },
        { href: "/qubit-defender", label: "Qubit Defender" },
        { href: "/badges", label: "Badges & Achievements" },
        { href: "/quiz", label: "Readiness Quiz" },
        { href: "/salary", label: "Salary Insights" },
      ],
    ],
  },
  {
    href: "/courses",
    label: "Career",
    dropdown: [
      [
        { href: "/courses", label: "Courses", desc: "Courses reviewed" },
        { href: "/jobs", label: "Jobs", desc: "Live quantum roles" },
        { href: "/salary", label: "Salary Insights" },
        { href: "/interview-questions", label: "Interview Questions" },
        { href: "/roadmap", label: "Learning Roadmap" },
        { href: "/certification", label: "Get Certified" },
      ],
    ],
  },
];

function buildRandomPool(): string[] {
  return [
    ...dictionaryTerms.map((t) => `/dictionary/${t.slug}`),
    ...algorithms.map((a) => `/algorithms/${a.slug}`),
    ...processors.map((p) => `/hardware/${p.slug}`),
    ...companies.map((c) => `/companies/${c.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...researchPapers.map((r) => `/research/${r.slug}`),
  ];
}

function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = stored ? stored === "dark" : prefersDark;
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  if (!mounted) return <div className="w-9 h-9 shrink-0" />;

  return (
    <button onClick={toggle} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-line bg-surface text-ink-muted hover:border-quantum hover:text-quantum transition-colors">
      {isDark ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
          <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-200 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <aside
        role="dialog"
        aria-label="Site menu"
        className={`absolute left-0 top-0 h-full w-[88%] max-w-sm bg-paper border-r border-line shadow-2xl overflow-y-auto transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line sticky top-0 bg-paper">
          <span className="font-serif text-lg font-semibold">
            Quantum<span className="text-quantum">Atlas</span>
          </span>
          <button onClick={onClose} aria-label="Close menu"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-line bg-surface text-ink-muted hover:border-quantum hover:text-quantum transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
        </div>
        <nav className="px-5 py-4 space-y-6">
          {nav.map((item) => {
            const links = item.dropdown ? item.dropdown.flat() : [];
            return (
              <div key={item.href}>
                <Link href={item.href} onClick={onClose}
                  className="font-mono text-xs uppercase tracking-widest text-quantum">
                  {item.label}
                </Link>
                {links.length > 0 && (
                  <ul className="mt-2 space-y-0.5">
                    {links.map((l) => (
                      <li key={l.href + l.label}>
                        <Link href={l.href} onClick={onClose}
                          className="flex flex-col px-2 py-2 rounded-lg hover:bg-quantum-50 transition-colors">
                          <span className="text-sm font-medium text-ink">{l.label}</span>
                          {l.desc && <span className="text-xs text-ink-soft">{l.desc}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}

function RandomArticleButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const goRandom = () => {
    const pool = buildRandomPool();
    router.push(pool[Math.floor(Math.random() * pool.length)]);
  };

  if (compact) {
    return (
      <button onClick={goRandom} aria-label="Random article"
        className="sm:hidden w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-line bg-surface text-ink-muted hover:border-quantum hover:text-quantum transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </button>
    );
  }

  return (
    <button onClick={goRandom}
      className="hidden sm:inline-flex items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-muted hover:border-quantum hover:text-quantum transition-colors shrink-0">
      Surprise Me
    </button>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
    <header className="border-b border-line bg-paper/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-content mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-expanded={menuOpen}
            className="w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-line bg-surface text-ink-muted hover:border-quantum hover:text-quantum transition-colors">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <BlochMark size={30} />
            <span className="font-serif text-xl font-semibold tracking-tight">
              Quantum<span className="text-quantum">Atlas</span>
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <RandomArticleButton />
          <RandomArticleButton compact />
          <DarkModeToggle />
          <Link href="/search"
            className="hidden sm:inline-flex items-center rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-muted hover:border-quantum hover:text-quantum transition-colors shrink-0">
            Search
          </Link>
          <Link href="/search" aria-label="Search"
            className="sm:hidden w-9 h-9 shrink-0 flex items-center justify-center rounded-full border border-line bg-surface text-ink-muted hover:border-quantum hover:text-quantum transition-colors">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="21" y2="21" />
            </svg>
          </Link>
        </div>
      </div>
    </header>
    {/* Drawer sits outside the header: backdrop-blur would otherwise trap position:fixed inside it */}
    <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
