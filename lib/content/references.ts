// Source lists for long-form pages, keyed "<section>/<slug>".
// Only add a source here after opening it and checking the claim it supports.
export type Reference = { title: string; url: string; publisher: string; note?: string };

export const references: Record<string, Reference[]> = {};

export function getReferences(key: string): Reference[] {
  return references[key] ?? [];
}
