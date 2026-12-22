import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("annealing-versus-gate-models");

export default function Page() {
  const lesson = lessons["annealing-versus-gate-models"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
