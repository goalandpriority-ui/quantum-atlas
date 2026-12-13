import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("phase-kickback");

export default function Page() {
  const lesson = lessons["phase-kickback"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
