import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-physics-in-daily-life");

export default function Page() {
  const lesson = lessons["quantum-physics-in-daily-life"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
