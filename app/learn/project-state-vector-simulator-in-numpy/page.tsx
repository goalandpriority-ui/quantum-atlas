import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("project-state-vector-simulator-in-numpy");

export default function Page() {
  const lesson = lessons["project-state-vector-simulator-in-numpy"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
