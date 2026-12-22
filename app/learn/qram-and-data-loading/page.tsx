import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("qram-and-data-loading");

export default function Page() {
  const lesson = lessons["qram-and-data-loading"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
