import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-small-surface-code-simulation");

export default function Page() {
  const lesson = lessons["project-small-surface-code-simulation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
