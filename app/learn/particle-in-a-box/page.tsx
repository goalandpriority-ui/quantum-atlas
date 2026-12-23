import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("particle-in-a-box");

export default function Page() {
  const lesson = lessons["particle-in-a-box"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
