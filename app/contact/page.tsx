import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { CONTACT_EMAIL, SITE_OWNER, SITE_OWNER_X, SITE_OWNER_X_HANDLE } from "@/lib/siteInfo";

export const metadata = {
  title: "Contact QuantumAtlas: Corrections, Suggestions and Requests",
  description:
    "How to reach QuantumAtlas to report an error, suggest a topic, make a publisher or copyright request, or discuss a collaboration, and what to expect in reply.",
};

const faq = [
  { q: "How quickly do you reply?", a: "QuantumAtlas is run by one person, so please allow a few business days. Every message is read, although not every message gets an individual reply." },
  { q: "Can you give me career, investment or legal advice?", a: "No. The site is educational. We can point you to a relevant page, but we cannot advise on a personal decision." },
  { q: "Can I request removal of a news headline or excerpt?", a: "Yes. Use the message helper above, choose the publisher or copyright option, and include the page and the item. We review these requests promptly and remove the item where the request is valid." },
  { q: "Do you accept guest posts or paid placements?", a: "We do not sell favourable coverage or paid links. Expert contributions are welcome if they are original, sourced and clearly credited, and they go through the same review as everything else." },
  { q: "I think a number on your site is wrong. What should I send?", a: "The page address, the sentence or figure, what you think is correct, and a source if possible. A link to a paper, standard or official page is ideal." },
];

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Get in touch</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5">Contact QuantumAtlas</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-8">
        QuantumAtlas is built and maintained by {SITE_OWNER}, an independent developer. Corrections and feedback from readers are the most useful thing you can send us, and they make the site better for everyone.
      </p>

      <div className="prose-quantum max-w-2xl">
        <h2>Email</h2>
        <p>
          The direct address is <a href={`mailto:${CONTACT_EMAIL}`} className="text-quantum hover:underline font-medium">{CONTACT_EMAIL}</a>.
          You can also use the message helper below, which prepares an email for you.
        </p>

        <h2>X (Twitter)</h2>
        <p>
          {SITE_OWNER} is on X at{" "}
          <a href={SITE_OWNER_X} rel="noopener noreferrer me" target="_blank" className="text-quantum hover:underline font-medium">{SITE_OWNER_X_HANDLE}</a>.
          Short questions and pointers to errors are welcome there too. For anything that needs a source or a longer explanation, email works best.
        </p>
      </div>

      <ContactForm />

      <div className="prose-quantum max-w-2xl">
        <h2>Reporting an error</h2>
        <p>Accuracy matters more than anything else on a reference site. A good report includes:</p>
        <ul>
          <li>The page address.</li>
          <li>The exact sentence, number or claim you think is wrong.</li>
          <li>What you believe is correct.</li>
          <li>A source, such as a paper, standard, company announcement or official page.</li>
        </ul>
        <p>
          When a report is valid we correct the page and update its review date. Our process is described in the{" "}
          <Link href="/editorial-policy">editorial policy</Link>.
        </p>

        <h2>News items and publisher requests</h2>
        <p>
          The <Link href="/news">news page</Link> shows headlines and short excerpts from publishers and research archives, each linked to the
          original. If you are a publisher or rights holder and want an item changed or removed, contact us with the page and item, and we will act on valid requests. The sources we use are listed on the{" "}
          <Link href="/data-sources">data sources page</Link>.
        </p>

        <h2>Suggestions</h2>
        <p>
          Many sections began as reader requests. If a topic, algorithm, company, course or country is missing, tell us. Useful suggestions explain who would benefit and point to good sources.
        </p>

        <h2>Partnerships, advertising and independence</h2>
        <p>
          We are open to conversations with universities, course providers and companies, but we keep editorial independence. We do not take payment for favourable coverage, and any collaboration would be disclosed on the page. The site shows Google AdSense advertising, which is explained in the{" "}
          <Link href="/privacy-policy">privacy policy</Link>.
        </p>

        <h2>What we cannot help with</h2>
        <ul>
          <li>Personal career, investment, legal or security advice.</li>
          <li>Technical support for quantum cloud services run by other companies.</li>
          <li>Homework solutions. We are happy to explain concepts through the <Link href="/learn">Learning Center</Link>.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Quick links</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/about" className="text-quantum hover:underline">→ About QuantumAtlas</Link>
          <Link href="/editorial-policy" className="text-quantum hover:underline">→ Editorial policy</Link>
          <Link href="/data-sources" className="text-quantum hover:underline">→ Data sources and methods</Link>
          <Link href="/faq" className="text-quantum hover:underline">→ FAQ</Link>
          <Link href="/privacy-policy" className="text-quantum hover:underline">→ Privacy policy</Link>
          <a href={SITE_OWNER_X} rel="noopener noreferrer me" target="_blank" className="text-quantum hover:underline">→ {SITE_OWNER} on X ({SITE_OWNER_X_HANDLE})</a>
        </div>
      </div>
    </article>
  );
}
