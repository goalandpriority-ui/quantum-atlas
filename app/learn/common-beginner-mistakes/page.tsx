import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("common-beginner-mistakes");

export default function Page() {
  const lesson = lessons["common-beginner-mistakes"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
