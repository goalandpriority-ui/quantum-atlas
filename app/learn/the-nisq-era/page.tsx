import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("the-nisq-era");

export default function Page() {
  const lesson = lessons["the-nisq-era"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
