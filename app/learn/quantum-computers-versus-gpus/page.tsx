import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-computers-versus-gpus");

export default function Page() {
  const lesson = lessons["quantum-computers-versus-gpus"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
