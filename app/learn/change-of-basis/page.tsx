import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("change-of-basis");

export default function Page() {
  const lesson = lessons["change-of-basis"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
