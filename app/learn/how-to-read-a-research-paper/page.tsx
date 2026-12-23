import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("how-to-read-a-research-paper");

export default function Page() {
  const lesson = lessons["how-to-read-a-research-paper"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
