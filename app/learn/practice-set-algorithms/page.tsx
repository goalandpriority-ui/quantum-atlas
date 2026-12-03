import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("practice-set-algorithms");

export default function Page() {
  const lesson = lessons["practice-set-algorithms"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
