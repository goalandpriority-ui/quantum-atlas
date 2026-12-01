import Link from "next/link";
import { getReferences } from "@/lib/content/references";

export function Paras({ items }: { items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <>
      {items.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </>
  );
}

export function Block({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <Paras items={items} />
    </section>
  );
}

export function Bullets({ title, items }: { title: string; items?: string[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </section>
  );
}

export function Faq({ items }: { items?: { q: string; a: string }[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <h2>Frequently asked questions</h2>
      {items.map((f) => (
        <div key={f.q} className="mb-4">
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}
    </section>
  );
}

export function Timeline({ title, items }: { title: string; items?: { year: string; event: string }[] }) {
  if (!items || items.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {items.map((m) => (
          <li key={m.year + m.event}>
            <strong>{m.year}:</strong> {m.event}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Related({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  if (links.length === 0) return null;
  return (
    <section>
      <h2>{title}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-quantum hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function References({ refKey }: { refKey: string }) {
  const refs = getReferences(refKey);
  if (refs.length === 0) return null;
  return (
    <section>
      <h2>References and further reading</h2>
      <ol>
        {refs.map((r) => (
          <li key={r.url}>
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">
              {r.title}
            </a>{" "}
            <span className="text-ink-soft">({r.publisher})</span>
            {r.note ? <span className="text-ink-soft"> {r.note}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FaqJsonLd({ items, url, headline }: { items?: { q: string; a: string }[]; url: string; headline: string }) {
  const graph: object[] = [{ "@type": "Article", headline, url, author: { "@type": "Organization", name: "QuantumAtlas" } }];
  if (items && items.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }} />;
}

export function Updated({ date }: { date?: string }) {
  if (!date) return null;
  return <p className="text-xs text-ink-soft mb-8">Last reviewed {date}. Check the linked sources for anything that may have changed since.</p>;
}
