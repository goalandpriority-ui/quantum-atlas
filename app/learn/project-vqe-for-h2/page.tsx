import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-vqe-for-h2");

export default function Page() {
  const lesson = lessons["project-vqe-for-h2"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
