import Link from "next/link";
import { institutions, INSTITUTIONS_REVIEWED } from "@/lib/content/institutions";

export const metadata = {
  title: "Quantum Universities and Research Labs: India, Singapore, USA, China | QuantumAtlas",
  description:
    "Sourced guides to the universities, hubs and national labs that do quantum research in India, Singapore, the United States and China: what they run, how they are funded, and how to study or work there.",
  alternates: { canonical: "/institutions" },
};

const ORDER = ["India", "Singapore", "United States", "China"];

export default function InstitutionsIndexPage() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Research and study</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Universities and Research Labs</h1>
      <p className="text-ink-muted max-w-2xl mb-4">
        Where the research actually happens. Each guide covers what the institution runs, how it is funded and governed, what it has reported, where
        sources disagree, and what it means for students and engineers who want to study or work there.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        Written from official pages and press releases that were opened and read. Claims by research teams are labelled as claims. Last reviewed{" "}
        {INSTITUTIONS_REVIEWED}. For the national context, see <Link href="/programmes" className="text-quantum hover:underline">National Quantum Programmes</Link>.
      </p>

      {ORDER.map((country) => {
        const list = institutions.filter((i) => i.country === country);
        if (list.length === 0) return null;
        return (
          <section key={country} className="mb-12">
            <h2 className="font-serif text-2xl font-semibold text-ink mb-4">{country}</h2>
            <div className="grid gap-5 md:grid-cols-2">
              {list.map((p) => (
                <Link
                  key={p.slug}
                  href={`/institutions/${p.slug}`}
                  className="block rounded-xl border border-line bg-surface p-6 hover:border-quantum transition-colors"
                >
                  <h3 className="font-serif text-xl font-semibold text-ink mb-2 leading-snug">{p.name}</h3>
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
          </section>
        );
      })}
    </div>
  );
}
