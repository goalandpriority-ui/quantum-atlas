import LessonPage from "@/components/LessonPage";
import { lessons, lessonMetadata } from "@/lib/content/lessonIndex";
import { notFound } from "next/navigation";

export const metadata = lessonMetadata("quantum-algorithm-design-patterns");

export default function Page() {
  const lesson = lessons["quantum-algorithm-design-patterns"];
  if (!lesson) return notFound();
  return <LessonPage lesson={lesson} />;
}
