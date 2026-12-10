import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("trigonometry-for-rotations");

export default function Page() {
  const lesson = lessons["trigonometry-for-rotations"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
