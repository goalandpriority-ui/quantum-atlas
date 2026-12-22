import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("resource-estimation");

export default function Page() {
  const lesson = lessons["resource-estimation"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
