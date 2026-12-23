import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-phase-estimation-from-scratch");

export default function Page() {
  const lesson = lessons["project-phase-estimation-from-scratch"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
