import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("measurement-basics");

export default function Page() {
  const lesson = lessons["measurement-basics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
