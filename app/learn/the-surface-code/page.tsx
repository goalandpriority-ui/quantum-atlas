import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-surface-code");

export default function Page() {
  const lesson = lessons["the-surface-code"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
