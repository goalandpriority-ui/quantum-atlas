"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/siteInfo";

const topics = [
  { id: "correction", label: "Report an error or outdated information" },
  { id: "suggestion", label: "Suggest a topic or improvement" },
  { id: "removal", label: "Publisher or copyright request about a news item" },
  { id: "partnership", label: "Partnership or collaboration" },
  { id: "other", label: "Something else" },
];

export default function ContactForm() {
  const [topic, setTopic] = useState("correction");
  const [page, setPage] = useState("");
  const [msg, setMsg] = useState("");
  const [name, setName] = useState("");

  const label = topics.find((t) => t.id === topic)?.label ?? "Message";
  const subject = `[QuantumAtlas] ${label}`;
  const body = `${msg}\n\n---\nTopic: ${label}\nPage: ${page || "n/a"}\nName: ${name || "n/a"}`;
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const ready = msg.trim().length >= 10;

  return (
    <div className="rounded-xl border border-line bg-surface p-5 my-8 max-w-2xl not-prose">
      <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Message helper</p>
      <h3 className="font-serif text-xl font-semibold text-ink mb-4">Write your message</h3>
      <div className="space-y-4 text-sm">
        <div>
          <label htmlFor="topic" className="block font-medium text-ink mb-1">What is it about?</label>
          <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full rounded-lg border border-line bg-paper p-2 text-ink">
            {topics.map((t) => (<option key={t.id} value={t.id}>{t.label}</option>))}
          </select>
        </div>
        <div>
          <label htmlFor="page" className="block font-medium text-ink mb-1">Page address (optional)</label>
          <input id="page" value={page} onChange={(e) => setPage(e.target.value)} placeholder="https://quantumatlas.in/..." className="w-full rounded-lg border border-line bg-paper p-2 text-ink" />
        </div>
        <div>
          <label htmlFor="name" className="block font-medium text-ink mb-1">Your name (optional)</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-line bg-paper p-2 text-ink" />
        </div>
        <div>
          <label htmlFor="msg" className="block font-medium text-ink mb-1">Your message</label>
          <textarea id="msg" value={msg} onChange={(e) => setMsg(e.target.value)} rows={6} placeholder={topic === "correction" ? "What is wrong, what you think is correct, and a source if you have one." : "Write your message here."} className="w-full rounded-lg border border-line bg-paper p-2 text-ink" />
        </div>
        <a
          href={ready ? href : undefined}
          aria-disabled={!ready}
          className={`inline-block px-5 py-2 rounded-full text-sm font-medium ${ready ? "bg-quantum text-white hover:opacity-90" : "bg-paper text-ink-soft border border-line pointer-events-none"}`}
        >
          Open in my email app
        </a>
        <p className="text-xs text-ink-soft">
          This does not send anything by itself. It opens your email app with the message filled in, so you can review it and press send. Nothing you type here is stored by this site. If it does not open, email {CONTACT_EMAIL} directly.
        </p>
      </div>
    </div>
  );
}
