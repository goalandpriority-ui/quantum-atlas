import { notFound } from "next/navigation";
import type { Metadata } from "next";
import TrackPage from "@/components/TrackPage";
import { tracks, getTrack } from "@/lib/content/tracks";

export const dynamicParams = false;

export function generateStaticParams() {
  return tracks.map((t) => ({ country: t.slug }));
}

export function generateMetadata({ params }: { params: { country: string } }): Metadata {
  const t = getTrack(params.country);
  if (!t) return {};
  return {
    title: `Quantum Computing Track for ${t.name}: Programmes, Funding, Careers | QuantumAtlas`,
    description: t.metaDescription,
  };
}

export default function Page({ params }: { params: { country: string } }) {
  const t = getTrack(params.country);
  if (!t) return notFound();
  return <TrackPage track={t} />;
}
