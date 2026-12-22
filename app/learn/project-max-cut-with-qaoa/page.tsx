import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-max-cut-with-qaoa");

export default function Page() {
  const lesson = lessons["project-max-cut-with-qaoa"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
