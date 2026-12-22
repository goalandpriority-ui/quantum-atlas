import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-factor-15-and-21-with-shor");

export default function Page() {
  const lesson = lessons["project-factor-15-and-21-with-shor"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
