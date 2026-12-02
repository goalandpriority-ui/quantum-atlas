import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="max-w-content mx-auto px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-3">Error 404</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-4">This page is not in the atlas</h1>
      <p className="text-ink-muted max-w-xl mx-auto mb-8">
        The link may be old or mistyped. Try search, or start from one of the sections below.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/search" className="rounded-full bg-quantum text-white px-5 py-2.5 text-sm font-medium">Search</Link>
        <Link href="/learn" className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted hover:border-quantum hover:text-quantum">Learning Center</Link>
        <Link href="/dictionary" className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted hover:border-quantum hover:text-quantum">Dictionary</Link>
        <Link href="/" className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink-muted hover:border-quantum hover:text-quantum">Home</Link>
      </div>
    </div>
  );
}
