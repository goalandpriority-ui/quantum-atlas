import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("gate-fidelity-and-benchmarking");

export default function Page() {
  const lesson = lessons["gate-fidelity-and-benchmarking"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
