import Link from "next/link";
import { people, eraInfo, PersonEra, PEOPLE_REVIEWED } from "@/lib/content/people";

export const metadata = {
  title: "Quantum Computing Pioneers: Biographies and Timeline | QuantumAtlas",
  description:
    "Full biographies of the scientists who built quantum computing, from Feynman, Deutsch and Bell to Shor, Grover, Kitaev, Preskill and the 2022 Nobel laureates, with timelines, key papers and common misunderstandings.",
};

const order: PersonEra[] = ["foundations", "algorithms", "experiments", "modern"];

const milestones = [
  { year: "1964", text: "Bell’s theorem makes entanglement testable." },
  { year: "1980", text: "Benioff describes a quantum mechanical model of computation." },
  { year: "1981", text: "Feynman argues that simulating nature needs quantum computers." },
  { year: "1984", text: "BB84, the first quantum key distribution protocol." },
  { year: "1985", text: "Deutsch defines the universal quantum computer." },
  { year: "1994", text: "Shor’s factoring algorithm." },
  { year: "1995", text: "First quantum error-correcting code." },
  { year: "1996", text: "Grover’s search algorithm and Lloyd’s simulation proof." },
  { year: "1997", text: "First teleportation experiment." },
  { year: "2018", text: "Preskill defines the NISQ era." },
  { year: "2022", text: "Nobel Prize in Physics for Bell-test experiments (Aspect, Clauser, Zeilinger)." },
  { year: "2023", text: "Turing Award to Bennett and Brassard; Breakthrough Prize to Bennett, Brassard, Deutsch and Shor." },
];

export default function PeoplePage() {
  const core = ["richard-feynman", "peter-shor", "lov-grover", "john-bell"];
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quantum Pioneers</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-4">The people who built quantum computing</h1>
      <p className="text-lg text-ink-muted max-w-3xl leading-relaxed mb-4">
        Quantum computing did not appear overnight. It grew over six decades from arguments about the meaning of quantum
        mechanics, through questions about the physics of information, to algorithms, error correction and working
        hardware. This section tells that story through {people.length} people, from early life to lasting influence.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Each profile has a timeline, a narrative, key papers, awards, and the myths that tend to attach to the person.
        Reviewed {PEOPLE_REVIEWED}. Where a claim matters, check the linked paper or prize citation.
      </p>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Timeline of milestones</h2>
        <ol className="border-l-2 border-quantum-100 space-y-3 pl-5 max-w-3xl">
          {milestones.map((m) => (
            <li key={m.year + m.text} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-quantum" />
              <span className="font-mono text-xs text-quantum mr-2">{m.year}</span>
              <span className="text-sm text-ink-muted">{m.text}</span>
            </li>
          ))}
        </ol>
      </section>

      {order.map((era) => {
        const list = people.filter((p) => p.era === era);
        if (!list.length) return null;
        return (
          <section key={era} className="mb-14">
            <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{eraInfo[era].label}</h2>
            <p className="text-sm text-ink-muted max-w-3xl mb-5">{eraInfo[era].blurb}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {list.map((p) => (
                <Link key={p.slug} href={`/people/${p.slug}`} className="rounded-xl border border-line bg-surface p-5 hover:border-quantum transition-colors">
                  <p className="font-serif text-lg font-semibold text-ink">{p.name}</p>
                  <p className="font-mono text-xs text-quantum mb-2">
                    {p.born ?? ""}{p.born ? (p.died ? ` – ${p.died}` : " – ") : ""} {p.field}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed">{p.shortBio}</p>
                </Link>
              ))}
            </div>
          </section>
        );
      })}

      <section className="max-w-3xl mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Who invented quantum computing?</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          No single person did. Benioff described a quantum model of computation in 1980, Manin and Feynman argued for
          quantum simulation around the same time, and Deutsch defined the universal quantum computer in 1985. Shor
          and Grover then showed what such a machine could do, and Shor, Steane and others showed that errors can be
          corrected. Experimentalists such as Wineland, Haroche and the Bell-test groups showed that single quantum
          systems can be controlled.
        </p>
        <p className="text-ink-muted leading-relaxed">
          Start with{" "}
          {core.map((s, i) => {
            const p = people.find((x) => x.slug === s)!;
            return (
              <span key={s}>
                <Link href={`/people/${s}`} className="text-quantum hover:underline">{p.name}</Link>
                {i < core.length - 1 ? ", " : "."}
              </span>
            );
          })}
        </p>
      </section>

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Keep exploring</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/learn" className="text-quantum hover:underline">→ Learn quantum computing step by step</Link>
          <Link href="/algorithms" className="text-quantum hover:underline">→ Algorithms these pioneers created</Link>
          <Link href="/dictionary" className="text-quantum hover:underline">→ Quantum computing dictionary</Link>
          <Link href="/research" className="text-quantum hover:underline">→ Research papers explained</Link>
        </div>
      </div>
    </div>
  );
}
