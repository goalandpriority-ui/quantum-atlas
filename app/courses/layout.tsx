import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quantum Computing Courses: 25 Courses Checked, Free and Paid",
  description:
    "25 quantum computing courses from IBM, MIT, Berkeley, NPTEL (IIT Madras and IIT Kanpur), TU Delft, Coursera, edX and more, each checked against its own page in December 2026, with study plans and learning paths.",
  alternates: { canonical: "/courses" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
