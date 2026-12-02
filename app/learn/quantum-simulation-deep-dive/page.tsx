import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-simulation-deep-dive");

export default function Page() {
  const lesson = lessons["quantum-simulation-deep-dive"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
