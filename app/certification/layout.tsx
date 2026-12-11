import type { Metadata } from "next";
import { noindexRobots } from "@/lib/seo/noindex";

// The certification hub, exam and certificate pages are app pages: kept for visitors, out of Google's index (lib/seo/noindex.ts).
export const metadata: Metadata = {
  robots: noindexRobots,
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
