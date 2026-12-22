import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-grover-end-to-end");

export default function Page() {
  const lesson = lessons["project-grover-end-to-end"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
