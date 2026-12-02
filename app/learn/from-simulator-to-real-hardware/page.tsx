import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("from-simulator-to-real-hardware");

export default function Page() {
  const lesson = lessons["from-simulator-to-real-hardware"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
