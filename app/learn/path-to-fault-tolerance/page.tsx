import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("path-to-fault-tolerance");

export default function Page() {
  const lesson = lessons["path-to-fault-tolerance"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
