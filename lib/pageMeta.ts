import type { Metadata } from "next";
import { getCompanyBySlug } from "@/lib/content/companies";
import { getProcessorBySlug } from "@/lib/content/hardware";
import { getAlgorithmBySlug } from "@/lib/content/algorithms";
import { industries } from "@/lib/content/industries";

// The root layout adds " | QuantumAtlas" through its title template, so titles here must not.
function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

export function companyMetadata(slug: string): Metadata {
  const c = getCompanyBySlug(slug);
  if (!c) return {};
  return {
    title: `${c.name}: Quantum Computing Company Profile, Technology and Products`,
    description: clip(c.summary),
    alternates: { canonical: `/companies/${slug}` },
  };
}

export function hardwareMetadata(slug: string): Metadata {
  const p = getProcessorBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name}: Specs, Architecture and How It Works`,
    description: clip(p.summary),
    alternates: { canonical: `/hardware/${slug}` },
  };
}

export function algorithmMetadata(slug: string): Metadata {
  const a = getAlgorithmBySlug(slug);
  if (!a) return {};
  return {
    title: `${a.name}: How It Works, Speedup and Applications`,
    description: clip(a.summary),
    alternates: { canonical: `/algorithms/${slug}` },
  };
}

export function industryMetadata(slug: string): Metadata {
  const i = industries.find((x) => x.slug === slug);
  if (!i) return {};
  return {
    title: i.name,
    description: clip(i.metaDescription ?? i.summary),
    alternates: { canonical: `/industries/${slug}` },
  };
}
