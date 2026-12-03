import { useMemo, useSyncExternalStore } from "react";

const KEY = "qa-progress-v1";
const listeners = new Set<() => void>();

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function parse(raw: string): string[] {
  if (!raw) return [];
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function write(slugs: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(slugs));
  } catch {
    /* storage blocked: progress simply will not persist */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useDone(): Set<string> {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  return useMemo(() => new Set(parse(raw)), [raw]);
}

export function toggleDone(slug: string) {
  const cur = new Set(parse(readRaw()));
  if (cur.has(slug)) cur.delete(slug);
  else cur.add(slug);
  write(Array.from(cur));
}

export function resetProgress() {
  write([]);
}
