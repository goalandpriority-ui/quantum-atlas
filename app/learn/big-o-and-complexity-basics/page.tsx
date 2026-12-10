import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("big-o-and-complexity-basics");

export default function Page() {
  const lesson = lessons["big-o-and-complexity-basics"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
