import Link from "next/link";
import { tracks } from "@/lib/content/tracks";

export const metadata = {
  title: "Quantum Learning Tracks by Country: India, Singapore, United States | QuantumAtlas",
  description:
    "Country-specific quantum computing learning tracks: national programmes, institutions, funding, careers and a 12-week plan for India, Singapore and the United States.",
};

export default function TracksIndex() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Country Tracks</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">
        Quantum Learning Tracks by Country
      </h1>
      <p className="text-ink-muted max-w-2xl mb-10">
        The best path into quantum computing depends on where you live. Each track explains the national
        programme, the institutions and exams that matter, funding routes, employers, and gives a 12-week
        plan built from free lessons and calculators on this site.
      </p>
      <div className="grid md:grid-cols-3 gap-5 mb-12">
        {tracks.map((t) => (
          <Link
            key={t.slug}
            href={`/tracks/${t.slug}`}
            className="block rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors"
          >
            <p className="text-3xl mb-2" aria-hidden="true">{t.flag}</p>
            <h2 className="font-serif text-xl font-semibold text-ink mb-2">{t.name}</h2>
            <p className="text-sm text-ink-muted leading-relaxed">{t.tagline}</p>
          </Link>
        ))}
      </div>
      <div className="max-w-3xl overflow-x-auto">
        <table className="w-full text-sm border border-line">
          <thead>
            <tr className="bg-paper text-left">
              <th className="p-3 border-b border-line">Item</th>
              {tracks.map((t) => (
                <th key={t.slug} className="p-3 border-b border-line">{t.name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b border-line font-medium">National programme</td>
              <td className="p-3 border-b border-line">National Quantum Mission</td>
              <td className="p-3 border-b border-line">National Quantum Strategy</td>
              <td className="p-3 border-b border-line">National Quantum Initiative</td>
            </tr>
            <tr>
              <td className="p-3 border-b border-line font-medium">Headline funding</td>
              <td className="p-3 border-b border-line">INR 6,003.65 crore, 2023-24 to 2030-31</td>
              <td className="p-3 border-b border-line">About S$300 million over five years</td>
              <td className="p-3 border-b border-line">DOE $625 million centers; NSF over $290 million institutes</td>
            </tr>
            <tr>
              <td className="p-3 font-medium">Main study route</td>
              <td className="p-3">GATE or JAM into M.Tech or M.Sc., then PhD</td>
              <td className="p-3">NUS and CQT; NQSS scholarships</td>
              <td className="p-3">PhD through funded assistantships; REUs</td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs text-ink-soft mt-2">
          Figures are from official or news sources listed on each track and may change. Check before you act.
        </p>
      </div>
    </div>
  );
}
