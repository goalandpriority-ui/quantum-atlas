import Link from "next/link";
import { programmes, PROGRAMMES_REVIEWED } from "@/lib/content/programmes";

export const metadata = {
  title: "National Quantum Programmes: USA, China, India and Singapore | QuantumAtlas",
  description:
    "Sourced guides to national quantum programmes in the United States, China, India and Singapore: laws, funding, institutions, milestones, export controls and honest strengths and gaps.",
  alternates: { canonical: "/programmes" },
};

export default function ProgrammesIndexPage() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Government and policy</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">National Quantum Programmes</h1>
      <p className="text-ink-muted max-w-2xl mb-4">
        How four countries fund, organise and measure their quantum technology efforts. Each guide covers the law or plan, the money, the institutions,
        the milestones reported so far, where sources disagree, and what the programme means for students, engineers and companies.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Written from sources that were opened and read. Claims by companies and research teams are labelled as claims. Last reviewed {PROGRAMMES_REVIEWED}.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {programmes.map((p) => (
          <Link
            key={p.slug}
            href={`/programmes/${p.slug}`}
            className="block rounded-xl border border-line bg-surface p-6 hover:border-quantum transition-colors"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">{p.country}</p>
            <h2 className="font-serif text-xl font-semibold text-ink mb-2 leading-snug">{p.name}</h2>
            <p className="text-sm text-ink-muted leading-relaxed mb-3">{p.tagline}</p>
            <ul className="text-xs text-ink-soft space-y-1">
              {p.snapshot.slice(0, 3).map((s) => (
                <li key={s.label}>
                  <span className="font-semibold text-ink-muted">{s.label}:</span> {s.value}
                </li>
              ))}
            </ul>
          </Link>
        ))}
      </div>

      <div className="mt-12 max-w-2xl rounded-xl border border-line bg-surface p-6">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">How to compare these programmes</h2>
        <p className="text-sm text-ink-muted leading-relaxed">
          Money figures are not directly comparable: one country announces a single mission, another spreads spending across agencies, and a third
          reports fund sizes that cover many sectors. Compare what each page says about measurable targets, independent evaluation and where claims have
          been verified. For job and salary data by country, see <Link href="/countries" className="text-quantum hover:underline">By Country</Link>.
        </p>
      </div>
    </div>
  );
}
