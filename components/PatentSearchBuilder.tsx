"use client";

import { useState } from "react";

const topics = [
  { label: "Quantum computing (G06N 10/00)", q: "CPC=G06N10/00" },
  { label: "Quantum cryptography (H04L 9/0852)", q: "CPC=H04L9/0852" },
  { label: "Error correction (G06N 10/70)", q: "CPC=G06N10/70" },
  { label: "Keyword: qubit", q: "qubit" },
  { label: "Keyword: quantum annealing", q: "\"quantum annealing\"" },
];

const countries = [
  { label: "Any country", v: "" },
  { label: "United States", v: "US" },
  { label: "India", v: "IN" },
  { label: "Singapore", v: "SG" },
  { label: "China", v: "CN" },
  { label: "Europe (EPO)", v: "EP" },
  { label: "International (WO)", v: "WO" },
];

export default function PatentSearchBuilder() {
  const [topic, setTopic] = useState(topics[0].q);
  const [assignee, setAssignee] = useState("");
  const [country, setCountry] = useState("");
  const [after, setAfter] = useState("");

  const params: string[] = [`q=${encodeURIComponent(topic)}`];
  if (assignee.trim()) params.push(`assignee=${encodeURIComponent(assignee.trim())}`);
  if (country) params.push(`country=${country}`);
  if (/^\d{4}$/.test(after)) params.push(`after=priority:${after}0101`);
  const url = `https://patents.google.com/?${params.join("&")}`;

  const field = "w-full rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink";

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 max-w-3xl">
      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <label className="text-xs text-ink-muted">
          Topic
          <select className={field} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (<option key={t.q} value={t.q}>{t.label}</option>))}
          </select>
        </label>
        <label className="text-xs text-ink-muted">
          Company or institution (optional)
          <input className={field} value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="e.g. IBM, IISc" />
        </label>
        <label className="text-xs text-ink-muted">
          Country or office
          <select className={field} value={country} onChange={(e) => setCountry(e.target.value)}>
            {countries.map((c) => (<option key={c.v} value={c.v}>{c.label}</option>))}
          </select>
        </label>
        <label className="text-xs text-ink-muted">
          Priority year from (optional)
          <input className={field} value={after} onChange={(e) => setAfter(e.target.value)} placeholder="e.g. 2020" inputMode="numeric" maxLength={4} />
        </label>
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block rounded-lg bg-quantum px-4 py-2 text-sm font-medium text-white hover:opacity-90">
        Open this search in Google Patents
      </a>
      <p className="text-xs text-ink-soft mt-3 leading-relaxed break-all">{url}</p>
      <p className="text-xs text-ink-muted mt-3 leading-relaxed">
        The link opens an external site. Filters can change, so adjust them there if the results look wrong. Counts depend on how you
        filter, so note the exact query when you report a number.
      </p>
    </div>
  );
}
