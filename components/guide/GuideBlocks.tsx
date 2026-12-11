import type { GuideSection, Reference } from "@/lib/content/gatesGuide";

export function GuideSections({ sections }: { sections: GuideSection[] }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} id={s.id} className="mb-10 scroll-mt-24">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-3">{s.heading}</h2>
          {s.paragraphs.map((p, i) => (
            <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>
          ))}
        </section>
      ))}
    </>
  );
}

export function ReferenceList({ refs }: { refs: Reference[] }) {
  return (
    <section id="references" className="mt-12 border-t border-line pt-8 scroll-mt-24">
      <h2 className="font-serif text-2xl font-semibold text-ink mb-3">References</h2>
      <p className="text-xs text-ink-soft mb-4">Each source below was opened and checked when this page was last reviewed.</p>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-ink-muted">
        {refs.map((r) => (
          <li key={r.url}>
            <a href={r.url} className="text-quantum hover:underline" rel="noopener noreferrer" target="_blank">{r.label}</a>
            <span className="block text-xs text-ink-soft">{r.note}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
